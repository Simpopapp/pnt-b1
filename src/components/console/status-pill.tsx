import { cn } from "@/lib/utils";

const tones = {
  ok: "border-signal-ok/40 bg-signal-ok/12 text-signal-ok",
  danger: "border-signal-danger/40 bg-signal-danger/12 text-signal-danger",
  warn: "border-signal-warn/40 bg-signal-warn/12 text-signal-warn",
  info: "border-signal-info/40 bg-signal-info/12 text-signal-info",
  neutral: "border-border bg-muted/60 text-muted-foreground",
} as const;

export type Tone = keyof typeof tones;

export function StatusPill({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider uppercase",
        tones[tone],
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
