import { SiteHeader } from "@/components/site-header";
import { VotingArena } from "@/components/voting-arena";

export default function VotePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-16 max-w-4xl">
        <VotingArena />
      </main>
    </>
  );
}
