"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useCallback } from "react";
import { useSessionId } from "@/hooks/use-session";
import { Doc } from "../../convex/_generated/dataModel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ClankerMeter } from "./clanker-meter";
import { cn } from "@/lib/utils";
import { TextMorph } from "torph/react";
import { toast } from "sonner";

export function VotingArena({ category }: { category?: string }) {
  const pair = useQuery(api.entries.getRandomPair, { category });
  const vote = useMutation(api.mutations.vote);
  const sessionId = useSessionId();
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [voting, setVoting] = useState(false);
  const [totalVoted, setTotalVoted] = useState(0);
  const [chosenSide, setChosenSide] = useState<"left" | "right" | null>(null);

  const handleVote = useCallback(
    async (moreClanker: Doc<"entries">, lessClanker: Doc<"entries">, side: "left" | "right") => {
      if (!sessionId || voting) return;
      setVoting(true);
      setChosenSide(side);
      try {
        const result = await vote({
          moreClanker: moreClanker._id,
          lessClanker: lessClanker._id,
          sessionId,
        });
        setLastResult(
          `${moreClanker.name} ↑${result.newWinnerElo} · ${lessClanker.name} ↓${result.newLoserElo}`
        );
        setTotalVoted((v) => v + 1);
        toast(`${moreClanker.name} is more clanker`, {
          description: `ELO: ${result.newWinnerElo} (+${result.newWinnerElo - moreClanker.elo})`,
        });
      } catch {
        toast.error("Vote failed");
      } finally {
        setTimeout(() => {
          setVoting(false);
          setChosenSide(null);
        }, 300);
      }
    },
    [sessionId, vote, voting]
  );

  if (pair === undefined) {
    return (
      <div className="space-y-8">
        <VoteHeader totalVoted={totalVoted} />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] gap-4 items-stretch">
          <VoteCardSkeleton />
          <div />
          <VoteCardSkeleton />
        </div>
      </div>
    );
  }

  if (pair === null) {
    return (
      <div className="text-center py-16 space-y-2">
        <p className="text-lg font-semibold">Insufficient data</p>
        <p className="text-sm text-muted-foreground">
          Need at least 2 entries to start voting. Submit something first.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <VoteHeader totalVoted={totalVoted} />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] gap-3 md:gap-4 items-stretch">
        <VoteCard
          entry={pair.left}
          onVote={() => handleVote(pair.left, pair.right, "left")}
          disabled={voting}
          chosen={chosenSide === "left"}
          rejected={chosenSide === "right"}
        />
        <div className="flex items-center justify-center py-2 md:py-0">
          <span className="text-sm font-black text-muted-foreground/40 animate-float">
            vs
          </span>
        </div>
        <VoteCard
          entry={pair.right}
          onVote={() => handleVote(pair.right, pair.left, "right")}
          disabled={voting}
          chosen={chosenSide === "right"}
          rejected={chosenSide === "left"}
        />
      </div>

      {lastResult && (
        <div className="text-center animate-slide-up">
          <p className="text-[11px] text-muted-foreground font-mono">
            <TextMorph>{lastResult}</TextMorph>
          </p>
        </div>
      )}

      {totalVoted > 0 && totalVoted % 5 === 0 && (
        <div className="text-center animate-slide-up">
          <p className="text-xs text-muted-foreground italic">
            {totalVoted >= 20
              ? "You are now a certified clanker tribunal judge."
              : totalVoted >= 10
                ? "The index appreciates your dedication."
                : "Keep going. The rankings need you."}
          </p>
        </div>
      )}
    </div>
  );
}

function VoteHeader({ totalVoted }: { totalVoted: number }) {
  return (
    <div className="text-center space-y-1">
      <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        The Clanker Tribunal
      </p>
      <h2 className="text-xl md:text-2xl font-bold tracking-tight">
        Which has more clanker energy?
      </h2>
      {totalVoted > 0 && (
        <p className="text-[10px] text-muted-foreground font-mono tabular-nums">
          {totalVoted} judgment{totalVoted !== 1 ? "s" : ""} this session
        </p>
      )}
    </div>
  );
}

function VoteCard({
  entry,
  onVote,
  disabled,
  chosen,
  rejected,
}: {
  entry: Doc<"entries">;
  onVote: () => void;
  disabled: boolean;
  chosen: boolean;
  rejected: boolean;
}) {
  return (
    <Card
      className={cn(
        "relative cursor-pointer transition-all duration-300 click-bounce overflow-hidden",
        "hover:shadow-lg hover:-translate-y-1 hover:border-primary/30",
        chosen && "scale-[1.02] border-primary shadow-lg ring-2 ring-primary/20",
        rejected && "scale-[0.97] opacity-50",
        disabled && !chosen && !rejected && "pointer-events-none"
      )}
      onClick={onVote}
    >
      <CardContent className="p-5 md:p-6 flex flex-col items-center text-center min-h-[220px] justify-between gap-3">
        <div className="flex-1 flex flex-col items-center justify-center gap-2">
          <h3 className="text-lg md:text-xl font-bold tracking-tight leading-tight">
            {entry.name}
          </h3>
          {entry.description && (
            <p className="text-xs text-muted-foreground max-w-[200px] leading-relaxed">
              {entry.description}
            </p>
          )}
          <span className="text-[10px] font-medium text-muted-foreground/70 uppercase tracking-wider mt-1">
            {entry.category}
          </span>
        </div>

        <div className="w-full space-y-2.5">
          <ClankerMeter elo={entry.elo} size="sm" />
          <Button
            variant="outline"
            size="sm"
            className="w-full text-xs font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation();
              onVote();
            }}
          >
            More Clanker ↑
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function VoteCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-6 flex flex-col items-center gap-4 min-h-[220px] justify-center">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-4 w-20" />
        <div className="w-full space-y-2 mt-4">
          <Skeleton className="h-2 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      </CardContent>
    </Card>
  );
}
