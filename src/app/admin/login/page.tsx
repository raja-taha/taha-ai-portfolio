import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-bg-elevated p-8 shadow-xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Portfolio CMS
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-text">Admin sign in</h1>
        <p className="mt-2 text-sm text-text-muted">
          Manage projects, resumes, media, and site content.
        </p>
        <Suspense fallback={<p className="mt-6 text-sm text-text-dim">Loading…</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
