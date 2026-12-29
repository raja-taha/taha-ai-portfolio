"use server";

import { revalidateCms } from "@/lib/cms/revalidate";
import { requireAdmin } from "@/lib/admin/auth";
import { deleteLocalFile } from "@/lib/uploads";
import { logActivity } from "@/lib/admin/activity";

export async function deleteMedia(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const url = String(formData.get("url") || "");

  // Soft guard: referenced by projects
  const { count } = await supabase
    .from("projects")
    .select("id", { count: "exact", head: true })
    .or(
      `thumbnail_url.eq.${url},hero_image_url.eq.${url},cover_image_url.eq.${url},og_image_url.eq.${url}`,
    );

  if ((count ?? 0) > 0) {
    throw new Error("This media is referenced by a project. Unlink it first.");
  }

  await supabase.from("media_assets").delete().eq("id", id);
  await deleteLocalFile(url);
  await logActivity(supabase, {
    actorId: user.id,
    action: "delete",
    entityType: "media_assets",
    entityId: id,
    summary: `Deleted media ${url}`,
  });
  revalidateCms("/admin/media");
}
