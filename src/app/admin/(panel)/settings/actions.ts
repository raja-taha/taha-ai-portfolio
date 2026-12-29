"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

export async function saveSettings(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const payload = {
    website_name: String(formData.get("website_name") || ""),
    tagline: String(formData.get("tagline") || "") || null,
    contact_email: String(formData.get("contact_email") || "") || null,
    copyright_text: String(formData.get("copyright_text") || "") || null,
    footer_blurb: String(formData.get("footer_blurb") || "") || null,
    theme_default: String(formData.get("theme_default") || "light"),
    updated_at: new Date().toISOString(),
  };
  if (id) {
    await supabase.from("site_settings").update(payload).eq("id", id);
  } else {
    await supabase.from("site_settings").insert(payload);
  }
  revalidatePath("/admin/settings");
  revalidatePath("/");
}
