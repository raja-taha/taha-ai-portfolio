"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { adminNav } from "@/lib/admin/nav";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/utils";

export function AdminShell({
  children,
  adminEmail,
}: {
  children: React.ReactNode;
  adminEmail?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  const Nav = (
    <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-3">
      {adminNav.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition",
              active
                ? "bg-accent-dim text-text"
                : "text-text-muted hover:bg-bg-soft hover:text-text",
            )}
          >
            <Icon className={cn("size-4", active && "text-accent")} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-border bg-bg-elevated lg:flex lg:flex-col">
          <div className="border-b border-border px-4 py-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              CMS
            </p>
            <p className="mt-1 text-sm font-semibold">Portfolio Admin</p>
          </div>
          {Nav}
        </aside>

        {open ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/50"
              aria-label="Close sidebar"
              onClick={() => setOpen(false)}
            />
            <aside className="absolute left-0 top-0 flex h-full w-72 flex-col border-r border-border bg-bg-elevated">
              <div className="flex items-center justify-between border-b border-border px-4 py-4">
                <p className="text-sm font-semibold">Navigation</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md p-2 text-text-muted"
                >
                  <X className="size-5" />
                </button>
              </div>
              {Nav}
            </aside>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border bg-bg/90 px-4 backdrop-blur">
            <button
              type="button"
              className="rounded-md border border-border p-2 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </button>
            <p className="hidden text-sm text-text-muted sm:block">
              {adminEmail ?? "Admin"}
            </p>
            <div className="ml-auto flex items-center gap-2">
              <Link
                href="/"
                className="rounded-md border border-border px-3 py-1.5 text-xs text-text-muted hover:text-text"
              >
                View site
              </Link>
              <ThemeToggle />
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-xs text-text-muted hover:text-text"
              >
                <LogOut className="size-3.5" />
                Sign out
              </button>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
