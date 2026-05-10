"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { EntryCard } from "./entry-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Leaderboard() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    undefined
  );
  const entries = useQuery(api.entries.getLeaderboard, {
    category: selectedCategory,
  });
  const categories = useQuery(api.entries.getCategories, {});

  return (
    <div className="space-y-6">
      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory(undefined)}
          className={cn(
            "inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            selectedCategory === undefined
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          All
        </button>
        {categories?.map((cat) => (
          <button
            key={cat._id}
            onClick={() => setSelectedCategory(cat.name)}
            className={cn(
              "inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              selectedCategory === cat.name
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {cat.name}
            <Badge variant="secondary" className="ml-1.5 text-xs px-1.5">
              {cat.entryCount}
            </Badge>
          </button>
        ))}
      </div>

      {/* Entries list */}
      {entries === undefined ? (
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">
          No entries yet.
        </p>
      ) : (
        <div className="space-y-3">
          {entries.map((entry, i) => (
            <EntryCard
              key={entry._id}
              entry={entry}
              rank={i + 1}
              showArguments
            />
          ))}
        </div>
      )}
    </div>
  );
}
