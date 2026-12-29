"use server";

import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { requireAdmin } from "@/lib/admin/auth";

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
  revalidatePath("/admin/skills");
  revalidatePath("/engineering");
  revalidatePath("/");
}

export async function deleteSkill(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("skills").delete().eq("id", String(formData.get("id") || ""));
  revalidatePath("/admin/skills");
}
