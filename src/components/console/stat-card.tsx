import { cn } from "@/lib/utils";

export function StatCard({
  value,
  label,
  hint,
  className,
}: {
  value: string | number;
  label: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={cn("border border-border bg-card/50 px-4 py-3", className)}>
      <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
      {hint ? <div className="mt-1.5 font-mono text-[11px] text-muted-foreground/75">{hint}</div> : null}
    </div>
  );
}
