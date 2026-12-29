"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Download, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type MenuPos = {
  top: number;
  left: number;
  width: number;
  openUp: boolean;
};

export function ResumeMenu({
  variant = "nav",
}: {
  variant?: "nav" | "cta";
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState<MenuPos | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const primary =
    siteConfig.resumes.find((r) => r.primary) ?? siteConfig.resumes[0];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !ref.current) return;

    const update = () => {
      const trigger = ref.current?.getBoundingClientRect();
      if (!trigger) return;

      const gap = 8;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = 12;
      const preferredWidth = Math.min(288, vw - pad * 2);
      const menuHeight = menuRef.current?.offsetHeight ?? 260;

      const spaceBelow = vh - trigger.bottom - gap;
      const spaceAbove = trigger.top - gap;
      const openUp =
        spaceBelow < menuHeight && spaceAbove > spaceBelow;

      let left = trigger.right - preferredWidth;
      left = Math.max(pad, Math.min(left, vw - preferredWidth - pad));

      const top = openUp
        ? Math.max(pad, trigger.top - gap - menuHeight)
        : Math.min(trigger.bottom + gap, vh - pad - 40);

      setPos({
        top,
        left,
        width: preferredWidth,
        openUp,
      });
    };

    // Seed a position so the portal mounts, then refine after measure
    update();
    const raf = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) setPos(null);
  }, [open]);

  const menu =
    open && mounted
      ? createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{
              position: "fixed",
              top: pos?.top ?? -9999,
              left: pos?.left ?? 12,
              width: pos?.width ?? Math.min(288, window.innerWidth - 24),
              zIndex: 80,
              visibility: pos ? "visible" : "hidden",
            }}
            className="overflow-hidden rounded-md border border-border bg-bg-elevated shadow-[var(--shadow-menu)]"
          >
            <p className="border-b border-border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-text-dim">
              Download resume version
            </p>
            {siteConfig.resumes.map((resume) => (
              <a
                key={resume.id}
                role="menuitem"
                href={resume.href}
                download
                onClick={() => setOpen(false)}
                className="flex items-start gap-3 px-3 py-3 text-sm text-text-muted transition hover:bg-bg-soft hover:text-text"
              >
                <FileText className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                <span className="min-w-0">
                  <span className="block font-medium leading-snug text-text">
                    {resume.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-text-dim">
                    PDF · {resume.primary ? "Primary" : "Alternate positioning"}
                  </span>
                </span>
              </a>
            ))}
          </div>,
          document.body,
        )
      : null;

  return (
    <div className="relative" ref={ref}>
      <div className="flex items-center">
        <a
          href={primary.href}
          download
          className={cn(
            "focus-ring inline-flex h-9 items-center gap-2 border border-border bg-bg-soft px-3 text-xs font-medium text-text-muted transition hover:border-border-strong hover:text-text",
            variant === "cta" && "h-11 rounded-l-md px-4 text-sm",
            variant === "nav" && "rounded-l-md",
          )}
        >
          <Download className="size-3.5" aria-hidden />
          Resume
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label="Choose resume version"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "focus-ring inline-flex h-9 items-center border border-l-0 border-border bg-bg-soft px-2 text-text-muted transition hover:border-border-strong hover:text-text",
            variant === "cta" && "h-11 rounded-r-md",
            variant === "nav" && "rounded-r-md",
            open && "text-accent",
          )}
        >
          <ChevronDown
            className={cn("size-3.5 transition", open && "rotate-180")}
          />
        </button>
      </div>
      {menu}
    </div>
  );
}
