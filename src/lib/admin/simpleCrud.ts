"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";

export async function deleteById(
  table: string,
  formData: FormData,
  paths: string[],
) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") || "");
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw new Error(error.message);
  for (const path of paths) revalidatePath(path);
}
