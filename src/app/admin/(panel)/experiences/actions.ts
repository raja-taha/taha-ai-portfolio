"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";

function lines(value: FormDataEntryValue | null) {
  if (!value || typeof value !== "string") return [];
  return value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function csv(value: FormDataEntryValue | null) {
  if (!value || typeof value !== "string") return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function saveExperience(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const role = String(formData.get("role") || "").trim();
  const organization = String(formData.get("organization") || "").trim();
  if (!role || !organization) throw new Error("Role and organization required");

  const isCurrent = formData.get("is_current") === "on";
  const payload = {
    role,
    organization,
    employment_type: String(formData.get("employment_type") || "") || null,
    location: String(formData.get("location") || "") || null,
    start_date: String(formData.get("start_date") || "") || null,
    end_date: isCurrent ? null : String(formData.get("end_date") || "") || null,
    is_current: isCurrent,
    summary: String(formData.get("summary") || ""),
    responsibilities: lines(formData.get("responsibilities")),
    contributions: lines(formData.get("contributions")),
    technologies: csv(formData.get("technologies")),
    company_website: String(formData.get("company_website") || "") || null,
    display_order: Number(formData.get("display_order") || 0),
    featured: formData.get("featured") === "on",
    status: String(formData.get("status") || "published"),
  };

  if (id) {
    const { error } = await supabase.from("experiences").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
    await logActivity(supabase, {
      actorId: user.id,
      action: "update",
      entityType: "experiences",
      entityId: id,
      summary: `Updated experience “${role}”`,
    });
  } else {
    const { data, error } = await supabase
      .from("experiences")
      .insert(payload)
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    await logActivity(supabase, {
      actorId: user.id,
      action: "create",
      entityType: "experiences",
      entityId: data.id,
      summary: `Created experience “${role}”`,
    });
  }

  revalidatePath("/admin/experiences");
  revalidatePath("/experience");
  revalidatePath("/");
  redirect("/admin/experiences");
}

export async function deleteExperience(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  await supabase.from("experiences").delete().eq("id", id);
  await logActivity(supabase, {
    actorId: user.id,
    action: "delete",
    entityType: "experiences",
    entityId: id,
    summary: "Deleted experience",
  });
  revalidatePath("/admin/experiences");
  revalidatePath("/experience");
  redirect("/admin/experiences");
}
