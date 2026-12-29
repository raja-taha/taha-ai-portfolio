"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { saveLocalFile, deleteLocalFile } from "@/lib/uploads";
import { logActivity } from "@/lib/admin/activity";

export async function createResumeFromUpload(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const title = String(formData.get("title") || "").trim();
  const file = formData.get("file");
  if (!title || !(file instanceof File)) {
    throw new Error("Title and PDF file are required");
  }

  const saved = await saveLocalFile(file, "resumes");
  const { data, error } = await supabase
    .from("resumes")
    .insert({
      title,
      category: String(formData.get("category") || "general"),
      version: String(formData.get("version") || "1.0"),
      file_name: saved.filename,
      mime_type: saved.mimeType,
      size_bytes: saved.sizeBytes,
      local_path: saved.localPath,
      public_url: saved.publicUrl,
      public_download: true,
      is_active: false,
    })
    .select("id")
    .single();
  if (error) throw new Error(error.message);

  await logActivity(supabase, {
    actorId: user.id,
    action: "upload",
    entityType: "resumes",
    entityId: data.id,
    summary: `Uploaded resume “${title}”`,
  });

  revalidatePath("/admin/resumes");
  revalidatePath("/");
}

export async function setActiveResume(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  await supabase.from("resumes").update({ is_active: false }).neq("id", id);
  await supabase.from("resumes").update({ is_active: true }).eq("id", id);
  await logActivity(supabase, {
    actorId: user.id,
    action: "update",
    entityType: "resumes",
    entityId: id,
    summary: "Set active resume",
  });
  revalidatePath("/admin/resumes");
  revalidatePath("/");
}

export async function toggleResumePublic(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const publicDownload = String(formData.get("public_download") || "0") === "1";
  await supabase
    .from("resumes")
    .update({ public_download: publicDownload })
    .eq("id", id);
  revalidatePath("/admin/resumes");
  revalidatePath("/");
}

export async function deleteResume(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const url = String(formData.get("url") || "");
  await supabase.from("resumes").delete().eq("id", id);
  await deleteLocalFile(url);
  await logActivity(supabase, {
    actorId: user.id,
    action: "delete",
    entityType: "resumes",
    entityId: id,
    summary: "Deleted resume",
  });
  revalidatePath("/admin/resumes");
  revalidatePath("/");
}
