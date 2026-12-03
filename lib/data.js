export function formatLKR(amount) {
  return "LKR " + String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const features = [
  {
    icon: "🐾",
    title: "Cuddles on tap",
    body: "Eight friendly rescue cats who love a warm lap. Our team tells you who's in a cuddly mood today.",
  },
  {
    icon: "☕",
    title: "Coffee worth purring about",
    body: "Single-origin Sri Lankan beans from the hill country, roasted in small batches and brewed to order.",
  },
  {
    icon: "🏡",
    title: "Every visit helps a cat home",
    body: "Our cats are up for adoption, and 10% of every order goes to local cat rescue groups.",
  },
];

export const menu = [
  { id: "catpuccino", name: "Catpuccino", note: "Cappuccino with a latte-art paw", price: 950, emoji: "☕" },
  { id: "meowcha", name: "Meowcha Latte", note: "Ceremonial matcha, oat milk", price: 1100, emoji: "🍵" },
  { id: "purrover", name: "Purr-over", note: "Hand-brewed hill-country filter", price: 850, emoji: "🫖" },
  { id: "waffle", name: "Whisker Waffle", note: "With kithul treacle and cream", price: 1200, emoji: "🧇" },
  { id: "cookie", name: "Paw-print Cookie", note: "Chocolate chip, still warm", price: 450, emoji: "🍪" },
];

export const passes = [
  {
    id: "none",
    name: "Coffee only",
    price: 0,
    short: "No cuddle pass",
  },
  {
    id: "quick-purr",
    name: "Quick Purr",
    price: 1500,
    short: "1 hour in the cat lounge",
    perks: ["1 hour in the cat lounge", "1 treat pouch for the cats", "Free Wi-Fi and a comfy seat"],
  },
  {
    id: "long-nap",
    name: "Long Nap",
    price: 2800,
    short: "2 hours + a free drink",
    popular: true,
    perks: ["2 hours in the cat lounge", "1 free drink of your choice", "2 treat pouches", "Polaroid with your favourite cat"],
  },
  {
    id: "whisker-club",
    name: "Whisker Club",
    price: 9500,
    short: "Monthly membership",
    perks: ["4 Long Nap visits a month", "10% off all food and drinks", "Priority weekend booking", "Name a new rescue kitten"],
  },
];

export const catMoods = ["All", "Lap cat", "Playful", "Sleepy"];

export const cats = [
  {
    name: "Mocha",
    breed: "Ginger tabby",
    mood: "Lap cat",
    age: "4 years",
    bio: "Our head of cuddles. Mocha will find your lap before your coffee arrives.",
    favourite: "The sunny window seat",
    look: { fur: "#E59A5B", accent: "#B8682F", pattern: "tabby" },
    adoptable: false,
  },
  {
    name: "Latte",
    breed: "Persian",
    mood: "Sleepy",
    age: "6 years",
    bio: "Fluffy, calm and very serious about naps. Gentle brushing earns you a purr.",
    favourite: "The velvet armchair",
    look: { fur: "#F5ECDD", accent: "#E3D3BC", pattern: "plain", eyes: "#C8773A", whiskers: "#B9A58E" },
    adoptable: true,
  },
  {
    name: "Espresso",
    breed: "Black shorthair",
    mood: "Playful",
    age: "2 years",
    bio: "Small, quick and full of energy. Bring out the feather wand and Espresso is yours.",
    favourite: "Top of the cat tree",
    look: { fur: "#2E2826", accent: "#2E2826", pattern: "plain", eyes: "#E8C547", whiskers: "#D8C8B8" },
    adoptable: true,
  },
  {
    name: "Kithul",
    breed: "Calico",
    mood: "Lap cat",
    age: "3 years",
    bio: "Named after our favourite treacle. Sweet, chatty and loves a chin scratch.",
    favourite: "Anyone's lap, honestly",
    look: { fur: "#FBF5EC", accent: "#D9894A", pattern: "calico", eyes: "#7BA05B", whiskers: "#B9A58E" },
    adoptable: true,
  },
  {
    name: "Biscotti",
    breed: "Siamese",
    mood: "Playful",
    age: "3 years",
    bio: "Has opinions and will share them loudly. Loves chasing paper balls.",
    favourite: "The counter, where the action is",
    look: { fur: "#F1E3CF", accent: "#6B4A38", pattern: "siamese", eyes: "#5B8FD9", whiskers: "#B9A58E" },
    adoptable: false,
  },
  {
    name: "Oreo",
    breed: "Tuxedo",
    mood: "Sleepy",
    age: "5 years",
    bio: "Always dressed for the occasion, usually asleep through it.",
    favourite: "The basket by the bookshelf",
    look: { fur: "#2E2826", accent: "#F5F0EA", pattern: "tuxedo", eyes: "#7BA05B", whiskers: "#D8C8B8" },
    adoptable: true,
  },
  {
    name: "Pol",
    breed: "White shorthair",
    mood: "Lap cat",
    age: "1 year",
    bio: "Our youngest, named after coconut. Shy at first, then a total cuddle bug.",
    favourite: "Hiding in the tote bags",
    look: { fur: "#FFFDF8", accent: "#E8A87C", pattern: "patch", eyes: "#E8C547", whiskers: "#B9A58E" },
    adoptable: true,
  },
  {
    name: "Cinnamon",
    breed: "Grey tabby",
    mood: "Sleepy",
    age: "8 years",
    bio: "The wise elder of the café. Slow blinks are how Cinnamon says I love you.",
    favourite: "The warm spot by the espresso machine",
    look: { fur: "#9A958F", accent: "#625D58", pattern: "tabby", eyes: "#D9B23C" },
    adoptable: true,
  },
];

export const prompts = [
  {
    label: "The brief",
    text: "I would like to start building a simple web app for a coffee shop called Paw Beans. This shop has cats where customers can come and have cuddles while enjoying some delicious coffee products… Use Next.js. Use suitable fonts, UI, user flows and buttons, information hierarchy. Ask me any questions before proceeding.",
  },
  {
    label: "Reading the task",
    text: "Extract the content from this picture first. (A photo of the lecture slide listing the 8 requirements.)",
  },
  {
    label: "Staying safe",
    text: "Work on FYP-web-development-task, don't touch any other repo please.",
  },
];
