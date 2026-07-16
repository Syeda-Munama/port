# Syeda Munama Hassan — Portfolio

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Design system

- **Colors**: near-black background (`#0A0A0B`), warm off-white text (`#F2F1ED`),
  muted gray (`#8C8B87`), warm amber accent (`#E8A33D`) — a "solder/circuit" tone,
  distinct from the generic acid-green/vermilion dark-mode default.
- **Type**: Space Grotesk (display/headlines), Inter (body copy), JetBrains Mono
  (data, tags, the signature terminal block) — mono is used deliberately to nod
  to a Computer Systems Engineering background.
- **Signature element**: the "profile.sh" terminal block (`components/SpecStrip.tsx`)
  — a `$ whoami`-style spec sheet instead of a generic stats strip, since real
  production metrics don't exist yet at this career stage.

## Editing content

Everything text-based lives in `lib/data.ts` — nav links, hero copy, the spec
block, tech stack, experience, projects, about text, and contact info. Update
that file first before touching any component.

- `projects` in `lib/data.ts` currently holds placeholders — replace with your
  real personal/academic projects.
- Swap the accent color, fonts, or type scale in `tailwind.config.ts`.

## Folder structure

```
app/
  layout.tsx      — root layout, font loading
  page.tsx         — assembles all sections
  globals.css      — resets, base styles, reduced-motion handling
components/
  Nav.tsx
  Hero.tsx
  SpecStrip.tsx    — signature terminal block
  Marquee.tsx      — scrolling tech stack ticker
  Experience.tsx   — internships
  Focus.tsx        — current focus areas (replaces "services")
  Projects.tsx      — personal project grid
  About.tsx
  Contact.tsx
  Footer.tsx
lib/
  data.ts          — all content in one place
```

## Deploying

Push to GitHub and import the repo at https://vercel.com/new — zero config
needed for a standard Next.js app.
