import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";

export async function requireAdmin() {
  const { configured } = getSupabaseEnv();
  if (!configured) {
    redirect("/admin/login?error=supabase_not_configured");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  if (!admin) {
    redirect("/admin/login?error=not_admin");
  }

  return { user, admin, supabase };
}

export async function getAdminSession() {
  const { configured } = getSupabaseEnv();
  if (!configured) return null;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data: admin } = await supabase
      .from("admin_users")
      .select("id, email, full_name, role")
      .eq("id", user.id)
      .maybeSingle();
    if (!admin) return null;
    return { user, admin, supabase };
  } catch {
    return null;
  }
}
