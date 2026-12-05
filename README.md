# Solenzé

Solenzé is a Coming Soon page for a digital wallet and everyday payments. Both `/` and `/coming-soon` show the launch page.

> **Prototype status:** This project currently contains the frontend experience only. Login, account creation, waitlist signup, and several footer destinations are placeholders; they are not connected to authentication, an API, or a mailing-list service. See [Prototype behavior](#prototype-behavior) before treating these controls as production features.

## Product experience

- **Coming Soon:** dark launch page with a hanging lamp, countdown, waitlist form, and return-home link.
- **Shared components:** responsive navigation and footer, available under `src/components/shared/`.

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

The root layout self-hosts Plus Jakarta Sans with `next/font`. Page styling is written with Tailwind utility classes; `globals.css` is the Tailwind entry point.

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
| `/` | Coming Soon page |
| `/coming-soon` | Coming Soon page |
| Any unmatched URL | Next.js default not-found page |

The shared navigation and footer route their links to the Coming Soon page.

## Project structure

```text
src/
├── app/
│   ├── coming-soon/page.tsx
│   ├── globals.css          # Tailwind CSS entry point
│   ├── layout.tsx           # Root layout, fonts, and metadata
│   └── page.tsx             # Renders the Coming Soon page at /
└── components/
    ├── not-found/           # Coming Soon page elements
    └── shared/
        ├── footer/          # Shared footer and link columns
        └── navbar/          # Shared responsive navbar and actions
```

## Assets and styling

The shared navigation and footer render the SOLENZÉ wordmark. The Coming Soon page artwork and interface are composed from React and Tailwind classes.

The Coming Soon page uses Tailwind utility classes and Motion animations for its hanging lamp.

## Prototype behavior

- Login and account-creation links currently route to `/coming-soon`.
- The countdown starts from a fixed demo duration of 3 days, 18 hours, 3 minutes, and 33 seconds. It is not tied to a launch date or timezone.
- The waitlist form validates the email field in the browser and displays a temporary success state, but does not send or store the address.
- Social links and most Company/Support links are placeholders that route to `/coming-soon`. The contact link uses the placeholder address `hello@solenze.example`.
- The “Join 10,000+ already onboard” line and avatar images are illustrative social proof, not live signup data.

Connect these controls to real product routes and services before using them for sign-in, account creation, mailing lists, or customer support.

## Build and run in production

```bash
bun run build
bun run start
```

No environment variables are currently required by the frontend. Add documented variables to this file if a future API or authentication integration needs them.
