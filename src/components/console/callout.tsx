import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Tone } from "@/components/console/status-pill";

const levels: Record<Exclude<Tone, "neutral">, { bar: string; text: string }> = {
  ok: { bar: "bg-signal-ok", text: "text-signal-ok" },
  danger: { bar: "bg-signal-danger", text: "text-signal-danger" },
  warn: { bar: "bg-signal-warn", text: "text-signal-warn" },
  info: { bar: "bg-signal-info", text: "text-signal-info" },
};

export function Callout({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: Exclude<Tone, "neutral">;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const level = levels[tone];

  return (
    <div className={cn("flex gap-3 border border-border bg-card/60", className)}>
      <span aria-hidden className={cn("w-1 shrink-0", level.bar)} />
      <div className="py-3 pr-5">
        <h3 className={cn("font-display text-sm font-semibold", level.text)}>{title}</h3>
        <div className="mt-1.5 space-y-2 text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
