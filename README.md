# ocijeni.ba Redesign Concept

A premium, futuristic redesign concept for **ocijeni.ba** — the leading review platform for businesses in Bosnia and Herzegovina. This is a standalone local prototype built with the same design language as the Aurora Luxe Travel demo.

## What it is

- Dark-mode, glassmorphism landing page concept for a review/ratings platform.
- Sections: sticky glass navbar, cinematic hero with search, category grid, platform features, business pricing plans, testimonials carousel, business registration form, and premium footer.
- Optional dynamic route: `/kategorije/[slug]` for category detail pages.
- Fully responsive from mobile to 4K desktop.
- Accessible focus states, semantic HTML, and keyboard navigation.

## Tech Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** for scroll/entrance animations
- **next/image** for optimized remote images
- **next/font/google** for Space Grotesk + Inter fonts
- No backend — all data is mocked in code

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

To create a production build:

```bash
npm run build
```

## Project Structure

```
app/
  components/        # Navbar, Hero, CategoryGrid, FeatureList, Plans, Testimonials, BusinessForm, Footer
  data/              # Typed mock data: categories, features, plans, testimonials
  lib/               # Utility helpers (cn className helper)
  kategorije/[slug]/page.tsx  # Optional category detail route
  globals.css        # Tailwind imports, custom theme, animations
  layout.tsx         # Root layout, fonts, metadata
  page.tsx           # Landing page
  icon.tsx           # Generated SVG favicon
next.config.ts       # Remote image domain allowlist
```

## Images & Credits

All imagery is loaded remotely from free-to-use sources:

- [Unsplash Source](https://source.unsplash.com)
- [Unsplash](https://unsplash.com)
- [Pexels](https://pexels.com)

No copyrighted image assets are committed to the repository. Remote image domains are configured in `next.config.ts` under `images.remotePatterns`.

## Notes

- This is a fictional redesign concept created for design/portfolio purposes.
- The business registration form validates on the client and shows a success state — no backend is connected.
- Not connected to the production ocijeni.ba platform.
