"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function MediaUploader({
  folder = "general",
  accept = "image/*,application/pdf",
  onUploaded,
}: {
  folder?: string;
  accept?: string;
  onUploaded?: (url: string) => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !json.ok || !json.url) {
        throw new Error(json.error || "Upload failed");
      }
      toast.success("Uploaded");
      onUploaded?.(json.url);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  }

  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-bg-soft px-4 py-2 text-sm text-text-muted hover:text-text">
      {loading ? "Uploading…" : "Upload file"}
      <input
        type="file"
        accept={accept}
        className="hidden"
        disabled={loading}
        onChange={onChange}
      />
    </label>
  );
}
