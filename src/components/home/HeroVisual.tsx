"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const nodes = [
  { id: "req", label: "Requirements", x: 18, y: 22 },
  { id: "arch", label: "Architecture", x: 50, y: 14 },
  { id: "ai", label: "AI Layer", x: 78, y: 28 },
  { id: "api", label: "Integrations", x: 22, y: 58 },
  { id: "auto", label: "Automation", x: 50, y: 52 },
  { id: "deploy", label: "Deploy", x: 78, y: 64 },
  { id: "out", label: "Outcomes", x: 50, y: 86 },
];

const edges: [string, string][] = [
  ["req", "arch"],
  ["arch", "ai"],
  ["arch", "api"],
  ["arch", "auto"],
  ["ai", "auto"],
  ["api", "auto"],
  ["auto", "deploy"],
  ["ai", "deploy"],
  ["deploy", "out"],
];

const snippets = [
  "orchestrator.route(intent)",
  "await rag.retrieve(query)",
  "if approval.required → draft",
  "dispatch.failClosed(job)",
  "tenant.scope(orgId)",
];

export function HeroVisual() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState(0);
  const [snippet, setSnippet] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (reduce || !visible) return;
    const a = setInterval(() => setActive((v) => (v + 1) % edges.length), 1400);
    const s = setInterval(
      () => setSnippet((v) => (v + 1) % snippets.length),
      2200,
    );
    return () => {
      clearInterval(a);
      clearInterval(s);
    };
  }, [reduce, visible]);

  const get = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden rounded-lg border border-border bg-bg-elevated"
    >
      <div className="absolute inset-0 grid-bg grid-fade opacity-70" />
      <div className="relative border-b border-border px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-[11px] text-text-dim">
              system-map.decorative
            </span>
          </div>
          <span className="rounded border border-border bg-bg-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
            Visual only
          </span>
        </div>
      </div>

      <div className="relative aspect-[4/3] w-full sm:aspect-[5/4] lg:aspect-square xl:aspect-[5/4]">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {edges.map(([from, to], i) => {
            const a = get(from);
            const b = get(to);
            const isLit = !reduce && visible && active === i;
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className={isLit ? "flow-line" : undefined}
                stroke={isLit ? "var(--accent)" : "var(--border-strong)"}
                strokeWidth={isLit ? 0.45 : 0.3}
                opacity={isLit ? 1 : 0.55}
              />
            );
          })}
          {nodes.map((node, i) => {
            const lit =
              !reduce && visible && edges[active]?.includes(node.id);
            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={lit ? 2.4 : 2}
                  fill={lit ? "var(--accent)" : "var(--bg-soft)"}
                  stroke={lit ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={0.35}
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.08 * i, duration: 0.4 }}
                />
                <text
                  x={node.x}
                  y={node.y + 5.5}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="2.6"
                  fontFamily="var(--font-geist-mono)"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="absolute bottom-4 left-4 right-4 rounded-md border border-border bg-bg/90 p-3 font-mono text-[11px] leading-relaxed text-text-muted backdrop-blur">
          <div className="mb-1 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-text-dim">
            <span>execution.trace</span>
            <span className="text-accent">decorative</span>
          </div>
          <p className="text-text">
            <span className="text-accent">›</span> {snippets[snippet]}
            <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-accent/80" />
          </p>
        </div>
      </div>
    </div>
  );
}
