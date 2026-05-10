import { mutation } from "./_generated/server";

// Clear all data from the database
export const clearAll = mutation({
  args: {},
  handler: async (ctx) => {
    const entries = await ctx.db.query("entries").collect();
    for (const entry of entries) {
      await ctx.db.delete(entry._id);
    }

    const votes = await ctx.db.query("votes").collect();
    for (const vote of votes) {
      await ctx.db.delete(vote._id);
    }

    const categories = await ctx.db.query("categories").collect();
    for (const cat of categories) {
      await ctx.db.delete(cat._id);
    }

    return `Cleared ${entries.length} entries, ${votes.length} votes, ${categories.length} categories`;
  },
});
