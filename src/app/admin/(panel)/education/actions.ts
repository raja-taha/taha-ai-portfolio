"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

export async function createEducation(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("education").insert({
    institution: String(formData.get("institution") || ""),
    degree: String(formData.get("degree") || ""),
    field_of_study: String(formData.get("field_of_study") || "") || null,
    location: String(formData.get("location") || "") || null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/education");
  revalidatePath("/about");
}

export async function deleteEducation(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("education").delete().eq("id", String(formData.get("id") || ""));
  revalidatePath("/admin/education");
}
