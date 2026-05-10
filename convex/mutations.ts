import { mutation } from "./_generated/server";
import { v } from "convex/values";

const K_FACTOR = 32; // ELO K-factor

function calculateElo(
  winnerElo: number,
  loserElo: number
): { newWinnerElo: number; newLoserElo: number } {
  const expectedWinner = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400));
  const expectedLoser = 1 / (1 + Math.pow(10, (winnerElo - loserElo) / 400));

  const newWinnerElo = Math.round(winnerElo + K_FACTOR * (1 - expectedWinner));
  const newLoserElo = Math.round(loserElo + K_FACTOR * (0 - expectedLoser));

  return { newWinnerElo, newLoserElo };
}

// Vote: "this one is MORE clanker"
export const vote = mutation({
  args: {
    moreClanker: v.id("entries"), // the one voted as more clanker
    lessClanker: v.id("entries"), // the one voted as less clanker
    sessionId: v.string(),
  },
  handler: async (ctx, args) => {
    const winner = await ctx.db.get(args.moreClanker);
    const loser = await ctx.db.get(args.lessClanker);
    if (!winner || !loser) throw new Error("Entry not found");

    const { newWinnerElo, newLoserElo } = calculateElo(winner.elo, loser.elo);

    // Update ELOs
    await ctx.db.patch(args.moreClanker, {
      elo: newWinnerElo,
      totalVotes: winner.totalVotes + 1,
    });
    await ctx.db.patch(args.lessClanker, {
      elo: newLoserElo,
      totalVotes: loser.totalVotes + 1,
    });

    // Record the vote
    await ctx.db.insert("votes", {
      winnerId: args.moreClanker,
      loserId: args.lessClanker,
      sessionId: args.sessionId,
    });

    return { newWinnerElo, newLoserElo };
  },
});

// Submit a new entry
export const submitEntry = mutation({
  args: {
    name: v.string(),
    category: v.string(),
    description: v.optional(v.string()),
    sessionId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if entry already exists
    const existing = await ctx.db
      .query("entries")
      .withIndex("by_name", (q) => q.eq("name", args.name))
      .first();
    if (existing) throw new Error("Entry already exists");

    // Ensure category exists
    const categorySlug = args.category.toLowerCase().replace(/\s+/g, "-");
    const existingCategory = await ctx.db
      .query("categories")
      .withIndex("by_slug", (q) => q.eq("slug", categorySlug))
      .first();

    if (existingCategory) {
      await ctx.db.patch(existingCategory._id, {
        entryCount: existingCategory.entryCount + 1,
      });
    } else {
      await ctx.db.insert("categories", {
        name: args.category,
        slug: categorySlug,
        entryCount: 1,
      });
    }

    // Create entry with starting ELO of 1500
    const entryId = await ctx.db.insert("entries", {
      name: args.name,
      category: args.category,
      description: args.description,
      elo: 1500,
      totalVotes: 0,
      submittedBy: args.sessionId,
      arguments: [],
    });

    return entryId;
  },
});

// Add an argument to an entry
export const addArgument = mutation({
  args: {
    entryId: v.id("entries"),
    text: v.string(),
    isClanker: v.boolean(),
    sessionId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const entry = await ctx.db.get(args.entryId);
    if (!entry) throw new Error("Entry not found");

    const newArguments = [
      ...entry.arguments,
      {
        text: args.text,
        isClanker: args.isClanker,
        sessionId: args.sessionId,
      },
    ];

    await ctx.db.patch(args.entryId, { arguments: newArguments });
  },
});
