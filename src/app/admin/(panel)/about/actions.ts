"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";

export async function saveProfile(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const payload = {
    full_name: String(formData.get("full_name") || ""),
    professional_headline: String(formData.get("professional_headline") || ""),
    short_bio: String(formData.get("short_bio") || ""),
    long_bio: String(formData.get("long_bio") || ""),
    location: String(formData.get("location") || "") || null,
    email: String(formData.get("email") || "") || null,
    phone: String(formData.get("phone") || "") || null,
    linkedin_url: String(formData.get("linkedin_url") || "") || null,
    github_url: String(formData.get("github_url") || "") || null,
    website_url: String(formData.get("website_url") || "") || null,
    profile_image_url: String(formData.get("profile_image_url") || "") || null,
    availability_status: String(formData.get("availability_status") || "available"),
    availability_label: String(formData.get("availability_label") || ""),
    availability_detail: String(formData.get("availability_detail") || "") || null,
    engineering_philosophy:
      String(formData.get("engineering_philosophy") || "") || null,
    personal_introduction:
      String(formData.get("personal_introduction") || "") || null,
    updated_by: user.id,
    updated_at: new Date().toISOString(),
  };

  if (id) {
    const { error } = await supabase.from("profiles").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("profiles").insert(payload);
    if (error) throw new Error(error.message);
  }

  await logActivity(supabase, {
    actorId: user.id,
    action: "update",
    entityType: "profiles",
    summary: "Updated about / profile",
  });

  revalidatePath("/admin/about");
  revalidatePath("/about");
  revalidatePath("/");
}
