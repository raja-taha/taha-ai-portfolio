import type { Metadata } from "next";
import { capabilityGroups, processSteps } from "@/data/capabilities";
import { architectureDiagrams } from "@/data/architecture";
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "AI engineering, agent architecture, automation, full-stack development, and infrastructure practices.",
};

export default function EngineeringPage() {
  return (
    <div className="border-b border-border">
      <section className="border-b border-border py-16 md:py-24">
        <div className="section-pad">
          <div className="container-wide">
            <SectionHeading
              eyebrow="Engineering"
              title="Technical practice in depth"
              description="How I approach AI systems, automation pipelines, full-stack products, and production infrastructure — with interactive architecture references."
            />
          </div>
        </div>
      </section>

      {capabilityGroups.map((group, index) => (
        <section
          key={group.id}
          className="border-b border-border py-14 md:py-16"
        >
          <div className="section-pad">
            <div className="container-wide grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-text">
                  {group.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {group.description}
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    className="border border-border bg-bg-elevated/30 p-4"
                  >
                    <p className="text-sm font-medium text-text">{item.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-text-muted">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="border-b border-border py-16 md:py-20">
        <div className="section-pad">
          <div className="container-wide">
            <SectionHeading
              eyebrow="Process"
              title="Discovery to deployment"
            />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((step) => (
                <li
                  key={step.id}
                  className="border border-border bg-bg-elevated/30 p-5"
                >
                  <p className="font-mono text-xs text-accent">{step.id}</p>
                  <h3 className="mt-2 font-semibold text-text">{step.title}</h3>
                  <p className="mt-2 text-sm text-text-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-pad">
          <div className="container-wide space-y-10">
            <SectionHeading
              eyebrow="Architecture references"
              title="Interactive system models"
              description="Click nodes to inspect each stage. These are explanatory diagrams — not live systems."
            />
            {architectureDiagrams.map((diagram) => (
              <ArchitectureDiagram key={diagram.id} diagram={diagram} />
            ))}
            <div className="flex justify-center pt-4">
              <Button href="/projects">See these ideas in projects</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
