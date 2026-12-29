"use client";

import { useMemo, useState } from "react";
import type { ArchitectureDiagram as Diagram } from "@/data/architecture";
import { cn } from "@/lib/utils";

export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const [selected, setSelected] = useState(diagram.nodes[0]?.id ?? "");
  const node = useMemo(
    () => diagram.nodes.find((n) => n.id === selected) ?? diagram.nodes[0],
    [diagram.nodes, selected],
  );

  const get = (id: string) => diagram.nodes.find((n) => n.id === id)!;

  return (
    <div className="overflow-hidden rounded-md border border-border bg-bg-elevated/40">
      <div className="border-b border-border px-5 py-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          Interactive diagram
        </p>
        <h3 className="mt-2 text-lg font-semibold text-text">{diagram.title}</h3>
        <p className="mt-1 text-sm text-text-muted">{diagram.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="relative aspect-[16/10] border-b border-border lg:col-span-8 lg:aspect-auto lg:min-h-[360px] lg:border-b-0 lg:border-r">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label={`${diagram.title} node graph`}
          >
            {diagram.edges.map((edge) => {
              const a = get(edge.from);
              const b = get(edge.to);
              const lit =
                selected === edge.from || selected === edge.to;
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={lit ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={lit ? 0.5 : 0.3}
                  opacity={lit ? 1 : 0.5}
                  className={lit ? "flow-line" : undefined}
                />
              );
            })}
          </svg>

          {diagram.nodes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelected(n.id)}
              className={cn(
                "focus-ring absolute -translate-x-1/2 -translate-y-1/2 rounded border px-2.5 py-1.5 text-left transition",
                selected === n.id
                  ? "border-accent bg-accent text-[#0b0c0e] shadow-[0_0_24px_var(--accent-glow)]"
                  : "border-border bg-bg-soft text-text-muted hover:border-border-strong hover:text-text",
              )}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              aria-pressed={selected === n.id}
            >
              <span className="block whitespace-nowrap font-mono text-[10px] font-medium tracking-wide sm:text-[11px]">
                {n.label}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-between p-5 lg:col-span-4 lg:p-6">
          <div>
            <p className="mono-label">Selected node</p>
            <h4 className="mt-3 text-xl font-semibold text-text">{node.label}</h4>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              {node.explanation}
            </p>
          </div>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-text-dim">
            Click nodes to inspect · Decorative simulation
          </p>
        </div>
      </div>
    </div>
  );
}
