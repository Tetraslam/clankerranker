"use client";

import { Suspense } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import { useSearchParams } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { ArgumentSection } from "@/components/argument-section";
import { ClankerMeter } from "@/components/clanker-meter";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function EntryPage() {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main className="flex-1 container mx-auto px-4 py-12 max-w-2xl">
            <Skeleton className="h-64 w-full" />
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
      <main className="flex-1 container mx-auto px-4 py-16 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          NO ENTRY SPECIFIED
        </p>
      </main>
    );
  }

  if (entry === undefined) {
    return (
      <main className="flex-1 container mx-auto px-4 py-12 max-w-2xl">
        <Skeleton className="h-64 w-full" />
      </main>
    );
  }

  if (entry === null) {
    return (
      <main className="flex-1 container mx-auto px-4 py-16 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          ENTRY NOT FOUND IN THE INDEX
        </p>
        <p className="text-xs text-muted-foreground/50 mt-1">
          It may have been removed, or it never existed.
        </p>
      </main>
    );
  }

  return (
    <main className="flex-1 container mx-auto px-4 py-12 max-w-2xl">
      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-muted-foreground/50">
                  {entry.category}
                </p>
                <h1 className="text-3xl font-bold tracking-tight">
                  {entry.name}
                </h1>
                {entry.description && (
                  <p className="text-sm text-muted-foreground italic">
                    &ldquo;{entry.description}&rdquo;
                  </p>
                )}
              </div>
              <div className="text-right space-y-0.5">
                <span className="text-3xl font-mono font-bold tabular-nums">
                  {entry.elo}
                </span>
                <p className="font-mono text-[10px] text-muted-foreground/60 tabular-nums">
                  {entry.totalVotes} vote{entry.totalVotes !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <ClankerMeter elo={entry.elo} size="lg" />
          </div>

          {/* Arguments */}
          <div className="border-t border-border/30 pt-5">
            <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-4">
              The Discourse
            </h3>
            <ArgumentSection entry={entry} />
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
