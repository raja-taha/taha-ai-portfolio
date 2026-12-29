"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ArchitectureDiagram as Diagram } from "@/data/architecture";
import { cn } from "@/lib/utils";

type Point = { x: number; y: number };
type EdgeGeom = {
  key: string;
  from: string;
  to: string;
  d: string;
};

function edgePoint(
  from: { x: number; y: number; w: number; h: number },
  to: { x: number; y: number; w: number; h: number },
): { start: Point; end: Point } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;

  const fromPadX = from.w / 2 + 2;
  const fromPadY = from.h / 2 + 2;
  const toPadX = to.w / 2 + 2;
  const toPadY = to.h / 2 + 2;

  const fromScale = Math.min(
    fromPadX / Math.max(Math.abs(ux), 0.001),
    fromPadY / Math.max(Math.abs(uy), 0.001),
  );
  const toScale = Math.min(
    toPadX / Math.max(Math.abs(ux), 0.001),
    toPadY / Math.max(Math.abs(uy), 0.001),
  );

  return {
    start: { x: from.x + ux * fromScale, y: from.y + uy * fromScale },
    end: { x: to.x - ux * toScale, y: to.y - uy * toScale },
  };
}

function curvePath(start: Point, end: Point): string {
  const dx = end.x - start.x;
  const midX = start.x + dx * 0.5;
  return `M ${start.x} ${start.y} C ${midX} ${start.y}, ${midX} ${end.y}, ${end.x} ${end.y}`;
}

function useIsDesktop(minWidth = 768) {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const apply = () => setDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [minWidth]);
  return desktop;
}

export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const [selected, setSelected] = useState(diagram.nodes[0]?.id ?? "");
  const desktop = useIsDesktop();
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [edges, setEdges] = useState<EdgeGeom[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const node = useMemo(
    () => diagram.nodes.find((n) => n.id === selected) ?? diagram.nodes[0],
    [diagram.nodes, selected],
  );

  const setNodeRef = useCallback(
    (id: string) => (el: HTMLButtonElement | null) => {
      if (el) nodeRefs.current.set(id, el);
      else nodeRefs.current.delete(id);
    },
    [],
  );

  const recompute = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const bounds = container.getBoundingClientRect();
    setSize({ w: bounds.width, h: bounds.height });

    const centers = new Map<
      string,
      { x: number; y: number; w: number; h: number }
    >();

    for (const n of diagram.nodes) {
      const el = nodeRefs.current.get(n.id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      centers.set(n.id, {
        x: r.left - bounds.left + r.width / 2,
        y: r.top - bounds.top + r.height / 2,
        w: r.width,
        h: r.height,
      });
    }

    const next: EdgeGeom[] = [];
    for (const edge of diagram.edges) {
      const a = centers.get(edge.from);
      const b = centers.get(edge.to);
      if (!a || !b) continue;
      const { start, end } = edgePoint(a, b);
      next.push({
        key: `${edge.from}-${edge.to}`,
        from: edge.from,
        to: edge.to,
        d: curvePath(start, end),
      });
    }
    setEdges(next);
  }, [diagram.edges, diagram.nodes]);

  useLayoutEffect(() => {
    if (!desktop) return;
    recompute();
    const id = requestAnimationFrame(() => recompute());
    return () => cancelAnimationFrame(id);
  }, [recompute, diagram.id, desktop]);

  useEffect(() => {
    if (!desktop) return;
    const container = containerRef.current;
    if (!container) return;

    let raf = 0;
    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          raf = 0;
          recompute();
        });
      }, 80);
    };

    const ro = new ResizeObserver(schedule);
    ro.observe(container);
    window.addEventListener("resize", schedule, { passive: true });
    const boot = window.setTimeout(recompute, 50);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", schedule);
      window.clearTimeout(timer);
      window.clearTimeout(boot);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [recompute, desktop]);

  return (
    <div className="overflow-hidden rounded-md border border-border bg-bg-elevated/40">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          Interactive diagram
        </p>
        <h3 className="mt-2 text-lg font-semibold text-text">{diagram.title}</h3>
        <p className="mt-1 text-sm text-text-muted">{diagram.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Mobile: vertical step list — avoids overlapping absolute nodes */}
        <div className="border-b border-border p-4 md:hidden">
          <ol className="space-y-2">
            {diagram.nodes.map((n, index) => {
              const active = selected === n.id;
              return (
                <li key={n.id} className="relative">
                  {index < diagram.nodes.length - 1 ? (
                    <span
                      aria-hidden
                      className="absolute left-[15px] top-10 h-[calc(100%-8px)] w-px bg-border"
                    />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSelected(n.id)}
                    aria-pressed={active}
                    className={cn(
                      "focus-ring relative z-10 flex w-full items-start gap-3 rounded-md border px-3 py-3 text-left transition",
                      active
                        ? "border-accent bg-accent text-accent-fg"
                        : "border-border bg-bg-elevated text-text hover:border-border-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px]",
                        active
                          ? "bg-accent-fg/15 text-accent-fg"
                          : "bg-bg-soft text-text-dim",
                      )}
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium leading-snug">
                        {n.label}
                      </span>
                      {active ? (
                        <span
                          className={cn(
                            "mt-1 block text-xs leading-relaxed",
                            active ? "text-accent-fg/80" : "text-text-muted",
                          )}
                        >
                          {n.explanation}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Desktop / tablet canvas */}
        <div
          ref={containerRef}
          className="relative hidden min-h-[360px] border-b border-border md:block lg:col-span-8 lg:min-h-[420px] lg:border-b-0 lg:border-r"
        >
          <div className="absolute inset-0 grid-bg opacity-40" />

          {desktop && size.w > 0 ? (
            <svg
              width={size.w}
              height={size.h}
              className="pointer-events-none absolute inset-0"
              aria-hidden
            >
              <defs>
                <marker
                  id={`arrow-${diagram.id}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--border-strong)" />
                </marker>
                <marker
                  id={`arrow-lit-${diagram.id}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent)" />
                </marker>
              </defs>
              {edges.map((edge) => {
                const lit = selected === edge.from || selected === edge.to;
                return (
                  <path
                    key={edge.key}
                    d={edge.d}
                    fill="none"
                    stroke={lit ? "var(--accent)" : "var(--border-strong)"}
                    strokeWidth={lit ? 2 : 1.5}
                    strokeLinecap="round"
                    opacity={lit ? 1 : 0.65}
                    markerEnd={`url(#${lit ? `arrow-lit-${diagram.id}` : `arrow-${diagram.id}`})`}
                  />
                );
              })}
            </svg>
          ) : null}

          {diagram.nodes.map((n) => (
            <button
              key={n.id}
              ref={setNodeRef(n.id)}
              type="button"
              onClick={() => setSelected(n.id)}
              className={cn(
                "focus-ring absolute z-10 max-w-[9.5rem] -translate-x-1/2 -translate-y-1/2 rounded-md border px-2.5 py-2 text-left shadow-sm transition lg:max-w-none lg:px-3",
                selected === n.id
                  ? "border-accent bg-accent text-accent-fg shadow-sm ring-1 ring-accent/40"
                  : "border-border bg-bg-elevated text-text-muted hover:border-border-strong hover:bg-bg-soft hover:text-text",
              )}
              style={{
                left: `${Math.min(92, Math.max(8, n.x))}%`,
                top: `${Math.min(90, Math.max(10, n.y))}%`,
              }}
              aria-pressed={selected === n.id}
            >
              <span className="block text-center font-mono text-[10px] font-medium leading-tight tracking-wide lg:text-[11px]">
                {n.label}
              </span>
            </button>
          ))}
        </div>

        <div className="hidden flex-col justify-between p-5 md:flex lg:col-span-4 lg:p-6">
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
