"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ConfirmDeleteProps = {
  action: (formData: FormData) => void | Promise<void>;
  fields?: Record<string, string>;
  itemName?: string;
  title?: string;
  description?: string;
  confirmLabel?: string;
  className?: string;
  children?: React.ReactNode;
};

export function ConfirmDelete({
  action,
  fields = {},
  itemName,
  title = "Delete permanently?",
  description,
  confirmLabel = "Delete",
  className,
  children = "Delete",
}: ConfirmDeleteProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !pending) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, pending]);

  function onConfirm() {
    setError(null);
    const fd = new FormData();
    for (const [key, value] of Object.entries(fields)) {
      fd.set(key, value);
    }
    startTransition(async () => {
      try {
        await action(fd);
        setOpen(false);
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Delete failed");
      }
    });
  }

  const detail =
    description ??
    (itemName
      ? `“${itemName}” will be removed. This cannot be undone.`
      : "This item will be removed permanently. This cannot be undone.");

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        className={cn(className ?? "text-xs text-danger")}
      >
        {children}
      </button>

      {mounted && open
        ? createPortal(
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <button
                type="button"
                aria-label="Close dialog"
                className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
                disabled={pending}
                onClick={() => !pending && setOpen(false)}
              />
              <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descId}
                className="relative w-full max-w-md rounded-md border border-border bg-bg-elevated p-5 shadow-xl"
              >
                <div className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-danger/30 bg-danger/10 text-danger">
                    <AlertTriangle className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h2
                      id={titleId}
                      className="text-base font-semibold text-text"
                    >
                      {title}
                    </h2>
                    <p id={descId} className="mt-1.5 text-sm text-text-muted">
                      {detail}
                    </p>
                    {error ? (
                      <p className="mt-2 text-sm text-danger" role="alert">
                        {error}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-2">
                  <button
                    ref={cancelRef}
                    type="button"
                    disabled={pending}
                    onClick={() => setOpen(false)}
                    className="rounded-md border border-border px-3.5 py-2 text-sm text-text-muted transition hover:text-text disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={onConfirm}
                    className="inline-flex items-center gap-2 rounded-md bg-danger px-3.5 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
                  >
                    {pending ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : null}
                    {confirmLabel}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
