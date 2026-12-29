"use client";

import { useState } from "react";
import { architectureDiagrams } from "@/data/architecture";
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ArchitectureLab() {
  const [active, setActive] = useState(architectureDiagrams[0].id);
  const diagram =
    architectureDiagrams.find((d) => d.id === active) ??
    architectureDiagrams[0];

  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Technical Architecture Lab"
              title="How I think in systems"
              description="Interactive diagrams for AI agents, multi-tenant SaaS, and business automation. Click nodes to inspect each stage."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <div
              role="tablist"
              aria-label="Architecture diagrams"
              className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]"
            >
              {architectureDiagrams.map((item, index) => (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active === item.id}
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "focus-ring shrink-0 rounded-md border px-3.5 py-2.5 text-left text-sm transition sm:px-4",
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
