"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="group">
          <span className="text-base font-black tracking-tight text-primary group-hover:rotate-[-1deg] transition-transform inline-block">
            CLANKER RANKER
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
            Leaderboard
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
