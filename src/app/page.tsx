"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SiteHeader } from "@/components/site-header";
import { VotingArena } from "@/components/voting-arena";
import { EntryCard } from "@/components/entry-card";
import { ClankerMeter } from "@/components/clanker-meter";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TextMorph } from "torph/react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function HomePage() {
  const stats = useQuery(api.entries.getStats, {});
  const topEntries = useQuery(api.entries.getLeaderboard, { limit: 8 });
  const seed = useMutation(api.seed.seed);
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    if (stats && stats.totalEntries === 0 && !seeded) {
      seed({}).then(() => setSeeded(true));
    }
  }, [stats, seed, seeded]);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Marquee strip */}
        <div className="border-b border-border bg-muted/30 overflow-hidden py-1.5">
          <div className="animate-marquee whitespace-nowrap flex gap-8">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="text-[10px] text-muted-foreground/60 uppercase tracking-widest inline-flex gap-8">
                <span>LIVE RANKINGS</span>
                <span>·</span>
                <span>COMMUNITY DRIVEN</span>
                <span>·</span>
                <span>ELO RATED</span>
                <span>·</span>
                <span>NO AI DETECTION — JUST VIBES</span>
                <span>·</span>
                <span>THE TRIBUNAL IS IN SESSION</span>
                <span>·</span>
                <span>SETTLE THE DISCOURSE</span>
                <span>·</span>
                <span>LIVE RANKINGS</span>
                <span>·</span>
                <span>COMMUNITY DRIVEN</span>
                <span>·</span>
                <span>ELO RATED</span>
                <span>·</span>
                <span>NO AI DETECTION — JUST VIBES</span>
                <span>·</span>
                <span>THE TRIBUNAL IS IN SESSION</span>
                <span>·</span>
                <span>SETTLE THE DISCOURSE</span>
              </span>
            ))}
          </div>
        </div>

        {/* Hero */}
        <section className="container mx-auto px-4 pt-16 pb-12 text-center">
          <div className="space-y-5 animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
              <span className="text-gradient-clanker">CLANKER</span>
              <br />
              <span>RANKER</span>
            </h1>

            <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
              The definitive community-rated index for everything on the clanker
              scale. The question is never &ldquo;was this made by AI&rdquo; —
              it&apos;s{" "}
              <em className="text-foreground font-medium not-italic">
                &ldquo;does this have the clanker energy.&rdquo;
              </em>
            </p>

            <div className="flex items-center justify-center gap-3 pt-1">
              <Link
                href="/vote"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "text-sm font-semibold px-6"
                )}
              >
                Start Voting
              </Link>
              <Link
                href="/leaderboard"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "text-sm font-semibold px-6"
                )}
              >
                View Index
              </Link>
            </div>

            {/* Stats */}
            {stats && (
              <div className="flex items-center justify-center gap-6 pt-4">
                <StatBlock label="indexed" value={stats.totalEntries} />
                <span className="text-border">|</span>
                <StatBlock label="judgments" value={stats.totalVotes} />
                <span className="text-border">|</span>
                <StatBlock label="categories" value={stats.totalCategories} />
              </div>
            )}
          </div>
        </section>

        {/* Voting */}
        <section className="container mx-auto px-4 py-10 max-w-4xl">
          <VotingArena />
        </section>

        {/* Leaderboard Preview */}
        <section className="container mx-auto px-4 py-10 max-w-3xl">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Current Rankings
              </p>
              <h2 className="text-lg font-bold tracking-tight">
                The Clanker Index
              </h2>
            </div>
            <Link
              href="/leaderboard"
              className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Full index →
            </Link>
          </div>

          {topEntries === undefined ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-1.5">
              {topEntries.map((entry, i) => (
                <div key={entry._id} className="animate-slide-up opacity-0" style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'forwards' }}>
                  <EntryCard
                    entry={entry}
                    rank={i + 1}
                    showArguments={i < 3}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Scale explanation */}
        <section className="container mx-auto px-4 py-12 max-w-md">
          <div className="border border-border rounded-lg p-5 space-y-4 bg-card">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground text-center">
              The Scale
            </h3>
            <div className="space-y-3">
              <ScaleRow name="LinkedIn" elo={1850} note="the mothership" />
              <ScaleRow name="Ted Talks" elo={1700} note="ideas worth spreading to your network" />
              <ScaleRow name="Oat Milk" elo={1580} note="the milk of the professional class" />
              <ScaleRow name="A Random City Park" elo={1450} note="just existing" />
              <ScaleRow name="Neovim" elo={1200} note="anti-clanker by nature" />
            </div>
            <p className="text-[10px] text-muted-foreground text-center pt-2">
              All entries start at 1500. The people decide.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="container mx-auto px-4 py-12 max-w-3xl">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground text-center mb-8">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Step n={1} title="Submit" body="Add anything. If it exists, it has a clanker quotient. Cities. Fonts. The concept of synergy." />
            <Step n={2} title="Judge" body="Two entries. Pick the clankier one. ELO updates in real-time. Same algorithm as chess." />
            <Step n={3} title="Argue" body="Write one-line arguments. Make your case. Start discourse. This is what the internet is for." />
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6 mt-8">
        <div className="container mx-auto px-4 text-center space-y-1">
          <p className="text-xs text-muted-foreground">
            clankerranker.com — formalizing what you already know
          </p>
          <p className="text-[10px] text-muted-foreground/50">
            Not affiliated with any LinkedIn thought leader
          </p>
        </div>
      </footer>
    </>
  );
}

function StatBlock({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-lg font-bold tabular-nums">
        <TextMorph>{String(value)}</TextMorph>
      </span>
      <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

function ScaleRow({ name, elo, note }: { name: string; elo: number; note: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-[10px] text-muted-foreground italic">{note}</span>
      </div>
      <ClankerMeter elo={elo} size="sm" />
    </div>
  );
}

function Step({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div className="space-y-2 text-center md:text-left">
      <div className="inline-flex items-center gap-2">
        <span className="inline-flex items-center justify-center size-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
          {n}
        </span>
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}
