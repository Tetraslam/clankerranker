import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Every thing that can be rated on the clanker scale
  entries: defineTable({
    name: v.string(),
    category: v.string(),
    description: v.optional(v.string()),
    // ELO-style rating (starts at 1500)
    elo: v.number(),
    // Total votes this entry has been involved in
    totalVotes: v.number(),
    // Who submitted it (anonymous session id)
    submittedBy: v.optional(v.string()),
    // One-line arguments people have written
    arguments: v.array(
      v.object({
        text: v.string(),
        isClanker: v.boolean(), // true = arguing it's clanker, false = arguing anti-clanker
        sessionId: v.optional(v.string()),
      })
    ),
  })
    .index("by_category", ["category"])
    .index("by_elo", ["elo"])
    .index("by_name", ["name"])
    .searchIndex("search_name", { searchField: "name" }),

  // Individual vote records for the matchup system
  votes: defineTable({
    winnerId: v.id("entries"),
    loserId: v.id("entries"),
    sessionId: v.string(),
    // Which entry the voter said is MORE clanker
    // (winner = more clanker, loser = less clanker)
  }).index("by_session", ["sessionId"]),

  // Categories for browsing
  categories: defineTable({
    name: v.string(),
    slug: v.string(),
    entryCount: v.number(),
  }).index("by_slug", ["slug"]),
});
