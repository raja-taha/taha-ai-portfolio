"use server";

import { revalidateCms } from "@/lib/cms/revalidate";
import { requireAdmin } from "@/lib/admin/auth";

export async function updateInquiryStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "new");
  await supabase
    .from("contact_inquiries")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);
  revalidateCms("/admin/inquiries");
}

export async function deleteInquiry(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") || "");
  await supabase.from("contact_inquiries").delete().eq("id", id);
  revalidateCms("/admin/inquiries");
}
