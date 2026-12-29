"use server";

import { revalidateCms } from "@/lib/cms/revalidate";
import { requireAdmin } from "@/lib/admin/auth";

export async function createTestimonial(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("testimonials").insert({
    client_name: String(formData.get("client_name") || ""),
    client_position: String(formData.get("client_position") || "") || null,
    company: String(formData.get("company") || "") || null,
    quote: String(formData.get("quote") || ""),
    status: String(formData.get("status") || "draft"),
  });
  if (error) throw new Error(error.message);
  revalidateCms("/admin/testimonials");
}

export async function deleteTestimonial(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("testimonials").delete().eq("id", String(formData.get("id") || ""));
  revalidateCms("/admin/testimonials");
}
