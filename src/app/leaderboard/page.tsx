import { SiteHeader } from "@/components/site-header";
import { Leaderboard } from "@/components/leaderboard";
import { SearchEntries } from "@/components/search-entries";

export default function LeaderboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          The Clanker Rankings
        </h1>
        <p className="text-muted-foreground mb-8">
          Sorted by ELO. Higher score = more clanker. Every vote shifts the
          hierarchy.
        </p>
        <div className="mb-8">
          <SearchEntries />
        </div>
        <Leaderboard />
      </main>
    </>
  );
}
