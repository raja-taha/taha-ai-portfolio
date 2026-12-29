"use server";

import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { requireAdmin } from "@/lib/admin/auth";

export async function createBlogPost(formData: FormData) {
  const { supabase } = await requireAdmin();
  const title = String(formData.get("title") || "").trim();
  const status = String(formData.get("status") || "draft");
  const { error } = await supabase.from("blog_posts").insert({
    title,
    slug: slugify(title, { lower: true, strict: true }),
    excerpt: String(formData.get("excerpt") || "") || null,
    content: String(formData.get("content") || "") || null,
    status,
    published_at: status === "published" ? new Date().toISOString() : null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/blog");
}

export async function deleteBlogPost(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("blog_posts").delete().eq("id", String(formData.get("id") || ""));
  revalidatePath("/admin/blog");
}
