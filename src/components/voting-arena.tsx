"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useCallback } from "react";
import { useSessionId } from "@/hooks/use-session";
import { Doc } from "../../convex/_generated/dataModel";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { eloToLabel, eloToColor } from "./entry-card";
import { TextMorph } from "torph/react";
import { toast } from "sonner";

export function VotingArena({ category }: { category?: string }) {
  const pair = useQuery(api.entries.getRandomPair, { category });
  const vote = useMutation(api.mutations.vote);
  const sessionId = useSessionId();
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [voting, setVoting] = useState(false);

  const handleVote = useCallback(
    async (moreClanker: Doc<"entries">, lessClanker: Doc<"entries">) => {
      if (!sessionId || voting) return;
      setVoting(true);
      try {
        const result = await vote({
          moreClanker: moreClanker._id,
          lessClanker: lessClanker._id,
          sessionId,
        });
        setLastResult(
          `${moreClanker.name} → ${result.newWinnerElo} | ${lessClanker.name} → ${result.newLoserElo}`
        );
        toast.success(`Voted: ${moreClanker.name} is more clanker`);
      } catch {
        toast.error("Failed to vote");
      } finally {
        setVoting(false);
      }
    },
    [sessionId, vote, voting]
  );

  if (pair === undefined) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <VoteCardSkeleton />
        <VoteCardSkeleton />
      </div>
    );
  }

  if (pair === null) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>Not enough entries to vote on yet.</p>
        <p className="text-sm mt-1">Submit some entries to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-semibold">Which is more clanker?</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Click the one with more clanker energy
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
        <VoteCard
          entry={pair.left}
          onVote={() => handleVote(pair.left, pair.right)}
          disabled={voting}
        />
        <div className="hidden md:flex items-center justify-center px-2">
          <span className="text-2xl font-bold text-muted-foreground/50">vs</span>
        </div>
        <div className="flex md:hidden items-center justify-center py-2">
          <span className="text-lg font-bold text-muted-foreground/50">vs</span>
        </div>
        <VoteCard
          entry={pair.right}
          onVote={() => handleVote(pair.right, pair.left)}
          disabled={voting}
        />
      </div>

      {lastResult && (
        <div className="text-center">
          <span className="text-xs text-muted-foreground font-mono">
            <TextMorph>{lastResult}</TextMorph>
          </span>
        </div>
      )}
    </div>
  );
}

function VoteCard({
  entry,
  onVote,
  disabled,
}: {
  entry: Doc<"entries">;
  onVote: () => void;
  disabled: boolean;
}) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 active:translate-y-0",
        disabled && "opacity-60 pointer-events-none"
      )}
      onClick={onVote}
    >
      <CardContent className="p-6 flex flex-col items-center text-center min-h-[200px] justify-center gap-3">
        <h3 className="text-2xl font-bold">{entry.name}</h3>
        {entry.description && (
          <p className="text-sm text-muted-foreground max-w-[240px]">
            {entry.description}
          </p>
        )}
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="secondary">{entry.category}</Badge>
          <span className={cn("text-sm font-mono font-semibold", eloToColor(entry.elo))}>
            {entry.elo} · {eloToLabel(entry.elo)}
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-3"
          disabled={disabled}
          onClick={(e) => {
            e.stopPropagation();
            onVote();
          }}
        >
          More Clanker ↑
        </Button>
      </CardContent>
    </Card>
  );
}

function VoteCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-6 flex flex-col items-center gap-3 min-h-[200px] justify-center">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-5 w-20" />
      </CardContent>
    </Card>
  );
}
