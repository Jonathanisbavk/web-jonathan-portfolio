# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page personal portfolio for Jonathan Gutierrez (Arequipa, Perú). React 19 + TypeScript + Vite, deployed on Vercel (`.vercel/project.json`, gitignored). UI copy is in Spanish; code identifiers are English, comments are mixed Spanish/English. No backend, no client router, no test suite — a static marketing site plus a Markdown blog at `/blog`, all prerendered to HTML at build time.

`README.md` is the untouched Vite starter template. It documents nothing about this project; don't treat it as a source of truth.

## Commands

```bash
npm run dev      # Vite dev server (HMR) on :5173
npm run build    # tsc -b, vite build, SSR build, then scripts/prerender.mjs → dist/
npm run lint     # ESLint over the repo
npm run preview  # serve the production build locally
```

No test runner is configured. `npm run build` is the gate that must pass — `tsc -b` typechecks the whole project (strict, `noUnusedLocals`, `noUnusedParameters`) before bundling. `.claude/launch.json` defines the `portfolio-dev` preview server; use the preview tools rather than running `npm run dev` through a shell.

## Architecture

`App.tsx` composes the page as a fixed vertical stack of sections inside `<main>` (Hero → FeaturedWorks → Weddings → WhyWeb → ExpertiseStack → Testimonials → Statement → Journey → Events → LatestPosts → Contact), plus always-on chrome outside it: `Loading` (the intro, once per session), `CustomCursor`, `ScrollProgress`, `Navbar`, `Hud` (desktop only), `Footer`, `WhatsAppBar` (mobile only, hidden while Hero or Contact is on screen).

**The site has one goal: get visitors to write on WhatsApp.** Copy speaks to small-business owners, not developers. Every CTA goes through `WhatsAppButton` or a `buildWhatsappUrl()` link with a prefilled message naming the section or project.

**Visual direction ("Voltage", Nov 2026 redesign)** blends three references: the intro of huyml.co (bone-white screen, a 3D cursor arrow pushes a black panel off to reveal the name in huge red serif), the electric-blue hero + HUD grid + mono micro-copy of wenhaoqi.com, and the black stage with a 3D card drum over a perspective grid floor of jesperlandberg.com. Palette: electric blue / near-black / lime accent / red (intro only). Reordering sections means editing this file directly.

**Section `id`s don't match component names** — the Navbar anchors and smooth-scroll target the `id`, so renaming one breaks navigation:

| Component | `id` | Nav label |
|---|---|---|
| Hero | `hero` | — (logo scrolls to top) |
| FeaturedWorks | `projects` | Proyectos |
| Weddings | `weddings` | Bodas |
| WhyWeb | `why` | — (not in nav) |
| ExpertiseStack | `services` | Servicios |
| Statement | `intro` | Sobre mí |
| Journey | `about` | — (not in nav) |
| Events | `events` | Eventos |
| Testimonials | `testimonials` | — (not in nav) |
| LatestPosts | `blog` | — (nav "Blog" goes to `/blog`) |
| Contact | `contact` | Contacto |

### Where content lives

Three content types are extracted into `src/data/`:
- `src/data/projects.ts` — the `projects[]` array. At ≤768px `FeaturedWorks` renders `WorksList` (big cards for `featured` clients using `imageMobile`, compact rows for the rest); above that, the 3D drum using `image`. Screenshots in `src/assets/projects/` are real captures (`*-web.webp` 1200×750, `*-movil.webp` 585×1266).
- `src/data/weddings.ts` — wedding invitations (cover + opened phone shots). Link only the public invitation, never internal tools.
- `src/data/contact.ts` — single source of truth for email, socials (Instagram, TikTok, LinkedIn, GitHub), WhatsApp, location. Exports derived `mailto`/`whatsappUrl` and the ordered `socials[]` list, consumed by Contact, Footer, Navbar (mobile menu) and Hud.
- `src/data/events.ts` — the section and its nav link are hidden while `showEvents` is `false` (the events listed are examples). the `events[]` array drives the Events section. Dates are ISO 8601 with the `-05:00` offset; `Events.tsx` splits them into upcoming/past at render time (an event stays upcoming until its `end`, default start + 2h), so finished events never need moving. "Quiero asistir" uses `rsvpUrl` if set, otherwise a prefilled WhatsApp message. Date formatting, the Google Calendar link and the `.ics` data-URL live in `src/lib/calendar.ts` (always `America/Lima`).

Everything else is an inline `const` array at the top of its own component: testimonials in `Testimonials.tsx`, career milestones in `Journey.tsx`, services and the tech-stack marquee in `ExpertiseStack.tsx`, nav links in `Navbar.tsx`. Hero/Statement copy is inline JSX. Edit them there — don't relocate them to `src/data/` unless asked.

### Blog, prerendering and SEO

- **Posts are Markdown files in `content/blog/`**; the filename is the slug. Front matter (Spanish keys: `titulo`, `descripcion`, `fecha`, `categoria`, optional `actualizado`, `whatsapp`, `borrador: si`) is validated by `blog/plugin.ts`, which fails the build when a field is missing. The how-to for the owner is `content/COMO-PUBLICAR.md`. Never rename a published file: it breaks the indexed URL.
- `blog/plugin.ts` (Vite plugin) exposes `virtual:blog/lista` (metadata only, used by the home) and `virtual:blog/articulos` (full HTML, build/SSR only: importing it from client code would ship every article to the browser). It also serves `/blog` in dev.
- `src/entry-server.ts` renders every page to HTML plus its `<head>` (canonical, OG, JSON-LD), `sitemap.xml` and `rss.xml`; `scripts/prerender.mjs` writes them. Blog pages (`src/blog/`) ship **no JavaScript**: no hooks or handlers there, and any shared component's CSS must be imported in `src/blog/styles.ts`.
- The home is prerendered too, so **components must not touch `window`/`document` while rendering**, only in effects. `main.tsx` uses `createRoot` (not hydration), so the prerendered markup never has to match. `useMediaQuery` returns `true` on the server, so the HTML holds the mobile version.
- Keyword focus: the home targets "páginas web en Arequipa"; each post answers one question and links to related posts. Don't add a second page for the home's keyword. Cite the source of any price or figure.

### Styling: a CSS-custom-property design system

`src/index.css` defines every token under `:root` (the "Voltage" system): raw colors (`--color-blue`, `--color-lime`, `--color-red`, `--color-ink*`, `--color-paper`) plus semantic aliases (`--color-primary` = lime, `--color-secondary` = blue glow, `--color-tertiary` = red), type scale (`--text-*`), spacing (`--space-*`), `--gutter` (screen-edge margin that the HUD grid and `.container` align to), radii and transitions. Fonts load via `@import` there: Archivo (variable width; use `font-stretch: 125%` for the wide grotesk display), Geist / Geist Mono, Instrument Serif (intro name, italic accents via `.serif-accent`), Sacramento (the script for the hero "hola" and the photo signature). Shared utilities: `.section-title`, `.serif-accent`, `.tag` (lime label), `.mono`, `.hud-grid` / `.hud-row` / `.hud-cross` (thin grid lines + "+" markers), `.underline-link`, `.sr-only`.

Each component has a sibling `.css` file it imports itself (e.g. `Hero.tsx` imports `./Hero.css`). Class names follow BEM off the component name (`works__card-title`). Use existing tokens instead of hard-coded values; most display sizes are fluid `clamp()` tokens, with per-component media queries only for layout changes.

Every section repeats the same skeleton:

```jsx
<section className="x section-padding" id="…" ref={sectionRef}>
  <div className="hud-grid" aria-hidden="true" />
  <div className="container">
    <TerminalHeading command="cat ~/x.md" />
    <h2 className="section-title" ref={titleRef}>Texto <span className="serif-accent">acento</span></h2>
    …
  </div>
</section>
```

`.hud-grid` draws the thin column lines; `.section-ghost` (giant outlined background word) is still available and used by Journey. FeaturedWorks is the exception: a full-viewport pinned stage, no `section-padding`.

### Animation: GSAP is the one motor

All scroll/reveal animation runs through **GSAP** (`gsap`, `ScrollTrigger`, `SplitText` — all free since 3.13, no Club membership needed). `src/lib/` holds the shared engine, ported and adapted from [midudev/spiderman-brand-new-day](https://github.com/midudev/spiderman-brand-new-day):

- `src/lib/gsap.ts` — registers the plugins once and exports `gsap`/`ScrollTrigger`/`SplitText` plus the shared helpers: `prefersReducedMotion()`; `revealOnScroll(targets, vars)` (fade/slide-in `gsap.from` wired to a `ScrollTrigger`, no-ops under reduced motion); `splitHeadingReveal(el, vars)` (splits a heading into words with `SplitText` and reveals them masked/staggered — reverts the split under reduced motion, so text never stays fragmented for screen readers); `initParallax()` (global `[data-parallax="<speed>"]` scan, replaces the old parallax hook); `initScrollProgress(el)` (writes `--progress` 0→1 as `el` crosses the viewport — drives the Journey timeline line).
- `src/lib/tilt.ts` — `tiltTrapezoidIn(el)`: a section/grid enters as a trapezoid (`clip-path` + `rotateX`) that flattens on scroll, via `ScrollTrigger` + `scrub`. Now only applied to `.journey__timeline`.
- `src/lib/dragScroll.ts` — `dragScroll(track)`: mouse-drag-to-scroll on a horizontally scrollable element (toggles an `is-dragging` class, restores `scroll-behavior: smooth` on release). Currently unused: the old Hero marquee was removed, and the stack marquee in ExpertiseStack is a pure CSS loop.
- `src/lib/loading.ts` — a tiny pub/sub (`markLoadingReady/Done`, `onLoadingReady/Done`, each returning an unsubscribe function) that lets independent components coordinate around the `Loading` overlay without prop-drilling.

`useTilt(max)` (`src/hooks/useTilt.ts`) and its `<Tilt>` wrapper (mouse-tracking 3D tilt via `--rx/--ry/--mx/--my`, styled by `.tilt*` in `index.css`) are kept but no component uses them after the redesign.

**On desktop, FeaturedWorks is a pure-CSS-3D drum (no WebGL).** One `ScrollTrigger` pins the section for `(n-1) × 0.75` viewports and only writes a target progress; a `gsap.ticker` callback lerps toward it and, each frame, places every `[data-card]` on a convex cylinder (`translateZ(-R) rotateY(θ) translateZ(R)`), sets `--dim` for side cards, shifts the floor grid (`--floor-x`) and sets `--bend`. Each card's image is split into 12 vertical `.works__slice` strips. The `12` is hardcoded in both the TSX `SLICES` constant and the CSS `100% / 12` and `/ -12` math, so change both together. CSS pushes each strip to `z = 4·bend·u²` with a matching `rotateY`, so the card surface curves, and curves more with scroll velocity. Strips overlap by 3px and map the image in exact px from `--cw` to avoid seams. Never put `filter` on the strips or on `.works__card`: it flattens the 3D or brings the seams back. Dimming lives as an inset box-shadow on the flat `.works__card-ui` layer, which sits at `translateZ(bend)` in front of the curved edges. Focusing a card scrolls the pin to it. Under reduced motion it renders as a flat grid (`.works--static`).

Every section follows the same GSAP wiring pattern — see `FeaturedWorks.tsx` or `Journey.tsx` for the fullest example: a `useGSAP(() => { ... }, { scope: sectionRef })` call that (a) reveals the heading via `splitHeadingReveal`, (b) reveals each repeating item (card/testimonial/timeline entry) via its own `revealOnScroll` call with `scrollTrigger: { trigger: item }` — one trigger *per item*, not one shared trigger with `stagger`, so each fires independently as it individually crosses the viewport (this matters most on tall lists like the Journey timeline). `useGSAP` (from `@gsap/react`) auto-reverts everything created inside it on unmount/StrictMode-remount — always return any extra manual cleanup (a `SplitText.revert()`, an `unsubscribe()`) from the callback rather than leaking it.

`Loading.tsx` is the huyml-style intro (~3.5s): a GSAP timeline where `CursorArrow` (a shared SVG "inflated" 3D pointer, also floating in the Hero) pushes a black panel right in three shoves while a 000→100 counter tracks it; then the red name's chars exit upward and the overlay's `clip-path` wipes up. `html.is-intro` blocks scrolling meanwhile, and a 6.5s safety timeout always force-finishes it. Like the old loader it never gates real content — `<main>` is mounted and in the DOM from the first render regardless (it's just visually covered for ~2.3s). It dispatches `loading:ready`/`loading:done` via `src/lib/loading.ts`; `Hero.tsx` is the one consumer: `.hero:not(.hero--ready) .hero__reveal` stays `visibility: hidden` until `onLoadingDone` adds `.hero--ready`, then a timeline reveals the title lines (SplitText), the "hola", the top columns and the arrow. The "hola" is an SVG `<text>` in Sacramento with a thick stroke and a lighting filter (diffuse + specular); the specular `fePointLight` follows the pointer. Under `prefers-reduced-motion`, `Loading` skips itself entirely and fires both events immediately so nothing downstream hangs waiting.

`CustomCursor` only mounts on fine-pointer devices without reduced-motion. It grows over `a, button, [data-cursor]` and turns into a labelled lens over `[data-cursor-label="…"]` — set that attribute to give an element a cursor caption.

**Reduced motion is checked in JS, not patched in CSS.** Every GSAP entry point above (`revealOnScroll`, `splitHeadingReveal`, `initParallax`, `Loading`, the FeaturedWorks drum, the Statement word scrub) calls `prefersReducedMotion()` itself and either no-ops or jumps straight to the end state — there's no longer a global CSS block force-resetting animation classes. The exceptions are pure-CSS `infinite` loops (TerminalHeading cursor, hero light beams, hero arrow float, stack marquee, Hud status dot), each gated in CSS via `@media (prefers-reduced-motion: no-preference)`.

`Hud.tsx` is the fixed bottom strip with `mix-blend-mode: difference`: Arequipa time via `Intl` (`America/Lima`), live pointer coordinates written straight to the DOM, and an availability link. `ScrollProgress` is now a vertical track on the right edge, driven by a `--p` var.

## Conventions

- Section components are default exports, one per file under `src/components/`, each importing its own sibling `.css`.
- The redesign is deliberately icon-light: socials are typographic rows/links (label + `↗`), not logos. `lucide-react` still types `Project.icon` in `src/data/projects.ts`; `react-icons` is only used for the WhatsApp logo.
- The Contact form has no backend: on submit it composes the message (type, name, idea) and opens WhatsApp.
- `<TerminalHeading command="cat ~/archivo.md" accent="primary|secondary|tertiary" />` is the section eyebrow: a mono uppercase prompt with the `$` in a colored square (lime / blue / red). Check the other sections' `accent` before picking one for a new section.
- Placeholders still to replace with real assets: `src/assets/profile.svg` (Statement portrait, square) and the SVG screenshots in `src/assets/projects/`.
