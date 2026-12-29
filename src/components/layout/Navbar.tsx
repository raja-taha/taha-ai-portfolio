"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/data/site";
import { AvailabilityBadge } from "@/components/shared/AvailabilityBadge";
import { ResumeMenu } from "@/components/layout/ResumeMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const next = window.scrollY > 12;
        setScrolled((prev) => (prev === next ? prev : next));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-colors duration-300",
          scrolled
            ? "border-border bg-bg/85 backdrop-blur-xl"
            : "border-transparent bg-bg/40 backdrop-blur-md",
        )}
      >
        <div className="section-pad">
          <div className="container-wide flex h-[var(--nav-height)] items-center justify-between gap-4">
            <Link
              href="/"
              className="focus-ring group flex items-center gap-3 rounded-md"
            >
              <span className="flex size-8 items-center justify-center rounded border border-border bg-bg-soft font-mono text-xs text-accent transition group-hover:border-accent/40">
                MT
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="text-sm font-semibold tracking-tight text-text">
                  {siteConfig.name}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-dim">
                  Engineering Portfolio
                </span>
              </span>
            </Link>

            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Primary"
            >
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "focus-ring relative rounded-md px-3 py-2 text-sm transition",
                    isActive(item.href)
                      ? "text-text"
                      : "text-text-muted hover:text-text",
                  )}
                >
                  {item.label}
                  {isActive(item.href) ? (
                    <motion.span
                      layoutId={reduce ? undefined : "nav-indicator"}
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-accent"
                    />
                  ) : null}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-2 md:flex">
              <AvailabilityBadge compact className="hidden xl:inline-flex" />
              <ThemeToggle />
              <ResumeMenu />
              <Button href="/contact" size="sm" magnetic>
                Let&apos;s Talk
              </Button>
            </div>

            <button
              type="button"
              className="focus-ring inline-flex size-10 items-center justify-center rounded-md border border-border bg-bg-soft text-text lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/70"
              aria-label="Close menu overlay"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="absolute right-0 top-0 flex h-full w-[min(100%,22rem)] flex-col border-l border-border bg-bg"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex h-[var(--nav-height)] items-center justify-between border-b border-border px-5">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
                  Navigation
                </span>
                <button
                  type="button"
                  className="focus-ring rounded-md p-2 text-text"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav className="flex flex-1 flex-col gap-1 p-4" aria-label="Mobile">
                {siteConfig.nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-md border border-transparent px-4 py-3 text-base transition",
                        isActive(item.href)
                          ? "border-border bg-bg-soft text-text"
                          : "text-text-muted hover:bg-bg-soft hover:text-text",
                      )}
                    >
                      {item.label}
                      <span className="font-mono text-[10px] text-text-dim">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="space-y-3 border-t border-border p-4">
                <div className="flex items-center justify-between gap-3">
                  <AvailabilityBadge />
                  <ThemeToggle />
                </div>
                <div className="flex flex-col gap-2">
                  <ResumeMenu variant="cta" />
                  <Button href="/contact" className="w-full">
                    Let&apos;s Talk
                  </Button>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
