# Solenzé

Solenzé is a luxury watch storefront concept. The homepage presents its collections, featured timepieces, lifestyle story, and craftsmanship; `/coming-soon` remains a placeholder destination for commerce actions.

> **Prototype status:** This project contains the frontend experience only. Product, account, and footer links are not connected to inventory, checkout, authentication, or customer services. The Coming Soon waitlist form does not store submitted addresses.

## Product experience

- **Hero:** three-column editorial layout with a featured timepiece, story preview, and customer rating.
- **Collections:** asymmetric image grid for Classic, Modern, Limited Edition, and Women collections.
- **Timepieces:** reusable, data-driven product cards with prices and collection labels.
- **Brand story:** full-width lifestyle banner and craftsmanship feature.
- **Shared layout:** responsive storefront navigation, live product search, and footer under `src/components/layout/`.
- **Coming Soon:** existing launch page retained at `/coming-soon`.

## Technology

| Technology | Use |
| --- | --- |
| Next.js `16.4.6` | App Router, pages, image component, and production build |
| React `19.3.0` | UI components |
| TypeScript `^5` | Strictly typed application code |
| Tailwind CSS `4.3.3` | Utility-based styling; loaded from `src/app/globals.css` |
| Motion `14.14.0` | Entrance, scroll-reveal, and hanging-lamp animations |
| Lucide React `1.73.0` | Interface icons |
| Bun `1.3.12` | Declared package manager; `bun.lock` is committed |

The root layout self-hosts Plus Jakarta Sans and Cormorant Garamond with `next/font`. The homepage uses scoped CSS in `globals.css` to preserve its editorial layout and keep the Coming Soon route isolated.

## Requirements

- Node.js `20.9.0` or newer (the installed Next.js package declares `>=20.9.0`).
- Bun `1.3.12` is recommended. npm can also be used to install dependencies and run the package scripts.

## Run locally

Install dependencies from the project root:

```bash
bun install
```

Start the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

Using npm instead:

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the development server. |
| `bun run lint` | Run ESLint. |
| `bunx tsc --noEmit` | Type-check TypeScript without generating output. |
| `bun run build` | Create a production build. |
| `bun run start` | Serve the production build; run `build` first. |

With npm, use `npm run dev`, `npm run lint`, `npm run build`, and `npm run start`. Run type checking with `npx tsc --noEmit`.

## Routes

| URL | Content |
| --- | --- |
| `/` | Solenzé watch storefront |
| `/coming-soon` | Launch / placeholder page |
| Any unmatched URL | Next.js default not-found page |

The mobile navigation and header search are interactive. Product and collection actions currently route to placeholder pages.

## Project structure

```text
public/
├── avatars/                # Customer review portraits
└── watches/                # Product and lifestyle photography

src/
├── app/
│   ├── coming-soon/page.tsx
│   ├── globals.css          # Tailwind CSS entry point
│   ├── layout.tsx           # Root layout, fonts, and metadata
│   └── page.tsx             # Storefront route
└── components/
    ├── home/                # Homepage sections, cards, and structured content
    ├── layout/              # Storefront navigation and footer
    └── not-found/           # Existing Coming Soon page components
```

## Assets and styling

Watch and lifestyle photographs are stored locally under `public/watches/`; reviewer portraits are in `public/avatars/`. The navigation and footer render the SOLENZÉ wordmark.

The homepage uses Cormorant Garamond headings, Plus Jakarta Sans body text, and restrained CSS entrance/hover transitions. The retained Coming Soon page uses Motion for its hanging lamp.

## Prototype behavior

- Product, collection, account, and selected footer links currently route to `/coming-soon`; no cart, checkout, or inventory service is connected.
- The countdown starts from a fixed demo duration of 3 days, 18 hours, 3 minutes, and 33 seconds. It is not tied to a launch date or timezone.
- The waitlist form validates the email field in the browser and displays a temporary success state, but does not send or store the address.
- Footer social destinations and legal pages are placeholders; the contact link uses `hello@solenze.example`.
- The “Join 10,000+ already onboard” line and avatar images are illustrative social proof, not live signup data.

Connect these controls to product routes and services before using them for sales, authentication, mailing lists, or customer support.

## Build and run in production

```bash
bun run build
bun run start
```

No environment variables are currently required by the frontend. Add documented variables to this file if a future API or authentication integration needs them.
