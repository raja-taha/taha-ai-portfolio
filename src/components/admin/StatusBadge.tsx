import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  published: "border-accent/40 bg-accent-dim text-accent",
  draft: "border-border bg-bg-soft text-text-muted",
  archived: "border-border text-text-dim",
  new: "border-cyan/40 bg-cyan/10 text-cyan",
  in_progress: "border-orange/40 bg-orange/10 text-orange",
  responded: "border-accent/40 bg-accent-dim text-accent",
  available: "border-accent/40 bg-accent-dim text-accent",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
        styles[status] ?? styles.draft,
      )}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
