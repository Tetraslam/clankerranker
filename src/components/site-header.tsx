"use client";

import Link from "next/link";
import { TextMorph } from "torph/react";
import { useState, useEffect } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const taglines = [
  "the definitive clanker index",
  "formalizing what you already know",
  "every ranking is a potential argument",
  "does this have the clanker energy?",
  "AI didn't invent soullessness",
  "it just automated it",
];

export function SiteHeader() {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((i) => (i + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex flex-col">
            <h1 className="text-lg font-bold tracking-tight text-primary">
              CLANKER RANKER
            </h1>
            <span className="text-xs text-muted-foreground h-4 overflow-hidden">
              <TextMorph>{taglines[taglineIndex]}</TextMorph>
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/vote"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Vote
          </Link>
          <Link
            href="/leaderboard"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Rankings
          </Link>
          <Link
            href="/submit"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Submit
          </Link>
        </nav>
      </div>
    </header>
  );
}
