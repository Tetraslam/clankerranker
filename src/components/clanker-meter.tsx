"use client";

import { cn } from "@/lib/utils";

interface ClankerMeterProps {
  elo: number;
  className?: string;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

function eloToPercent(elo: number): number {
  return Math.max(0, Math.min(100, ((elo - 1200) / 600) * 100));
}

export function eloToLabel(elo: number): string {
  if (elo >= 1800) return "MEGA-CLANKER";
  if (elo >= 1700) return "ULTRA-CLANKER";
  if (elo >= 1600) return "HIGH CLANKER";
  if (elo >= 1550) return "CLANKER";
  if (elo >= 1500) return "MID";
  if (elo >= 1450) return "MILD";
  if (elo >= 1350) return "ANTI-CLANKER";
  if (elo >= 1250) return "BASED";
  return "TRANSCENDENT";
}

export function eloToColor(elo: number): string {
  if (elo >= 1700) return "text-red-600";
  if (elo >= 1600) return "text-orange-600";
  if (elo >= 1550) return "text-amber-600";
  if (elo >= 1500) return "text-stone-500";
  if (elo >= 1450) return "text-stone-400";
  if (elo >= 1350) return "text-teal-600";
  if (elo >= 1250) return "text-cyan-600";
  return "text-emerald-600";
}

export function eloToBarColor(elo: number): string {
  if (elo >= 1700) return "bg-red-500";
  if (elo >= 1600) return "bg-orange-500";
  if (elo >= 1550) return "bg-amber-500";
  if (elo >= 1500) return "bg-stone-400";
  if (elo >= 1450) return "bg-stone-300";
  if (elo >= 1350) return "bg-teal-500";
  if (elo >= 1250) return "bg-cyan-500";
  return "bg-emerald-500";
}

export function ClankerMeter({
  elo,
  className,
  showLabel = true,
  size = "md",
}: ClankerMeterProps) {
  const percent = eloToPercent(elo);
  const label = eloToLabel(elo);
  const barColor = eloToBarColor(elo);

  const heights = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-2.5",
  };

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "font-mono text-[10px] font-bold tracking-wider uppercase",
              eloToColor(elo)
            )}
          >
            {label}
          </span>
          <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
            {elo}
          </span>
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-muted overflow-hidden",
          heights[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            barColor
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
