"use client";

import { Suspense } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import { useSearchParams } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { ArgumentSection } from "@/components/argument-section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { eloToLabel, eloToColor } from "@/components/entry-card";
import { cn } from "@/lib/utils";

export default function EntryPage() {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main className="flex-1 container mx-auto px-4 py-12">
            <Skeleton className="h-48 w-full max-w-2xl mx-auto" />
          </main>
        }
      >
        <EntryContent />
      </Suspense>
    </>
  );
}

function EntryContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") as Id<"entries"> | null;
  const entry = useQuery(api.entries.getEntry, id ? { id } : "skip");

  if (!id) {
    return (
      <main className="flex-1 container mx-auto px-4 py-12 text-center">
        <p className="text-muted-foreground">No entry specified.</p>
      </main>
    );
  }

  if (entry === undefined) {
    return (
      <main className="flex-1 container mx-auto px-4 py-12">
        <Skeleton className="h-48 w-full max-w-2xl mx-auto" />
      </main>
    );
  }

  if (entry === null) {
    return (
      <main className="flex-1 container mx-auto px-4 py-12 text-center">
        <p className="text-muted-foreground">Entry not found.</p>
      </main>
    );
  }

  return (
    <main className="flex-1 container mx-auto px-4 py-12 max-w-2xl">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold">{entry.name}</h1>
              {entry.description && (
                <p className="text-muted-foreground mt-1">
                  {entry.description}
                </p>
              )}
              <Badge variant="secondary" className="mt-2">
                {entry.category}
              </Badge>
            </div>
            <div className="text-right">
              <span className="text-3xl font-mono font-bold tabular-nums">
                {entry.elo}
              </span>
              <p
                className={cn(
                  "text-sm font-semibold",
                  eloToColor(entry.elo)
                )}
              >
                {eloToLabel(entry.elo)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {entry.totalVotes} votes
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border-t border-border/50 pt-4">
            <h3 className="font-semibold mb-3">Arguments</h3>
            <ArgumentSection entry={entry} />
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
