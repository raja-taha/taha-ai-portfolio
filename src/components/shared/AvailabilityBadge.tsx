import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const statusStyles = {
  available: "bg-accent",
  limited: "bg-orange",
  unavailable: "bg-text-dim",
};

export function AvailabilityBadge({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { status, label } = siteConfig.availability;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-bg-soft/80 px-3 py-1.5 text-xs text-text-muted",
        className,
      )}
      title={siteConfig.availability.detail}
    >
      <span
        className={cn(
          "availability-dot size-1.5 rounded-full",
          statusStyles[status],
        )}
        aria-hidden
      />
      <span className="font-mono tracking-wide">
        {compact ? "Available" : label}
      </span>
    </span>
  );
}
