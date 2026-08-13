export type Item = {
    id: string;
    slug: string;
    title: string;
    genre: string;
    platform: string;
    price: number;
    oldPrice?: number;
    rating: number;
    demo?: boolean;
    multiplayer?: boolean;
    age: string;
    tone: string;
    kind: "game" | "product";
    category: string;
    description: string;
    badge?: string;
    stock?: boolean;
};
const gameNames = [
    ["Starwake Odyssey", "Space adventure", "Harbor Deck", 59.99, "Cosmic blue", "Chart a joyful course across singing planets."],
    ["Mosslight Valley", "Cozy", "Harbor Deck Go", 39.99, "Meadow green", "Grow a lantern garden and befriend the valley."],
    ["Turbo Tides", "Racing", "Harbor Deck", 49.99, "Coral rush", "Race wild waterways in transformable skimmers."],
    ["Emberbound", "Action RPG", "PC", 59.99, "Ember red", "Restore the hearthstones of a hand-painted realm."],
    ["Critter Cove", "Family", "Harbor Deck Go", 44.99, "Sunny yellow", "Discover curious critters on a pocket-sized island."],
    ["Neon Goal League", "Sports", "Cloud", 29.99, "Electric violet", "Gravity-bending team sport for up to eight players."],
    ["Cloudberry Keep", "Platformer", "Harbor Deck", 34.99, "Berry pop", "Bounce, glide, and giggle through a castle in the clouds."],
    ["Puzzle Port Society", "Puzzle", "PC", 19.99, "Ink blue", "Solve cozy mysteries hidden across a busy harbor."],
    ["Moonfin Melody", "Rhythm", "Harbor Deck Go", 24.99, "Moonlit cyan", "Conduct an ocean orchestra beneath the stars."],
    ["Rook & River", "Strategy", "PC", 39.99, "Forest teal", "Build clever bridges and outwit the changing current."],
    ["Tiny Titan Workshop", "Simulation", "Harbor Deck", 29.99, "Workshop gold", "Craft helpful pocket robots with friends."],
    ["Aurora Atlas", "Adventure", "Cloud", 34.99, "Aurora mint", "Map floating islands before dawn slips away."],
    ["Galegarden", "Cozy", "Harbor Deck Go", 29.99, "Sky blue", "Tend a garden that grows on the wind."],
    ["Lantern League", "Party", "Harbor Deck", 39.99, "Festival coral", "Fast, friendly festival games for the whole crew."],
    ["Deepdish Detectives", "Puzzle", "PC", 18.99, "Tomato red", "Solve delicious cases in a city of chefs."],
    ["Kitebound Kingdoms", "RPG", "Cloud", 49.99, "Royal blue", "Unite sky kingdoms with diplomacy and daring."],
    ["Sundial Sprint", "Racing", "Harbor Deck Go", 24.99, "Desert gold", "Race the shadows through clockwork canyons."],
    ["Marble Moonbase", "Strategy", "PC", 27.99, "Lunar lavender", "Build a tiny base with enormous personality."],
] as const;
export const games: Item[] = gameNames.map((g, i) => ({ id: `g${i}`, slug: g[0].toLowerCase().replaceAll(" ", "-").replaceAll("&-", ""), title: g[0], genre: g[1], platform: g[2], price: g[3], rating: 4.2 + (i % 7) / 10, demo: i % 3 === 0, multiplayer: i % 2 === 0, age: i % 4 === 0 ? "E10+" : "E", tone: g[4], kind: "game", category: g[1], description: g[5], oldPrice: i % 5 === 1 ? g[3] + 10 : undefined, badge: i < 3 ? "New" : i % 5 === 1 ? "Sale" : undefined, stock: true }));
const productNames = ["HarborWave Controller", "TideSound Wireless Headset", "Beacon Charging Dock", "Voyager Travel Case", "Compass Pro Controller", "Harbor Memory Vault", "Starwake Crew Tee", "Mosslight Enamel Pins", "Critter Cove Plush", "Turbo Tides Cap", "Pocket Beacon Light", "Cloudberry Mug", "Harbor Deck Stand", "Adventure Logbook", "GameHarbor Gift Card", "Seafoam Cable Kit"];
export const products: Item[] = productNames.map((title, i) => ({ id: `p${i}`, slug: title.toLowerCase().replaceAll(" ", "-"), title, genre: ["Controllers", "Audio", "Charging", "Travel", "Controllers", "Storage", "Apparel", "Collectibles"][i % 8], platform: "GameHarbor Gear", price: [69.99, 89.99, 39.99, 34.99, 99.99, 49.99, 28, 16, 32, 24, 29, 18, 42, 14, 25, 19][i], oldPrice: i % 4 === 0 ? [79.99, 0, 0, 0, 119.99][Math.min(i, 4)] : undefined, rating: 4.3 + (i % 5) / 10, age: "All", tone: ["Ocean blue", "Seafoam", "Sunrise coral", "Deep navy"][i % 4], kind: "product", category: ["Controllers", "Audio", "Charging", "Travel", "Controllers", "Storage", "Apparel", "Collectibles"][i % 8], description: "Thoughtfully designed GameHarbor gear made for comfortable everyday adventures.", badge: i % 6 === 0 ? "Bestseller" : undefined, stock: i !== 11 }));
export const worlds = [
    ["starwake-odyssey", "Starwake Odyssey", "Orbit bright unknowns with Captain Nia and the soft-spoken comet Pip.", "#4257ff", "#2bd9c3"],
    ["mosslight-valley", "Mosslight Valley", "A gentle valley where every porch light has a story.", "#3c9965", "#ffd15c"],
    ["turbo-tides", "Turbo Tides", "Sun, spray, and spectacular high-speed shortcuts.", "#087ee5", "#ff6542"],
    ["emberbound", "Emberbound", "Ancient hearths awaken in a world shaped by courage.", "#8f3f67", "#ff9b55"],
    ["critter-cove", "Critter Cove", "Meet bean-sized neighbors on a big-hearted island.", "#ff805f", "#ffe577"],
    ["neon-goal-league", "Neon Goal League", "The pitch has no floor—and the crowd loves it.", "#512da8", "#31e6d0"],
];
export const news = ["Starwake Odyssey launches September 18", "Five cozy corners of Mosslight Valley", "Summer Harbor Sale: crew picks", "How Turbo Tides found its flow", "Meet the Critter Cove field team", "GameHarbor Plus August lineup", "Lantern League family game night guide", "TideSound headset design story", "Accessibility updates across our games", "Community creations: harbor lights"];

