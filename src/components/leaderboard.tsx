"use client";

import { useQuery, usePaginatedQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { EntryCard } from "./entry-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function Leaderboard() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    undefined
  );
  const { results, status, loadMore } = usePaginatedQuery(
    api.entries.getLeaderboard,
    { category: selectedCategory },
    { initialNumItems: 50 }
  );
  const categories = useQuery(api.entries.getCategories, {});
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Infinite scroll via IntersectionObserver
  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && status === "CanLoadMore") {
          loadMore(50);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [status, loadMore]);

  return (
    <div className="space-y-6">
      {/* Category filter */}
      <div className="flex flex-wrap gap-1.5">
        <FilterPill
          active={selectedCategory === undefined}
          onClick={() => setSelectedCategory(undefined)}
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

      {/* Entries */}
      {results.length === 0 && status === "Exhausted" ? (
        <div className="text-center py-12">
          <p className="text-sm text-muted-foreground">
            No entries found in this category.
          </p>
        </div>
      ) : (
        <div className="space-y-1.5">
          {results.map((entry, i) => (
            <div
              key={entry._id}
              className="animate-slide-up opacity-0"
              style={{ animationDelay: `${Math.min(i * 0.03, 0.3)}s`, animationFillMode: "forwards" }}
            >
              <EntryCard
                entry={entry}
                rank={i + 1}
                showArguments={i < 5}
              />
            </div>
          ))}
        </div>
      )}

      {/* Infinite scroll sentinel */}
      <div ref={sentinelRef} className="h-4" />

      {status === "LoadingMore" && (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      )}

      {status === "CanLoadMore" && (
        <div className="text-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => loadMore(50)}
            className="text-xs"
          >
            Load more
          </Button>
        </div>
      )}

      {status === "Exhausted" && results.length > 0 && (
        <p className="text-center text-[10px] text-muted-foreground py-4">
          End of the index. {results.length} entries total.
        </p>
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
        "inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-semibold tracking-wider transition-all",
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground border border-border hover:text-foreground hover:border-foreground/20"
      )}
    >
      {children}
      {count !== undefined && (
        <span className={cn("tabular-nums", active ? "opacity-70" : "opacity-50")}>{count}</span>
      )}
    </button>
  );
}
