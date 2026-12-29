"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function ResumeMenu({
  variant = "nav",
}: {
  variant?: "nav" | "cta";
}) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"top" | "bottom">("bottom");
  const ref = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const primary =
    siteConfig.resumes.find((r) => r.primary) ?? siteConfig.resumes[0];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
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
  }, []);

  useLayoutEffect(() => {
    if (!open || !ref.current) return;

    const updatePlacement = () => {
      const trigger = ref.current?.getBoundingClientRect();
      if (!trigger) return;
      const menuHeight = menuRef.current?.offsetHeight ?? 260;
      const spaceBelow = window.innerHeight - trigger.bottom;
      const spaceAbove = trigger.top;
      const preferTop =
        spaceBelow < menuHeight + 16 && spaceAbove > spaceBelow;
      setPlacement(preferTop ? "top" : "bottom");
    };

    updatePlacement();
    window.addEventListener("resize", updatePlacement);
    window.addEventListener("scroll", updatePlacement, true);
    return () => {
      window.removeEventListener("resize", updatePlacement);
      window.removeEventListener("scroll", updatePlacement, true);
    };
  }, [open]);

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

      {open ? (
        <div
          ref={menuRef}
          role="menu"
          className={cn(
            "absolute right-0 z-50 w-72 overflow-hidden rounded-md border border-border bg-bg-elevated shadow-2xl shadow-black/20 dark:shadow-black/40",
            placement === "top" ? "bottom-full mb-2" : "top-full mt-2",
          )}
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
              <FileText className="mt-0.5 size-4 text-accent" aria-hidden />
              <span>
                <span className="block font-medium text-text">
                  {resume.label}
                </span>
                <span className="mt-0.5 block text-xs text-text-dim">
                  PDF · {resume.primary ? "Primary" : "Alternate positioning"}
                </span>
              </span>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
