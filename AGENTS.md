# AGENTS.md

Website for Altar Ministries, a bilingual (EN/ES) church in Ponsonby, Auckland. Built by Nodo.
Read `docs/PLAN-IMPLEMENTACION.md` (plan, design direction, site map) and `docs/PENDIENTES.md` (open items, placeholders) first.

## Architecture
Next.js 16 App Router, TS strict, Tailwind 4, next-intl. Atomic Design in `src/components/{atoms,molecules,organisms,templates}`, aliases `@/…`.
Routes live under `src/app/[locale]/`; the site map with translated slugs is `src/i18n/routing.ts`. Always link with `@/i18n/navigation`, never `next/link`.
UI strings in `src/messages/{en,es}.json` (same keys in both, enforced by tests). Site facts in `src/lib/site.ts`. Tokens in `src/app/globals.css`, fonts in `src/app/fonts.ts`.
Content is code: pages read content only through `src/lib/content` (zod-validated MDX/TS), never files directly. No CMS, no database in phase 1.
Server Components by default; Client Components only for small interactive islands.

## Test ids
Every organism, page section and meaningful control carries a `data-testid` (kebab-case, English), so instructions and tests can point at an element precisely. Prefer roles and labels in tests when they read naturally; use test ids for structure (sections, items, regions without a role).
- Block root: the component name (`home-hero`, `values-band`, `footer`); page sections: `<page>-<section>` (`visit-sunday`, `about-beliefs`).
- Parts: `<block>-<part>` (`home-hero-title`, `contact-form-submit`, `contact-form-email-input`, `contact-form-email-error`).
- Repeated items: `<block>-item--<stable id>` (`values-band-item--faith`, `event-row--<slug>`); parts inside an item drop the id (`values-band-item-name`) and are scoped through the item. Count them with `getByTestId(/^values-band-item--/)`. Items without a stable id use the bare `<block>-item`.
- Atoms and molecules take an optional `data-testid` prop and pass it to their root (Modal and LocaleSwitcher derive their parts from it: `<id>-close`, `<id>-en`); Placeholder defaults to `placeholder`. Never derive an id from translated text.

## Brand
Palette tokens: `green` #1B3D2D, `cream` #EFEBD2 (page background), `white`, `ink` #000, `stone` #4B4943. No accent colour.
Stained-glass light: `--glass-blue` #3F6FE0, `--glass-amber` #E8B54A, `--glass-rose` #C46AA8, `--glass-mint` #74C69D, sampled from the church's windows. Reserved for the `page-header` background (`PageHeader` renders one of three proposals: `GlassLight`, coloured light on the wall; `RoseWindow`, the church's rose window; or `RoseWindow withLight`, the window casting its light across the band (active); switch with `GLASS` in `PageHeader.tsx`), never text, UI, borders, surfaces or any other section. They live in `.altar-glass` in `globals.css`, not in `@theme` (no utilities); `src/lib/glass.test.ts` fails if they appear outside those two components. Keep the strongest light away from the title so text contrast stays AA.
Fonts: `font-display` TAN Mon Cheri (wordmark, H1), `font-accent` TAN Tangkiwood (short accents only), `font-serif` Playfair Display (H2, quotes), `font-sans` Inter (body at weight 300, UI).
Logo: PNG `public/images/logo/6–9-logo.png` (black, white, cream, green; transparent) in header/footer; large "ALTAR" is live text in `font-display`.
Tone: majestic, intimate, peaceful, minimalist. Not a megachurch look.

## Nodo signature
Every Nodo site has a preloader, a striking preloader → hero transition, a high-impact hero, and the footer credit "Built with 💚 by Nodo.co.nz". Here: a Latin-cross window opens behind ALTAR in the preloader and becomes the pinned hero's window, which grows to full screen on scroll. The window, the cross of mullions in the St Stephen's photo (the facade's four-light window on desktop, the rose window on phones) and the T of ALTAR share one stem and one crossbar (measured live: `src/lib/motion/glyph.ts`, `crossAlign.ts`, `windowShape.ts`); the shape can be switched back to the gothic arch (plan §1).

## Content rules
Never invent testimonials, people, dates, bios, numbers or quotes. Missing material → `<Placeholder>` with the final aspect ratio and a label. Spanish source texts are translated to English (en-NZ) pending client review.
Content lives in `src/content/data/*.ts`, every text as `{ en, es }`; read it only through `@/lib/content` getters (zod-validated at build). Unconfirmed facts get `status: "pending"` (shown in dev, hidden in production). A team without a description has `summary: null`, never filler copy. Long-form text is MDX per language, registered by id: event bodies in `src/content/events/`, policies in `src/content/policies/` (the client's text, pending until the trustees approve it). Source material: `design-source/prototype/contenido-prototipo.md`, `design-source/docs/perfil-institucional.md` and the client's December 2026 package in `design-source/client-2026-12/` (corrections, policies, fasting PDFs, photos).
`public/` is served: private client documents and heavy originals go in `design-source/` (gitignored).

## Animation
GSAP + `@gsap/react` (`useGSAP` with cleanup, scoped per section), Lenis for smooth scroll. Transform/opacity only. Honour `prefers-reduced-motion` with a static fallback. Preloader once per session, with a hard deadline.

## Git & deploy
The owner commits and pushes; never commit or push. Branches: `develop` deploys the test site (Vercel Preview, pending content visible, not indexed), `main` deploys production; see `docs/LANZAMIENTO.md`. Code, comments, commit messages and PR descriptions are always in English (team conversation is in Spanish). Review happens locally only (`npm run dev`); the project is connected to Vercel by the owner at launch, never deploy or link it.

## Verify
`npm run verify` (lint, typecheck, test, build). `npm run test:e2e` (Playwright on a production build) runs axe WCAG 2.2 AA on every sitemap page in both locales, checks overflow at 375/768/1024/1440 px, the forms, the ministry modal, the language switcher and the skip link; new pages are covered once they are in the sitemap. Still look at motion (preloader, hero) by eye: e2e runs with reduced motion.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
