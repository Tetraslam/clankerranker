"use client";

import { Doc } from "../../convex/_generated/dataModel";
import { Card, CardContent } from "@/components/ui/card";
import { ClankerMeter, eloToLabel, eloToColor } from "./clanker-meter";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface EntryCardProps {
  entry: Doc<"entries">;
  rank?: number;
  onClick?: () => void;
  className?: string;
  showArguments?: boolean;
  compact?: boolean;
}

export function EntryCard({
  entry,
  rank,
  onClick,
  className,
  showArguments = false,
  compact = false,
}: EntryCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.push(`/entry?id=${entry._id}`);
    }
  };

  if (compact) {
    return (
      <div
        className={cn(
          "group flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors",
          className
        )}
        onClick={handleClick}
      >
        {rank !== undefined && (
          <span className="font-mono text-xs text-muted-foreground w-5 text-right tabular-nums">
            {rank}.
          </span>
        )}
        <span className="font-medium text-sm truncate flex-1 group-hover:text-primary transition-colors">
          {entry.name}
        </span>
        <span className="text-[10px] text-muted-foreground uppercase">
          {entry.category}
        </span>
        <span
          className={cn(
            "font-mono text-xs font-bold tabular-nums",
            eloToColor(entry.elo)
          )}
        >
          {entry.elo}
        </span>
      </div>
    );
  }

  return (
    <Card
      className={cn(
        "group cursor-pointer transition-all duration-200 click-bounce",
        "hover:shadow-md hover:border-primary/20",
        className
      )}
      onClick={handleClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {rank !== undefined && (
            <span className="font-mono text-base font-bold text-muted-foreground/50 tabular-nums leading-none pt-0.5 w-6 text-right">
              {rank}
            </span>
          )}
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors truncate">
                  {entry.name}
                </h3>
                {entry.description && (
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {entry.description}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0 text-[10px] text-muted-foreground">
                <span className="uppercase">{entry.category}</span>
                <span>·</span>
                <span className="tabular-nums">{entry.totalVotes}v</span>
              </div>
            </div>
            <ClankerMeter elo={entry.elo} size="sm" />
          </div>
        </div>
        {showArguments && entry.arguments.length > 0 && (
          <div className="mt-2.5 pt-2.5 border-t border-border/50 ml-9 space-y-1">
            {entry.arguments.slice(-2).map((arg, i) => (
              <p
                key={i}
                className={cn(
                  "text-[11px]",
                  arg.isClanker
                    ? "text-orange-700/70"
                    : "text-teal-700/70"
                )}
              >
                <span className="font-mono text-[9px] opacity-60 mr-1">
                  {arg.isClanker ? "[+]" : "[−]"}
                </span>
                {arg.text}
              </p>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export { eloToLabel, eloToColor } from "./clanker-meter";
