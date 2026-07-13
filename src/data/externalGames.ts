export type ExternalGame = { slug: string; title: string; shortTitle: string; category: string; description: string; thumbnail: string; iframeUrl: string; tips: string[] };
const iframe = (slug: string) => `https://playgama.com/export/game/${slug}`;
const preview = (slug: string, asset: string) => `https://static.playgama.com/p-img/ph/${slug}/big_preview/${asset}?width=1200`;
export const mainGame: ExternalGame = {
  slug: "pow-pet", title: "POW PET", shortTitle: "POW PET", category: "Virtual Pet Care",
  description: "Feed, clean, play with, and customise a cheerful virtual pet in a friendly Playgama browser game.",
  thumbnail: preview("pow-pet", "ff36fafd9ff24d8c8f2549a7245ca473"), iframeUrl: iframe("pow-pet"),
  tips: ["Check your pet's needs before choosing the next activity.", "Use mini-games to earn coins for food and room decorations.", "Mix care, play, and customisation to keep the session fresh."],
};
const raw = [
  ["my-tamagotchi", "My Tamagotchi", "My Tamagotchi", "Virtual Pet", "fef0a98825bf486a866401cf9b805289", "Care for a virtual pet by feeding, playing, resting, and completing small activities."],
  ["my-dogy-virtual-pet", "My Dogy Virtual Pet", "My Dogy", "Pet Care", "e9794f517dc349df9849bb4d9df6516a", "Keep a friendly digital dog happy by exploring rooms and responding to its needs."],
  ["grow-your-pet", "Grow Your Pet!", "Grow Your Pet", "Pet Clicker", "20fe78fbfba94bd8afe589c7e19de7b7", "Crack eggs, collect coins, and unlock a growing collection of cute pets."],
  ["pet-world", "Pet World", "Pet World", "Pet Adventure", "094b6d4a608b4833b5dd9c0f29d15d05", "Gather pets, build a team, and explore colourful islands in a casual adventure."],
  ["pet-simulator", "Pet Simulator", "Pet Simulator", "Pet Collection", "ff86178ccd0d4a08ab26bc68405fcd5e", "Collect, raise, and upgrade pets while exploring a bright browser world."],
  ["my-pets-shop", "My Pets Shop", "Pets Shop", "Pet Tycoon", "70d4e096aaae40d9a29cd376d3580064", "Grow food, care for animals, and run a small pet-shop simulation."],
  ["animal-doctor-simulator-idle", "Animal Doctor Simulator: Idle", "Animal Doctor", "Animal Care", "abcfee26abc343e39d8b1b7f619425bd", "Help animals feel better in an easygoing idle care simulator."],
] as const;
export const externalGames: ExternalGame[] = raw.map(([slug, title, shortTitle, category, asset, description]) => ({ slug, title, shortTitle, category, description, thumbnail: preview(slug, asset), iframeUrl: iframe(slug), tips: ["Use the on-screen goals to guide each turn.", "Try short sessions and return whenever you want a new pet-themed game.", "Use mouse clicks or taps, depending on your device."] }));
export const gameLibrary = [mainGame, ...externalGames];
export const getGame = (slug: string) => gameLibrary.find((game) => game.slug === slug);
