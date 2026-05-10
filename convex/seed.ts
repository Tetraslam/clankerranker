import { mutation } from "./_generated/server";

// Seed the database with initial entries
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if already seeded
    const existing = await ctx.db.query("entries").first();
    if (existing) return "Already seeded";

    const seedData = [
      // Cities
      { name: "Denver", category: "Cities", description: "Craft beer and outdoor vibes masking existential emptiness" },
      { name: "Dubai", category: "Cities", description: "The physical manifestation of a LinkedIn post" },
      { name: "Austin", category: "Cities", description: "Keep Austin Weird became a corporate slogan" },
      { name: "Tokyo", category: "Cities", description: "Maximalist in a way that transcends clanker" },
      { name: "San Francisco", category: "Cities", description: "Disrupting disruption" },
      { name: "Singapore", category: "Cities", description: "Efficiency as aesthetic. Clean streets as personality." },
      // Media
      { name: "The MCU", category: "Media", description: "Content product disguised as cinema" },
      { name: "Ted Talks", category: "Media", description: "Ideas worth spreading (to your LinkedIn network)" },
      { name: "Wes Anderson", category: "Media", description: "Anti-clanker in a way that's becoming clanker" },
      { name: "The Office", category: "Media", description: "Comfort content for people who think they're Jim" },
      { name: "Joe Rogan", category: "Media", description: "Curiosity commodified" },
      { name: "Studio Ghibli", category: "Media", description: "Genuinely untouchable" },
      // Concepts
      { name: "Hustle Culture", category: "Concepts", description: "Grindset as identity" },
      { name: "Sourdough Discourse", category: "Concepts", description: "Pandemic hobby that became a personality trait" },
      { name: "Personal Branding", category: "Concepts", description: "Being a person but worse" },
      { name: "Quiet Quitting", category: "Concepts", description: "Naming a normal thing to get clicks" },
      { name: "Work-Life Balance", category: "Concepts", description: "A phrase only clankers need" },
      { name: "Minimalism", category: "Concepts", description: "Expensive simplicity" },
      // Tech
      { name: "LinkedIn", category: "Tech", description: "The clanker mothership" },
      { name: "Slack", category: "Tech", description: "Making work feel like chatting with friends (it isn't)" },
      { name: "Notion", category: "Tech", description: "Productivity theater" },
      { name: "Crypto", category: "Tech", description: "Financial instruments for people who think they're hackers" },
      { name: "AI Wrappers", category: "Tech", description: "GPT with a logo" },
      { name: "Neovim", category: "Tech", description: "Anti-clanker by nature" },
      // Food
      { name: "Sweetgreen", category: "Food", description: "Salad as a service" },
      { name: "Huel", category: "Food", description: "Food for people who see eating as a bug" },
      { name: "Oat Milk", category: "Food", description: "The milk of the professional class" },
      { name: "Michelin Ramen", category: "Food", description: "Gentrifying soup" },
      // People (archetypes, not individuals)
      { name: "Thought Leaders", category: "People", description: "People who think about thinking about thinking" },
      { name: "Tech Founders", category: "People", description: "I'm not a CEO, I'm a builder" },
      { name: "Life Coaches", category: "People", description: "Professional permission-givers" },
      { name: "Corporate Memphis Artists", category: "People", description: "Illustrating the soulless" },
    ];

    // Create categories
    const categoryMap: Record<string, boolean> = {};
    for (const item of seedData) {
      if (!categoryMap[item.category]) {
        categoryMap[item.category] = true;
        await ctx.db.insert("categories", {
          name: item.category,
          slug: item.category.toLowerCase().replace(/\s+/g, "-"),
          entryCount: seedData.filter((s) => s.category === item.category).length,
        });
      }
    }

    // Create entries — all start at exactly 1500, ranked purely by votes
    for (const item of seedData) {
      await ctx.db.insert("entries", {
        name: item.name,
        category: item.category,
        description: item.description,
        elo: 1500,
        totalVotes: 0,
        arguments: [],
      });
    }

    return "Seeded successfully";
  },
});
