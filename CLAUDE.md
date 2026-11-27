# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio / landing site for Trejocode (trejocode.com). Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 + HeroUI v3 (`@heroui/react`), themed with the "Trejo Code" Design System (Claude Design artifact). UI copy is in Spanish; commit messages in English (conventional commits).

**No code comments.** Source files carry no comments (not even JSDoc). Anything worth knowing lives in this file; add it here instead of in the code.

## Commands

Package manager is **Yarn 4** (pinned via `packageManager`, run `corepack enable` once). Do not use npm; there is no `package-lock.json`.

```bash
yarn dev                      # next dev --turbopack
yarn build                    # static export to out/
yarn lint                     # eslint . (ESLint 10 flat config; `next lint` no longer exists)
yarn tsc --noEmit             # type check (CI runs this)
yarn npm audit --severity high
yarn install --no-immutable   # needed locally when changing deps (see below)
yarn optimize:images          # JPG/PNG in src/assets/images -> WebP (sharp, q82, keeps alpha, deletes the original)
yarn generate:icons           # PWA icons from src/assets/images/common/brackets.svg -> public/img/icons
```

There is no test runner configured.

### Yarn security settings (`.yarnrc.yml`)
`enableScripts: false` (no install scripts), `enableImmutableInstalls: true`, `checksumBehavior: throw`, and `npmMinimalAgeGate` (versions younger than the gate are not installed). Consequences:
- Changing dependencies locally requires `yarn install --no-immutable`; CI uses `--immutable`.
- A just-published version may be refused by the age gate; that is intentional.
- Packages needing build scripts (`sharp`, `core-js`) run without them; allow via `dependenciesMeta` only if truly needed.
- `resolutions` (not npm `overrides`) pins `@types/react*`.

## Architecture

**Static-first:** the site is a static export (`output: 'export'`, `images.unoptimized`), served by nginx on a shared 8 GB VPS; no Node process. Every route is prerendered (`/`, `/contacto`, `/licencias`, `/politicas`). Default to Server Components (rendered at build) and CSS-only interactions; `'use client'` only where really needed. No API routes, middleware, `headers()`, ISR or runtime image optimization. The contact form talks to EmailJS from the browser and hCaptcha is only verified client-side (no server token check); the backend (own API vs EmailJS) is still undecided.

**File-per-responsibility convention.** Each component/feature folder holds `X.tsx` (JSX only), `X.styles.ts` (Tailwind class strings as an object, imported as `xStyles as styles`), `X.types.ts`, `X.data.ts` (static content), `useX.ts` (only if there is real logic/state) and `index.ts` (re-export).

**Structure:**
- `src/app/*`: routes only (thin `page.tsx` + metadata), `layout.tsx` (SkipLink, Header, `main#contenido`, Footer, UserWay script), `sitemap.ts`, `robots.ts`, `manifest.ts`.
- `src/features/home/{Banner,Services,About,Projects,ContactCTA}`, `src/features/contact/{ContactPage,ContactForm}`, `src/features/legal/{LegalPage,Licenses,Policies}`.
- `src/components/layout/{Header,Footer,SkipLink}`, `src/components/ui/SectionHeading`, `src/components/seo/JsonLd`, `src/components/Icon` (social SVG icons).
- `src/config/*`: `site.ts` (URL, name, locale, default title/description, OG image, `ROUTES`), `metadata.ts`, `structured-data.ts`, `routes.ts` (nav + social links), `links.ts` (CV URL), `fonts.ts`.
- `src/assets/images/index.ts`: images as constants (`images`), never a hook (a hook would force `'use client'`). Raster images are WebP; SVGs stay as they are.

**Imports:** no `baseUrl` (TS 7 removes it); bare imports like `components/...`, `features/...`, `config/...`, `assets/...`, `app/...` are mapped in `tsconfig.json` `paths` (plus `@/*` → `src/*`). A new top-level `src/<dir>` needs a matching `paths` entry. `tsconfig.json` has `jsx: react-jsx`, which Next rewrites on build; keep it.

## Styling

Tailwind v4, no `tailwind.config`. `globals.css` imports `tailwindcss` then `@heroui/styles` (order matters) and overrides HeroUI's semantic tokens with the Design System values: light in `:root`, dark in `.dark` / `[data-theme="dark"]`; the `dark:` variant is redefined to follow that class, not `prefers-color-scheme`. Nothing toggles `.dark` yet.
- Use semantic classes (`bg-background`, `bg-surface`, `text-foreground`, `text-muted`, `bg-accent`, `text-info`, `border-separator`, `bg-accent-soft`, `bg-footer`, ...), never raw hex. A fill must be paired with its `*-foreground`. The old `primary-*`/`secondary-*`/`gray` classes no longer exist.
- Extra tokens beyond HeroUI: `info*`, `footer*` (footer bg/text/line), `shadow-card`, `shadow-overlay` (exposed with `@theme inline`; the raw values are HeroUI's `--surface-shadow`/`--overlay-shadow`).
- Same radii/field tokens as the mobile app: `--radius: 1rem`, `--field-radius: 12px`, `--field-border-width: 1px`.
- Type scale mirrors the DS (`text-display`, `text-heading-1/2/3`, `text-body-lg`, `text-body`, `text-button`, `text-caption`, `text-numeral`). Web-only large sizes: `text-display-1..4` (display-4 = 56/62) and `text-title` (44/50).
- HeroUI web buttons are overridden in `globals.css` to match the DS: `md` 48px, `sm` 36px, `lg` 56px, pill, 16px icons, icon-only squares. Use `Button` (`variant`, `onPress`, `isPending`) for real buttons and `<a className={buttonVariants({ variant })}>` for link-looking ones. Icons from `lucide-react`.
- Font: IBM Plex Sans via `next/font`; the variable class (`--font-plex`) must be on `<html>`, not `<body>`, otherwise `--font-sans` resolves empty in `:root`.
- Tailwind cannot detect class names built from variables; write them literally and keep ids in sync with their constants.
- Prettier: `prettier-plugin-tailwindcss`, 120 cols, single quotes, es5 trailing commas.

## No-JS interactions in use

- **Mobile menu** (`components/layout/Header`): `:target` on `#menu`. Open = `<a href="#menu">`, close = any link that changes the hash (the X goes to `#`, nav links go to their section). Open and close buttons are the same size in the same `h-20` row with the same `container`, so they line up. Esc does not close it (needs JS). Body scroll is locked on mobile with `max-md:has-[#menu:target]:overflow-hidden` in `layout.tsx`. Menu links must be plain `<a>` (not `next/link`): client navigation does not update `:target`. At `md+` the same `<nav>` becomes the horizontal bar.
- **"Mostrar todos los proyectos"** (`features/home/Projects`): hidden checkbox (`peer sr-only`) next to its `<label>` inside a `relative` wrapper (otherwise focus scrolls the page to the top). Cards beyond `INITIAL_LIMIT` (9) have `hidden group-has-[#show-all-projects:checked]/projects:flex`; the label hides with `peer-checked:hidden` and must be a direct sibling of the checkbox.

## Feature notes

- **Services:** each service has a `tone` (`accent | info | foreground | muted`) mapped in `Services.styles.ts` to a fill + its readable foreground. Tech icons with `invertOnDark` (Next, Express, GitHub, Markdown, Apple) get `dark:invert`; the icon inside the colored circle uses `dark:brightness-0`. Videos autoplay muted with `preload="metadata"`.
- **Projects:** tag types map to DS color pairs in `Projects.styles.ts`; a project with `url: '#'` renders its title without a link.
- **Banner:** partner logos turn monochrome light in dark mode (`dark:brightness-0 dark:invert`).
- **ContactForm** (`'use client'`): validates the hCaptcha flag, sends with EmailJS, exposes `loading` and `handleSubmit` from `useContactForm`; the sonner `Toaster` is rendered inside it so other pages ship no toast code.
- **Year:** `new Date().getFullYear()` is evaluated at build time (About goals heading, footer ©); `deploy.yml` has a `schedule` cron that rebuilds every Jan 1 (06:00 UTC) plus `workflow_dispatch`. The goals text in `About.data.ts` is the user's and unchanged.
- **JsonLd:** serializes with `<` escaped to `<` so content cannot close the `<script>`.

## SEO

- `config/metadata.ts`: `siteMetadata` (metadataBase, title template `%s | Trejocode`, apple icon) and `buildMetadata({ path, title?, description })`. Every page must call `buildMetadata` because Next does not merge `openGraph` between layout and page; it sets title, description, canonical, Open Graph and Twitter. No `title` = the home (absolute title, no template).
- `config/site.ts`: `SITE_URL` = `https://www.trejocode.com` (www is canonical), `ROUTES` feed `app/sitemap.ts`; `app/robots.ts` points to it (both `force-static`). A new page = add its route to `ROUTES` and call `buildMetadata`. Do not add a static `public/sitemap.xml`.
- JSON-LD (`WebSite` + `Person`) for the home in `config/structured-data.ts`, rendered with `components/seo/JsonLd`. Only facts already on the site; no phone (the one on `/contacto` is a placeholder).
- OG image is local: `public/img/og-image.jpg` (1200x630). `<html lang>` is `es-MX`. Skip link + `main#contenido` for keyboard users.
- nginx (not in this repo) must provide: http→https, apex→www redirect, `/contacto.html` → `/contacto` and `try_files $uri $uri.html $uri/ =404`, `error_page 404 /404.html`, gzip/brotli, long immutable cache for `/_next/static/`, and the security headers (nosniff, X-Frame-Options SAMEORIGIN, Referrer-Policy strict-origin-when-cross-origin, HSTS, Permissions-Policy), since Next cannot send headers in a static export. A CSP is not set yet.

## PWA

`app/manifest.ts` (`/manifest.webmanifest`, standalone, `theme_color`/`background_color` `#EBF3F5`, a Contacto shortcut) with icons 32/48/96/144/192/512 plus maskable 192/512 in `public/img/icons`. The 512, maskable and `apple-touch-icon.png` (180) are generated from the vector logo with `yarn generate:icons` (maskable has the logo at 60% on `#EBF3F5`). There is no service worker (installable without one; offline support would need JS and is not planned).

## Environment variables

All `NEXT_PUBLIC_*` (inlined at build time, therefore visible in the browser): `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `HCAPTCHA`, `POSTHOG_PROJECT_TOKEN`, `POSTHOG_HOST`. The same names are used in `.env`, `deploy.yml` (as GitHub secrets) and the README. Local values go in `.env` (git-ignored).

## Deploy

`.github/workflows/deploy.yml` runs on a **self-hosted runner** (VPS) on push to `main`, on Jan 1 (cron) and manually: Node 26, Corepack, `yarn install --immutable`, audit, lint, tsc and `yarn build` (env vars passed via step `env:`, no `.env` file written). It currently stops after the build: the step that publishes `out/` to the nginx root is pending until the server is configured. Dependabot (`.github/dependabot.yml`) covers npm and GitHub Actions weekly with a 3-day cooldown.

## Notes

- `next dev` (16.4) generates an `AGENTS.md`; it is not tracked here. Disable with `agentRules: false` in `next.config.ts` if it keeps reappearing.
- TypeScript is on 6.x on purpose: `typescript-eslint` supports `<6.1`, and `eslint-config-next` still needs the TS 6 compiler API, so do not move to 7 yet.
- `.prettierrc` sets `tailwindStylesheet` (`src/app/globals.css`); Tailwind v4 needs it so `prettier-plugin-tailwindcss` knows the custom tokens when sorting classes.
- Pending: dark-mode switch, deploy to nginx, contact form backend decision, CSP in nginx.
