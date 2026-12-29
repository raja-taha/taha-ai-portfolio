"use client";

import { useState } from "react";
import { capabilityGroups } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Capabilities() {
  const [active, setActive] = useState(capabilityGroups[0].id);
  const group =
    capabilityGroups.find((g) => g.id === active) ?? capabilityGroups[0];

  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="What I Engineer"
              title="Capabilities organized by practice"
              description="An interactive map of the work I actually ship — AI systems, automation, full-stack products, and infrastructure."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            <div className="grid gap-6 lg:grid-cols-12">
              <div
                role="tablist"
                aria-label="Capability areas"
                className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible"
              >
                {capabilityGroups.map((item) => (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={active === item.id}
                    onClick={() => setActive(item.id)}
                    className={cn(
                      "focus-ring min-w-[200px] rounded-md border px-4 py-4 text-left transition lg:min-w-0",
                      active === item.id
                        ? "border-accent/40 bg-accent-dim text-text"
                        : "border-border bg-bg-elevated/40 text-text-muted hover:border-border-strong hover:text-text",
                    )}
                  >
                    <span className="block text-sm font-semibold">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-text-dim">
                      {item.description}
                    </span>
                  </button>
                ))}
              </div>

              <div
                role="tabpanel"
                className="rounded-md border border-border bg-bg-elevated/50 p-6 lg:col-span-8 lg:p-8"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                  <h3 className="text-xl font-semibold text-text">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-dim">
                    {group.items.length} capabilities
                  </span>
                </div>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item.label}
                      className="border-l border-border pl-4 transition hover:border-accent"
                    >
                      <p className="text-sm font-medium text-text">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-text-muted">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
