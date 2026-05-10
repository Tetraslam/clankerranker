"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SiteHeader } from "@/components/site-header";
import { VotingArena } from "@/components/voting-arena";
import { EntryCard } from "@/components/entry-card";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TextMorph } from "torph/react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function HomePage() {
  const stats = useQuery(api.entries.getStats, {});
  const topEntries = useQuery(api.entries.getLeaderboard, { limit: 5 });
  const seed = useMutation(api.seed.seed);
  const [seeded, setSeeded] = useState(false);

  // Auto-seed on first visit if empty
  useEffect(() => {
    if (stats && stats.totalEntries === 0 && !seeded) {
      seed({}).then(() => setSeeded(true));
    }
  }, [stats, seed, seeded]);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            <span className="text-primary">CLANKER</span> RANKER
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            The definitive community-rated index for everything on the clanker
            scale. The question is never &ldquo;was this made by AI&rdquo; — it&apos;s{" "}
            <em>&ldquo;does this have the clanker energy.&rdquo;</em>
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Link
              href="/vote"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Start Voting
            </Link>
            <Link
              href="/leaderboard"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              View Rankings
            </Link>
          </div>

          {/* Stats */}
          {stats && (
            <div className="flex items-center justify-center gap-8 mt-12">
              <Stat label="entries" value={stats.totalEntries} />
              <Stat label="votes cast" value={stats.totalVotes} />
              <Stat label="categories" value={stats.totalCategories} />
            </div>
          )}
        </section>

        {/* Quick Vote */}
        <section className="container mx-auto px-4 py-8">
          <VotingArena />
        </section>

        {/* Top Clankers */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Top Clankers</h2>
            <Link
              href="/leaderboard"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View all →
            </Link>
          </div>
          {topEntries === undefined ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {topEntries.map((entry, i) => (
                <EntryCard key={entry._id} entry={entry} rank={i + 1} />
              ))}
            </div>
          )}
        </section>

        {/* How it works */}
        <section className="container mx-auto px-4 py-16 border-t border-border/50">
          <h2 className="text-xl font-semibold text-center mb-8">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <HowItWorksCard
              step="1"
              title="Submit"
              description="Add anything to the index. Cities. Fonts. Philosophies. If it exists, it has a clanker rating."
            />
            <HowItWorksCard
              step="2"
              title="Vote"
              description="You see two things. You pick which one has more clanker energy. ELO scores update in real-time."
            />
            <HowItWorksCard
              step="3"
              title="Argue"
              description="Every ranking is a potential tweet. Write one-line arguments for or against an entry's clanker status."
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>clankerranker.com — formalizing what you already know</p>
        </div>
      </footer>
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-2xl font-mono font-bold tabular-nums text-primary">
        <TextMorph>{String(value)}</TextMorph>
      </span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

function HowItWorksCard({
  step,
  title,
  description,
}: {
  step: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center space-y-2">
      <div className="inline-flex items-center justify-center size-8 rounded-full bg-primary/10 text-primary text-sm font-bold">
        {step}
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
