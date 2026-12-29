"use server";

import { revalidateCms } from "@/lib/cms/revalidate";
import slugify from "slugify";
import { requireAdmin } from "@/lib/admin/auth";

export async function createCapability(formData: FormData) {
  const { supabase } = await requireAdmin();
  const title = String(formData.get("title") || "").trim();
  const { error } = await supabase.from("capabilities").insert({
    title,
    slug: slugify(title, { lower: true, strict: true }),
    short_description: String(formData.get("short_description") || ""),
    focus_items: String(formData.get("focus_items") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    published: true,
  });
  if (error) throw new Error(error.message);
  revalidateCms("/admin/capabilities", "/");
}

export async function deleteCapability(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("capabilities").delete().eq("id", String(formData.get("id") || ""));
  revalidateCms("/admin/capabilities");
}
