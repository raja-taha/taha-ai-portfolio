import { randomUUID } from "crypto";
import { mkdir, writeFile, unlink, access } from "fs/promises";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

const ALLOWED_MIME: Record<string, string[]> = {
  image: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"],
  pdf: ["application/pdf"],
};

export type UploadKind = "image" | "pdf" | "any";

export function getUploadRoot() {
  return UPLOAD_ROOT;
}

export async function ensureUploadDir(folder = "general") {
  const dir = path.join(UPLOAD_ROOT, folder);
  await mkdir(dir, { recursive: true });
  return dir;
}

export function validateUpload(
  file: File,
  kind: UploadKind = "any",
  maxBytes = 10 * 1024 * 1024,
) {
  if (file.size > maxBytes) {
    throw new Error(`File too large. Max ${(maxBytes / (1024 * 1024)).toFixed(0)}MB.`);
  }

  const mime = file.type || "application/octet-stream";
  if (kind === "image" && !ALLOWED_MIME.image.includes(mime)) {
    throw new Error("Invalid image type. Use JPG, PNG, WebP, GIF, or SVG.");
  }
  if (kind === "pdf" && !ALLOWED_MIME.pdf.includes(mime)) {
    throw new Error("Invalid file type. PDF required.");
  }
  if (
    kind === "any" &&
    ![...ALLOWED_MIME.image, ...ALLOWED_MIME.pdf].includes(mime)
  ) {
    throw new Error("Unsupported file type.");
  }

  return mime;
}

function extensionFor(mime: string, originalName: string) {
  const fromName = path.extname(originalName).toLowerCase();
  if (fromName) return fromName;
  const map: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "image/svg+xml": ".svg",
    "application/pdf": ".pdf",
  };
  return map[mime] ?? "";
}

export async function saveLocalFile(
  file: File,
  folder = "general",
): Promise<{
  filename: string;
  localPath: string;
  publicUrl: string;
  mimeType: string;
  sizeBytes: number;
}> {
  const mimeType = validateUpload(file, "any");
  const dir = await ensureUploadDir(folder);
  const filename = `${randomUUID()}${extensionFor(mimeType, file.name)}`;
  const absolute = path.join(dir, filename);
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(absolute, buffer);

  const relative = path.posix.join("uploads", folder, filename);
  return {
    filename,
    localPath: relative,
    publicUrl: `/${relative}`,
    mimeType,
    sizeBytes: file.size,
  };
}

export async function deleteLocalFile(publicUrlOrRelative: string) {
  const cleaned = publicUrlOrRelative.replace(/^\//, "");
  if (!cleaned.startsWith("uploads/")) return;
  const absolute = path.join(process.cwd(), "public", cleaned);
  try {
    await access(absolute);
    await unlink(absolute);
  } catch {
    // already gone
  }
}
