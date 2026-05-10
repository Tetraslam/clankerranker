"use client";

import { Doc } from "../../convex/_generated/dataModel";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface EntryCardProps {
  entry: Doc<"entries">;
  rank?: number;
  onClick?: () => void;
  className?: string;
  showArguments?: boolean;
}

export function eloToLabel(elo: number): string {
  if (elo >= 1800) return "MEGA-CLANKER";
  if (elo >= 1650) return "HIGH CLANKER";
  if (elo >= 1550) return "CLANKER";
  if (elo >= 1450) return "MID";
  if (elo >= 1350) return "LOW CLANKER";
  if (elo >= 1200) return "ANTI-CLANKER";
  return "BASED";
}

export function eloToColor(elo: number): string {
  if (elo >= 1800) return "text-orange-400";
  if (elo >= 1650) return "text-orange-300";
  if (elo >= 1550) return "text-amber-300";
  if (elo >= 1450) return "text-muted-foreground";
  if (elo >= 1350) return "text-teal-400";
  if (elo >= 1200) return "text-cyan-400";
  return "text-emerald-400";
}

export function EntryCard({
  entry,
  rank,
  onClick,
  className,
  showArguments = false,
}: EntryCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.push(`/entry?id=${entry._id}`);
    }
  };

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
        className
      )}
      onClick={handleClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              {rank !== undefined && (
                <span className="text-sm font-mono text-muted-foreground">
                  #{rank}
                </span>
              )}
              <h3 className="font-semibold truncate">{entry.name}</h3>
            </div>
            {entry.description && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {entry.description}
              </p>
            )}
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary" className="text-xs">
                {entry.category}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {entry.totalVotes} votes
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-lg font-mono font-bold tabular-nums">
              {entry.elo}
            </span>
            <span className={cn("text-xs font-semibold", eloToColor(entry.elo))}>
              {eloToLabel(entry.elo)}
            </span>
          </div>
        </div>
        {showArguments && entry.arguments.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border/50 space-y-1.5">
            {entry.arguments.slice(-3).map((arg, i) => (
              <p
                key={i}
                className={cn(
                  "text-xs italic",
                  arg.isClanker ? "text-orange-300/80" : "text-cyan-300/80"
                )}
              >
                &ldquo;{arg.text}&rdquo;
              </p>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
