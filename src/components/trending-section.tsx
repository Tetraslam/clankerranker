"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { EntryCard } from "./entry-card";
import { Skeleton } from "@/components/ui/skeleton";
import { TextMorph } from "torph/react";

export function TrendingSection() {
  const trending = useQuery(api.entries.getTrending, { limit: 10 });
  const stats = useQuery(api.entries.getStats, {});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Trending</h2>
          <p className="text-sm text-muted-foreground">
            Most active entries by vote count
          </p>
        </div>
        {stats && (
          <div className="text-right">
            <span className="text-2xl font-mono font-bold text-primary tabular-nums">
              <TextMorph>{String(stats.totalVotes)}</TextMorph>
            </span>
            <p className="text-xs text-muted-foreground">total votes</p>
          </div>
        )}
      </div>

      {trending === undefined ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {trending.map((entry, i) => (
            <EntryCard key={entry._id} entry={entry} rank={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
