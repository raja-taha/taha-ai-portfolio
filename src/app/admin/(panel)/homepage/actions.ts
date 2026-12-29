"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";

export async function saveHomepageSection(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const { error } = await supabase
    .from("homepage_sections")
    .update({
      title: String(formData.get("title") || "") || null,
      subtitle: String(formData.get("subtitle") || "") || null,
      body: String(formData.get("body") || "") || null,
      enabled: formData.get("enabled") === "on",
      display_order: Number(formData.get("display_order") || 0),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) throw new Error(error.message);
  await logActivity(supabase, {
    actorId: user.id,
    action: "update",
    entityType: "homepage_sections",
    entityId: id,
    summary: "Updated homepage section",
  });
  revalidatePath("/admin/homepage");
  revalidatePath("/");
}
