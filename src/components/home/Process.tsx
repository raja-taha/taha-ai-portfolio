"use client";

import { useState } from "react";
import { processSteps } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Process() {
  const [active, setActive] = useState(0);

  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="How I Solve Problems"
              title="An engineering process, not a buzzword funnel"
              description="From understanding the business constraint to deploying and monitoring the system that addresses it."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            {/* Desktop horizontal */}
            <div className="hidden md:block">
              <div className="relative mb-10">
                <div className="absolute left-0 right-0 top-5 h-px bg-border" />
                <ol className="relative grid grid-cols-6 gap-3">
                  {processSteps.map((step, index) => (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        className="focus-ring group w-full text-left"
                        aria-current={active === index ? "step" : undefined}
                      >
                        <span
                          className={cn(
                            "relative z-10 mb-4 flex size-10 items-center justify-center rounded-full border font-mono text-xs transition",
                            active === index
                              ? "border-accent bg-accent text-[#0b0c0e]"
                              : "border-border bg-bg text-text-muted group-hover:border-border-strong",
                          )}
                        >
                          {step.id}
                        </span>
                        <span
                          className={cn(
                            "block text-sm font-semibold transition",
                            active === index
                              ? "text-text"
                              : "text-text-muted group-hover:text-text",
                          )}
                        >
                          {step.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-md border border-border bg-bg-elevated/50 p-8">
                <p className="mono-label text-accent">
                  Step {processSteps[active].id}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-text">
                  {processSteps[active].title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-muted">
                  {processSteps[active].description}
                </p>
              </div>
            </div>

            {/* Mobile vertical */}
            <ol className="space-y-0 md:hidden">
              {processSteps.map((step, index) => (
                <li key={step.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {index < processSteps.length - 1 ? (
                    <span className="absolute left-[15px] top-8 h-[calc(100%-16px)] w-px bg-border" />
                  ) : null}
                  <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent-dim font-mono text-[10px] text-accent">
                    {step.id}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-text">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
