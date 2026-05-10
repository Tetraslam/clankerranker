"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { EntryCard } from "./entry-card";
import { Skeleton } from "@/components/ui/skeleton";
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
      {/* Category filter */}
      <div className="flex flex-wrap gap-1.5">
        <FilterPill
          active={selectedCategory === undefined}
          onClick={() => setSelectedCategory(undefined)}
          count={entries?.length}
        >
          ALL
        </FilterPill>
        {categories?.map((cat) => (
          <FilterPill
            key={cat._id}
            active={selectedCategory === cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            count={cat.entryCount}
          >
            {cat.name.toUpperCase()}
          </FilterPill>
        ))}
      </div>

      {/* Column headers */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-border/30">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/50 w-6">
          #
        </span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/50 flex-1">
          Entry
        </span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/50 w-16 text-right">
          Category
        </span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/50 w-20 text-right">
          Rating
        </span>
      </div>

      {/* Entries */}
      {entries === undefined ? (
        <div className="space-y-1">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-12">
          <p className="font-mono text-sm text-muted-foreground">
            NO ENTRIES FOUND
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            The index is empty in this category.
          </p>
        </div>
      ) : (
        <div className="space-y-1">
          {entries.map((entry, i) => (
            <EntryCard
              key={entry._id}
              entry={entry}
              rank={i + 1}
              showArguments={i < 5}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded font-mono text-[10px] tracking-wider transition-all",
        active
          ? "bg-primary/15 text-primary border border-primary/30"
          : "text-muted-foreground border border-transparent hover:text-foreground hover:border-border"
      )}
    >
      {children}
      {count !== undefined && (
        <span className="text-muted-foreground/50 tabular-nums">{count}</span>
      )}
    </button>
  );
}
