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
