"use client";

import Link from "next/link";
import { TextMorph } from "torph/react";
import { useState, useEffect } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const taglines = [
  "formalizing soullessness since 2025",
  "every ranking is a potential argument",
  "AI didn't invent soullessness",
  "it just automated it",
  "a community service",
  "the tribunal is in session",
  "does this have the clanker energy?",
  "settle the discourse",
];

export function SiteHeader() {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((i) => (i + 1) % taglines.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="group flex items-baseline gap-1.5">
          <span className="text-base font-black tracking-tight text-primary group-hover:rotate-[-1deg] transition-transform inline-block">
            CLANKER RANKER
          </span>
          <span className="text-[10px] text-muted-foreground h-3 overflow-hidden hidden sm:block">
            <TextMorph>{taglines[taglineIndex]}</TextMorph>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/vote"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-xs font-semibold"
            )}
          >
            Vote
          </Link>
          <Link
            href="/leaderboard"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-xs font-semibold"
            )}
          >
            Index
          </Link>
          <Link
            href="/submit"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "text-xs font-semibold"
            )}
          >
            Submit
          </Link>
        </nav>
      </div>
    </header>
  );
}
