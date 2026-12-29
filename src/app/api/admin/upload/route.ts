import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { saveLocalFile } from "@/lib/uploads";
import { logActivity } from "@/lib/admin/activity";
import { getSupabaseEnv } from "@/lib/supabase/env";

export async function POST(request: Request) {
  const { configured } = getSupabaseEnv();
  if (!configured) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const form = await request.formData();
  const file = form.get("file");
  const folder = String(form.get("folder") || "general");
  const altText = String(form.get("altText") || "");
  const caption = String(form.get("caption") || "");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File is required." }, { status: 400 });
  }

  try {
    const saved = await saveLocalFile(file, folder);
    const { data: media, error } = await supabase
      .from("media_assets")
      .insert({
        filename: saved.filename,
        original_name: file.name,
        mime_type: saved.mimeType,
        size_bytes: saved.sizeBytes,
        alt_text: altText || null,
        caption: caption || null,
        local_path: saved.localPath,
        public_url: saved.publicUrl,
        folder,
        created_by: user.id,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    await logActivity(supabase, {
      actorId: user.id,
      action: "upload",
      entityType: "media_assets",
      entityId: media.id,
      summary: `Uploaded ${file.name}`,
    });

    return NextResponse.json({ ok: true, url: saved.publicUrl, media });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 400 },
    );
  }
}
