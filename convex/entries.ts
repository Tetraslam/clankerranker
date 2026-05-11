import { query } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";

// Get entries sorted by ELO (most clanker first) — paginated
export const getLeaderboard = query({
  args: {
    category: v.optional(v.string()),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    if (args.category) {
      return await ctx.db
        .query("entries")
        .withIndex("by_category", (q) => q.eq("category", args.category!))
        .order("desc")
        .paginate(args.paginationOpts);
    }
    return await ctx.db
      .query("entries")
      .withIndex("by_elo")
      .order("desc")
      .paginate(args.paginationOpts);
  },
});

// Get top N entries (non-paginated, for homepage preview)
export const getTopEntries = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 8;
    return await ctx.db
      .query("entries")
      .withIndex("by_elo")
      .order("desc")
      .take(limit);
  },
});

// Get a random pair for voting
export const getRandomPair = query({
  args: { category: v.optional(v.string()) },
  handler: async (ctx, args) => {
    let entries;
    if (args.category) {
      entries = await ctx.db
        .query("entries")
        .withIndex("by_category", (q) => q.eq("category", args.category!))
        .collect();
    } else {
      entries = await ctx.db.query("entries").collect();
    }
    if (entries.length < 2) return null;

    // Pick two random entries
    const idx1 = Math.floor(Math.random() * entries.length);
    let idx2 = Math.floor(Math.random() * (entries.length - 1));
    if (idx2 >= idx1) idx2++;

    return { left: entries[idx1], right: entries[idx2] };
  },
});

// Get a single entry by ID
export const getEntry = query({
  args: { id: v.id("entries") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Search entries by name
export const searchEntries = query({
  args: { query: v.string() },
  handler: async (ctx, args) => {
    if (!args.query.trim()) return [];
    const results = await ctx.db
      .query("entries")
      .withSearchIndex("search_name", (q) => q.search("name", args.query))
      .take(20);
    return results;
  },
});

// Get all categories
export const getCategories = query({
  args: {},
  handler: async (ctx) => {
    const categories = await ctx.db.query("categories").collect();
    categories.sort((a, b) => b.entryCount - a.entryCount);
    return categories;
  },
});

// Get trending entries (most votes recently)
export const getTrending = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 10;
    const entries = await ctx.db.query("entries").collect();
    // Sort by total votes (most active)
    entries.sort((a, b) => b.totalVotes - a.totalVotes);
    return entries.slice(0, limit);
  },
});

// Get stats
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const entries = await ctx.db.query("entries").collect();
    const votes = await ctx.db.query("votes").collect();
    const categories = await ctx.db.query("categories").collect();
    return {
      totalEntries: entries.length,
      totalVotes: votes.length,
      totalCategories: categories.length,
    };
  },
});
