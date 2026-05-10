import { SiteHeader } from "@/components/site-header";
import { Leaderboard } from "@/components/leaderboard";
import { SearchEntries } from "@/components/search-entries";

export default function LeaderboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-1 mb-8">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground/60">
            The Complete Record
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Clanker Index
          </h1>
          <p className="text-sm text-muted-foreground">
            Sorted by ELO rating. Higher = more clanker. Every vote shifts the hierarchy in real-time.
          </p>
        </div>
        <div className="mb-6">
          <SearchEntries />
        </div>
        <Leaderboard />
      </main>
    </>
  );
}
