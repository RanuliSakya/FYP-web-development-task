# Paw Beans 🐾☕

A one-page Next.js site for **Paw Beans**, a cat café where you can sip great coffee and cuddle rescue cats.

## What's on the page

1. Startup name, tagline and call-to-action buttons (hero)
2. Mocha, the cat mascot, who talks in the hero and reacts while you build an order
3. Three features: cuddles, coffee and cat adoption
4. Interactive ordering: an **Order** tab (`/order`) to add drinks, treats and a cuddle pass with a live LKR total, then a **Checkout** page (`/checkout`) with details, dine-in or takeaway, payment choice and an order confirmation (demo, no real payment)
5. Pricing in LKR: Quick Purr, Long Nap and Whisker Club
6. "How we built this": the AI agent (Claude) and the top 3 prompts
7. Footer: Ranuli Sakya · Built in 15 minutes with AI
8. Mobile-first layout, deployed on Vercel

There's also a **Purr Friends** tab (`/purr-friends`) showing the café's cats.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

Import this repo at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js automatically and redeploys on every push to `main`.
