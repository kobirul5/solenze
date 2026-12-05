# Solenzé — Luxury Watch Storefront

**Solenzé** is a dark-themed luxury watch storefront built with **Next.js App Router**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. The homepage showcases the brand's hero presentation, asymmetric signature collections bento grid, featured timepieces, full-width lifestyle banner, craftsmanship story, and editorial footer, while commerce and account actions route to a dedicated `/coming-soon` experience.

> **Prototype Scope:** This repository implements the frontend experience only. Collection cards, timepiece cards, account/social links, and waitlist submissions are not connected to a backend inventory, cart, checkout, authentication, or mailing-list service.

---

## Table of Contents

- [Features & Sections](#features--sections)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Configuration & Styling Notes](#configuration--styling-notes)
- [Known Prototype Limitations](#known-prototype-limitations)

---

## Features & Sections

### Storefront (`/`)
Implemented in `src/components/home/HomePage.tsx` and composed of:

1. **Navigation (`src/components/layout/Navbar.tsx`)**
   - Centered navigation links (`Home`, `Style`, `Store`, `Contact`) scrolling smoothly to section anchors (`#home`, `#collections`, `#timepieces`, `#contact`).
   - Live client-side timepiece search popover filtering `products` by name and linking to `/coming-soon?piece=<id>`.
   - Responsive mobile menu drawer.

2. **Hero (`src/components/home/HeroSection.tsx`)**
   - Three-column editorial grid featuring small-caps **Cormorant Garamond** display typography (`Timeless Elegance, Redefined.`), primary CTA (`Buy now` → `#timepieces`), central hero timepiece (`public/hero/watch.png`) with slide indicator dots, a story preview card (`public/watches/preview-watch.jpg` → `#story`), and `RatingDisplay` (`4.5` rating with reviewer avatars from `public/avatars/`).

3. **Our Signature Collections (`src/components/home/SignatureCollections.tsx`)**
   - Three-column, two-row asymmetric bento grid (`CollectionCard.tsx`) mapped to `collections` in `src/components/home/data/homeData.ts`:
     - **Classic Collection** (left tall card) — `/signature/4.png`
     - **Modern Collection** (center top card) — `/signature/2.png`
     - **Limited Edition** (center bottom card) — `/signature/3.png`
     - **Women Collection** (right tall card) — `/signature/1.png`
   - Falls back to a balanced 2×2 grid on narrow mobile viewports.

4. **Our Most Desired Timepieces (`src/components/home/FeaturedProducts.tsx`)**
   - Responsive 2-column / 4-column showcase (`ProductCard.tsx`) driven by `products` in `homeData.ts`:
     - *Aurora Chronograph* (`Heritage Series`, `$500`)
     - *Eterna Classic* (`Classic Collection`, `$700`)
     - *Celeste Moonphase* (`Modern Collection`, `$600`)
     - *Regal Automatic* (`Signature Series`, `$550`)

5. **Lifestyle Banner (`src/components/home/LifestyleBanner.tsx`)**
   - Full-width banner backed by `public/watches/lifestyle.png` with directional dark gradient overlays, editorial headline (`Where Time Becomes Style`), and an anchor link to `#craftsmanship`.

6. **Craftsmanship Beyond Time (`src/components/home/CraftsmanshipSection.tsx`)**
   - Two-column editorial layout pairing a large feature watch photo (`public/watches/craftsmanship.jpg`) with `Cormorant Garamond` small-caps heading, story copy, a bottom-left detail watch frame (`public/watches/detail-watch.jpg`), and a bottom-right `Learn more` `CTAButton`.

7. **Footer (`src/components/layout/Footer.tsx`)**
   - `SOLENZÉ` brand mark, four social icon links (Facebook, Instagram, YouTube, Twitter), three navigation columns (`Shop`, `Company`, `Legal`), and an oversized low-opacity `SOLENZÉ` background watermark.

### Coming Soon (`/coming-soon`)
Implemented in `src/app/coming-soon/page.tsx` via `src/components/not-found/NotFoundPage.tsx`:
- Minimal dark navbar (`src/components/shared/navbar/Navbar.tsx`).
- Animated `HangingLamp` built with `motion`.
- `CountdownTimer` ticking down client-side from a fixed demo duration (`03d : 18h : 03m : 33s`).
- `WaitlistForm` with browser email validation and a temporary `"Added! ✓"` state.
- `SocialProof` avatars and `ReturnHomeLink` back to `/`.

---

## Tech Stack

| Package | Version | Purpose |
| --- | --- | --- |
| Next.js | `16.4.6` | App Router, `next/image`, `next/font`, Turbopack build |
| React / React DOM | `19.3.0` | Component rendering |
| TypeScript | `^5` | Strict type checking (`strict: true`, `@/*` path alias) |
| Tailwind CSS | `4.3.3` | Utility styling via `@tailwindcss/turbopack` |
| Motion | `14.14.0` | Animations on the `/coming-soon` page (`HangingLamp`) |
| Lucide React | `1.73.0` | UI icons (`ArrowRight`, `Search`, `Menu`, `Star`, `Play`, etc.) |
| ESLint | `^9` | `eslint-config-next` (`core-web-vitals` + `typescript`) |
| Bun | `1.3.12` | Declared `packageManager` (`bun.lock` committed) |

---

## Project Structure

```text
public/
├── avatars/                      # Reviewer portraits (reviewer-1..3.jpg)
├── hero/                         # Hero watch render (watch.png)
├── signature/                    # Signature collection card assets (1..4.png)
└── watches/                      # Product, lifestyle, preview & craftsmanship photos

src/
├── app/
│   ├── coming-soon/page.tsx      # Coming Soon route
│   ├── globals.css               # Tailwind v4 import and #000000 body background
│   ├── layout.tsx                # Root layout, Google Fonts (Cormorant Garamond, Plus Jakarta Sans)
│   └── page.tsx                  # Storefront entry route (/)
└── components/
    ├── home/
    │   ├── components/           # CollectionCard, CTAButton, ProductCard, RatingDisplay, SectionHeading
    │   ├── data/homeData.ts      # Collection, Product, and navigation data
    │   ├── CraftsmanshipSection.tsx
    │   ├── FeaturedProducts.tsx
    │   ├── HeroSection.tsx
    │   ├── HomePage.tsx
    │   ├── LifestyleBanner.tsx
    │   └── SignatureCollections.tsx
    ├── layout/
    │   ├── Footer.tsx            # Storefront footer with social links & SOLENZÉ watermark
    │   └── Navbar.tsx            # Storefront header with live product search & mobile menu
    ├── not-found/                # Coming Soon components (CountdownTimer, HangingLamp, WaitlistForm, etc.)
    └── shared/
        ├── navbar/               # Minimal navbar used on /coming-soon
        └── footer/               # Unused template footer components retained in shared/
```

---

## Routes

| Route | Component | Rendering | Notes |
| --- | --- | --- | --- |
| `/` | `HomePage` | Static | Main Solenzé watch storefront |
| `/coming-soon` | `NotFoundPage` | Static | Placeholder destination for `?collection=` and `?piece=` links |
| `*` | `NotFound` (`src/app/not-found.tsx`) | Static | Unmatched URLs render the Coming Soon page (`NotFoundPage`) |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.9.0`
- **Bun** `1.3.12` (recommended, matches `packageManager` and `bun.lock`) or **npm**

### Install & Run Locally

```bash
# Install dependencies
bun install

# Start development server
bun run dev
```

Or with npm:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Next.js development server |
| `bun run build` | Build the production bundle with Turbopack |
| `bun run start` | Serve the production build (run `build` first) |
| `bun run lint` | Run ESLint across the repository |
| `bunx tsc --noEmit` | Run TypeScript type checking without emitting files |

---

## Configuration & Styling Notes

- **Next.js Config (`next.config.ts`):** Enables `cacheComponents: true`, `partialPrefetching: true`, `@tailwindcss/turbopack` CSS loader rules, and `images.remotePatterns` for `images.unsplash.com`.
- **Fonts (`src/app/layout.tsx`):** Self-hosts `Plus_Jakarta_Sans` (body default) and `Cormorant_Garamond` (`400`, `600`, exposed via `--font-cormorant`) using `next/font/google`.
- **Typography & Color Palette:** Pure `#000000` background with `#f5f1eb` primary text, `#b59a68` warm gold hover/accent highlights, `[font-variant:small-caps]` Cormorant headings, and `24px` section paragraph typography.
- **Environment Variables:** None required.

---

## Known Prototype Limitations

- All collection (`?collection=<id>`), timepiece (`?piece=<id>`), account, and footer informational/social links navigate to `/coming-soon`.
- `CountdownTimer` resets to `3d 18h 03m 33s` on mount rather than targeting a persistent release timestamp.
- `WaitlistForm` displays a client-only confirmation badge without persisting emails to an API or database.
- `src/components/shared/footer/` contains leftover starter footer files not currently rendered by any route.
