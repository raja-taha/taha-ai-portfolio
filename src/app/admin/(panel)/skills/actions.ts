"use server";

import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { requireAdmin } from "@/lib/admin/auth";

function revalidateSkills() {
  revalidatePath("/admin/skills");
  revalidatePath("/engineering");
  revalidatePath("/");
}

export async function createCategory(formData: FormData) {
  const { supabase } = await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  if (!name) throw new Error("Category name required");
  const slug = slugify(name, { lower: true, strict: true });
  const description = String(formData.get("description") || "").trim() || null;

  const { data: existing } = await supabase
    .from("skill_categories")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("skill_categories").insert({
    name,
    slug,
    description,
    display_order: (existing?.display_order ?? 0) + 1,
  });
  if (error) throw new Error(error.message);
  revalidateSkills();
}

export async function deleteCategory(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;
  await supabase.from("skills").update({ category_id: null }).eq("category_id", id);
  const { error } = await supabase.from("skill_categories").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidateSkills();
}

export async function createSkill(formData: FormData) {
  const { supabase } = await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  if (!name) throw new Error("Name required");
  const slug = slugify(name, { lower: true, strict: true });
  const { error } = await supabase.from("skills").insert({
    name,
    slug,
    category_id: String(formData.get("category_id") || "") || null,
    description: String(formData.get("description") || "") || null,
    published: true,
  });
  if (error) throw new Error(error.message);
  revalidateSkills();
}

export async function deleteSkill(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("skills").delete().eq("id", String(formData.get("id") || ""));
  revalidateSkills();
}
