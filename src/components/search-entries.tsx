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
    <div className="space-y-4">
      <Input
        placeholder="Search the index..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="max-w-sm"
      />
      {results && results.length > 0 && (
        <div className="space-y-2">
          {results.map((entry) => (
            <EntryCard key={entry._id} entry={entry} />
          ))}
        </div>
      )}
      {results && results.length === 0 && query.trim() && (
        <p className="text-sm text-muted-foreground">
          No results for &ldquo;{query}&rdquo;
        </p>
      )}
    </div>
  );
}
