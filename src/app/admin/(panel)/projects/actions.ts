"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import slugify from "slugify";
import { requireAdmin } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";

function parseList(value: FormDataEntryValue | null) {
  if (!value || typeof value !== "string") return [];
  return value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseTech(value: FormDataEntryValue | null) {
  if (!value || typeof value !== "string") return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function saveProject(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const title = String(formData.get("title") || "").trim();
  if (!title) throw new Error("Title is required");

  const slugInput = String(formData.get("slug") || "").trim();
  const slug =
    slugInput ||
    slugify(title, { lower: true, strict: true, trim: true });

  const status = String(formData.get("status") || "draft");
  const payload = {
    title,
    slug,
    short_description: String(formData.get("short_description") || ""),
    full_description: String(formData.get("full_description") || ""),
    category: String(formData.get("category") || "fullstack"),
    project_type: String(formData.get("project_type") || ""),
    industry: String(formData.get("industry") || "") || null,
    client_name: String(formData.get("client_name") || "") || null,
    project_url: String(formData.get("project_url") || "") || null,
    github_url: String(formData.get("github_url") || "") || null,
    role: String(formData.get("role") || "") || null,
    overview: String(formData.get("overview") || ""),
    problem_statement: String(formData.get("problem_statement") || ""),
    business_context: String(formData.get("business_context") || ""),
    objectives: String(formData.get("objectives") || ""),
    architecture: parseList(formData.get("architecture")),
    implementation_details: parseList(formData.get("implementation_details")),
    results: parseList(formData.get("results")),
    lessons_learned: parseList(formData.get("lessons_learned")),
    tech_stack: parseTech(formData.get("tech_stack")),
    thumbnail_url: String(formData.get("thumbnail_url") || "") || null,
    hero_image_url: String(formData.get("hero_image_url") || "") || null,
    accent_color: String(formData.get("accent_color") || "#4d7c0f"),
    diagram_hint: String(formData.get("diagram_hint") || ""),
    seo_title: String(formData.get("seo_title") || "") || null,
    seo_description: String(formData.get("seo_description") || "") || null,
    featured: formData.get("featured") === "on",
    display_order: Number(formData.get("display_order") || 0),
    status,
    published_at: status === "published" ? new Date().toISOString() : null,
    updated_by: user.id,
  };

  if (id) {
    const { error } = await supabase
      .from("projects")
      .update(payload)
      .eq("id", id);
    if (error) throw new Error(error.message);
    await logActivity(supabase, {
      actorId: user.id,
      action: "update",
      entityType: "projects",
      entityId: id,
      summary: `Updated project “${title}”`,
    });
    revalidatePath("/admin/projects");
    revalidatePath(`/admin/projects/${id}`);
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    revalidatePath("/");
    redirect(`/admin/projects/${id}?saved=1`);
  }

  const { data, error } = await supabase
    .from("projects")
    .insert({ ...payload, created_by: user.id })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  await logActivity(supabase, {
    actorId: user.id,
    action: "create",
    entityType: "projects",
    entityId: data.id,
    summary: `Created project “${title}”`,
  });
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath("/");
  redirect(`/admin/projects/${data.id}?saved=1`);
}

export async function deleteProject(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;
  const { data } = await supabase
    .from("projects")
    .select("title")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
  await logActivity(supabase, {
    actorId: user.id,
    action: "delete",
    entityType: "projects",
    entityId: id,
    summary: `Deleted project “${data?.title ?? id}”`,
  });
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath("/");
  redirect("/admin/projects");
}
