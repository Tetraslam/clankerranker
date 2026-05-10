"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { EntryCard } from "./entry-card";

export function SearchEntries() {
  const [query, setQuery] = useState("");
  const results = useQuery(
    api.entries.searchEntries,
    query.trim().length > 0 ? { query: query.trim() } : "skip"
  );

  return (
    <div className="space-y-3">
      <Input
        placeholder="Search the index..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="max-w-xs font-mono text-xs"
      />
      {results && results.length > 0 && (
        <div className="space-y-1 border border-border/30 rounded-lg p-2">
          {results.map((entry) => (
            <EntryCard key={entry._id} entry={entry} compact />
          ))}
        </div>
      )}
      {results && results.length === 0 && query.trim() && (
        <p className="font-mono text-[11px] text-muted-foreground/60">
          No matches for &ldquo;{query}&rdquo; in the index.
        </p>
      )}
    </div>
  );
}
