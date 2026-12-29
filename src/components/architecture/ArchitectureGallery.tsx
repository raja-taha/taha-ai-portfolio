"use client";

import { useState } from "react";
import { architectureDiagrams } from "@/data/architecture";
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { cn } from "@/lib/utils";

/** Renders one interactive diagram at a time to avoid stacking ResizeObservers. */
export function ArchitectureGallery() {
  const [active, setActive] = useState(architectureDiagrams[0].id);
  const diagram =
    architectureDiagrams.find((d) => d.id === active) ??
    architectureDiagrams[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Architecture diagrams"
        className="mb-6 flex flex-wrap gap-2"
      >
        {architectureDiagrams.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={active === item.id}
            onClick={() => setActive(item.id)}
            className={cn(
              "focus-ring rounded-md border px-4 py-2.5 text-sm transition",
              active === item.id
                ? "border-accent/40 bg-accent-dim text-text"
                : "border-border text-text-muted hover:border-border-strong hover:text-text",
            )}
          >
            <span className="mr-2 font-mono text-[10px] text-text-dim">
              {String.fromCharCode(65 + index)}
            </span>
            {item.title}
          </button>
        ))}
      </div>
      <ArchitectureDiagram key={diagram.id} diagram={diagram} />
    </div>
  );
}
