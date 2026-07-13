const stories = [
  ["virtual-pet-care-basics", "Virtual Pet Care Basics", "Create a gentle routine for feeding, playing, resting, and checking in on a digital companion."],
  ["easy-mini-game-breaks", "Easy Mini-Game Breaks", "Use short mini-games as a relaxing way to earn rewards without turning playtime into a chore."],
  ["customising-a-pet-space", "Customising a Pet Space", "Small decoration choices can make a virtual-pet room feel more personal and inviting."],
  ["phone-friendly-browser-play", "Phone-Friendly Browser Play", "A few practical habits help touch-screen game sessions stay comfortable on smaller displays."],
  ["choosing-related-pet-games", "Choosing Related Pet Games", "Explore pet-care, pet-collection, and animal-care Playgama games by the kind of session you want."],
] as const;
export const articles = stories.map(([slug, title, description]) => ({ slug, category: "Pet game guide", title, description, body: "Keep the session light: check the visible goals, choose one helpful action at a time, and switch to another Playgama game whenever you want a fresh activity.", readTime: "3 min read", datePublished: "2026-07-13", dateModified: "2026-07-13" }));
