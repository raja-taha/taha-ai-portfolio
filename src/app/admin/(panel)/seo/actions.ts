"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

export async function saveSeo(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") || "");
  await supabase
    .from("seo_metadata")
    .update({
      title: String(formData.get("title") || "") || null,
      description: String(formData.get("description") || "") || null,
      og_image_url: String(formData.get("og_image_url") || "") || null,
      no_index: formData.get("no_index") === "on",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  revalidatePath("/admin/seo");
  revalidatePath("/");
}
