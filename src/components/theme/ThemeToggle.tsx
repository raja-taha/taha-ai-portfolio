"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={cn(
        "focus-ring inline-flex size-9 items-center justify-center rounded-md border border-border bg-bg-soft text-text-muted transition hover:border-border-strong hover:text-text",
        className,
      )}
    >
      <span className="relative size-4" aria-hidden>
        <Sun
          className={cn(
            "absolute inset-0 size-4 transition-opacity",
            isDark ? "opacity-100" : "opacity-0",
          )}
        />
        <Moon
          className={cn(
            "absolute inset-0 size-4 transition-opacity",
            isDark ? "opacity-0" : "opacity-100",
          )}
        />
      </span>
    </button>
  );
}
