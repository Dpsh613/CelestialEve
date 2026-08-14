# CelestialEve — Redesign Roadmap

**Addendum (2026-08-14): Immersive Arrival Hero.** `HeroSlideshow` rebuilt as an
entrance experience: bone "doorway" curtain on first visit per session (homepage only),
pointer parallax + scroll dolly (scene grows as you enter, words lift away), staggered
line-mask headline reveal, atmosphere scrim + vignette + static grain, video-ready via
`hero.json` `video_ref`/`video_poster_ref` (dormant until footage exists). All
transforms/opacity only; everything disabled under prefers-reduced-motion; pointer
parallax is fine-pointer-only.

**Goal:** a visually appealing, fully responsive site with a unique warm experience.
**Not** a huge rebuild — preserve the working foundation, fix what's broken, and focus
effort on the moments visitors actually see and feel.

**Guiding principles** (from CLAUDE.md + docs):
- Sell the feeling before the room ("Where Every Stay Feels Like Home").
- Progressive, page-by-page work — no big-bang rewrite.
- Warm/earthy/cinematic tokens and serif/sans pairing already exist — build on them.
- Motion: slow, smooth, deliberate; always GPU-friendly; respect reduced motion.

---

## Phase 1 — Stabilize & Clean  *(unglamorous, but everything depends on it)*

> **Status: ✅ Completed 2026-08-14** (final compile check pending — tool outage at time of completion).
> Left open, needs user input: real address/phone/hours/socials/timezone confirmation
> (`data/business/contact.json`, `hours.json`, `social.json` still hold placeholders),
> legal VAT number, and CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL env vars for the contact form.

Nothing visual yet. Remove rot so later phases stand on solid ground.

**Tasks**
1. Rewrite `content/pages/privacy-policy.md` — currently renders another company's
   (GROVEside) legal content. Use `data/legal/privacy.json` controller info. **Highest priority — legal exposure.**
2. Fix broken user-facing links:
   - `data/components/discover.json` CTAs → `/experiences`, `/dining`, `/amenities`, `/gallery` (404s)
   - `data/components/faq.json` → `/menu`, `/spaces` (404s)
   - `data/components/banners.json` → `/meeting-spaces` (404)
   - `src/app/sitemap.ts` phantom routes (`/practical-info`, `/meeting-spaces`, `/business-events`, `/stay-the-night`)
3. Fix contact API (`src/app/api/contact/route.ts`): escape user input in email HTML
   (injection risk), move recipients/sender to env/config, use the loader instead of raw `fs`.
4. Delete dead code (~1,050 lines): `PreHeaderBar.jsx`, empty `ChatWindow.tsx`,
   commented-out `SpaceCard.tsx`, `FeatureGrid`, `ServicesGrid` + `ServiceCard`,
   `OnePriceConcept`, `WhatsIncludedSection`, `QuickNavBar`, `AccordionInfoCard`,
   `EventGalleryCarousel`, `InfoBlock`, `LightboxGallery` + `useLightbox`,
   `story.md`, `themes/layout.json`, and their orphaned loaders.
5. Repair corrupted/placeholder data:
   - `data/pages/story.json` — find-and-replace corruption, broken `cloudthinary` image URL
   - `data/business/contact.json` / `hours.json` / `social.json` / `config/site.config.json` — real info (⚠ needs user input: address, hours, socials, timezone)
   - `testimonials.json` duplicate entry; `rooms.json` currency inconsistency ("$" vs "USD")
   - GROVEside/Golden Crown strings in `seo.ts` fallbacks, robots, globals.css classes
6. Resolve the dual narrative: commit to the **resort/family getaway** voice
   (home/stay/events already tell it); retune story/services copy to match.

**Done when:** zero 404 internal links, no foreign-brand text anywhere, sitemap only lists real routes, contact form safe to deploy.

---

## Phase 2 — Design Foundation & Motion  *(one language, one motion stack)*

> **Status: ✅ Completed 2026-08-14.** Token system rebuilt around the warm experience:
> bone page ground, raised white panels, tint/inset section surfaces, warm grays,
> brass (decorative) + terracotta (interactive) accents — mirrored in `themes/tokens.json`.
> GSAP dropped (framer-motion + Lenis only); Lenis leak fixed + reduced-motion aware;
> native scrollbars restored (FloatingScrollbar removed); shared icon registry (`src/lib/icons.tsx`);
> CTAs converged on CTAButton; hardcoded hex/palette classes swept across ~30 files.
> Pending: `npm uninstall gsap @gsap/react` + build verification (tool outage).

Make every surface consistent before redesigning any page.

**Tasks**
1. Consolidate animation: standardize on **framer-motion** (`SectionReveal` as the only
   reveal wrapper; fold `GsapReveal` usages into it). Drop GSAP + `@gsap/react`.
2. Decide Lenis: keep → fix the ticker-removal leak, route programmatic scrolls through
   `lenis.scrollTo`, disable under `prefers-reduced-motion`; or drop → native scroll.
3. Token reconciliation: fix `themes/tokens.json` drift (lost white surface), remove
   hardcoded hex across ~20 files, strip `RoomCard` glassmorphism + cheap gradients.
4. Shared utilities: one icon-map util (replaces 3+ per-card dictionaries),
   converge all CTAs on `CTAButton`, adopt `SectionWrapper` as the standard section shell.
5. Warm-experience motion pass: page-entrance choreography per animation-system.md
   (background → heading → content → nav), refined hover feedback (underline, image drift).

**Done when:** one reveal component, one button component, zero hardcoded brand hex, entrance sequence feels intentional on every page.

---

## Phase 3 — Page Experience  *(the visible transformation)*

> **Status: ✅ Completed 2026-08-14.** Static diagnosis passed: no dangling imports, all loaders
> exist, RoomData/SpaceData/StayPageData types satisfied, gallery unused-import fixed.
> Three dead files remain to delete (`discover/DiscoverHeader.tsx`, `feature/FeatureHeader.tsx`,
> `feature/FeatureFooter.tsx` — unimported, build-safe). **Runtime verification (dev server /
> build) still pending** — Bash tool outage prevented execution; run `npm run build` or
> `npm run dev` and check http://localhost:3000 before Phase 4.
> Homepage recomposed: hero → intro → story teaser → discover editorial chapters →
> stay preview → typographic "why" band → testimonials → values strip → FAQ; card grids
> and card components gone (DiscoverCard/FeatureCard/discover//feature/ deleted).
> Hero: single scrim, ref-based progress, reduced-motion-aware autoplay, split-hack removed.
> /stay: Shared Spaces + Availability close added. **New /gallery route** (filterable mosaic
> aggregated from real imagery) wired into nav + sitemap + discover CTA.

Work page-by-page, homepage first (biggest emotional payoff).

**Tasks**
1. **Home** — collapse the four consecutive card grids (Discover/Features/Testimonials/Values)
   into 1–2 editorial compositions: full-bleed imagery, asymmetry, large type, whitespace.
   Add a Property/Story chapter and an Accommodation Preview moment per site-architecture.md.
2. **Hero** — refine the slideshow: single elegant scrim instead of three stacked gradients,
   fix brittle `getElementById` progress bars, pause autoplay under reduced motion.
3. **`/stay`** — restore Shared Spaces (data in `spaces.json` is waiting), add the
   Availability/CTA close, fix shape mismatches with `SpaceData`.
4. **`/events`** — replace the hand-rolled hero with the shared hero pattern, tokenize
   colors, light restructure (one Weddings/celebration + one corporate/retreat band is
   enough — no deep sub-pages).
5. **Gallery** — new, deliberately simple page (Hero + Property/Rooms/Experiences/Events
   filter). Reuse `LightboxGallery`'s a11y pattern. Discover CTAs already point here.
6. **Contact** — de-hardcode (maps embed → data, microcopy → data), remove `as any`,
   clean up conflicting duplicate classes.
7. **`/our-story`** — keep, tighten the narrative to the chosen voice.

**Done when:** each page feels cinematic and warm — not like a card catalog; all internal links resolve.

---

## Phase 4 — Responsive & Mobile  *(a designed experience, not a squeezed desktop)*

> **Status: ✅ Completed 2026-08-14** (build verification pending — tool outage).
> Body `overflow-x: clip` guard added (keeps sticky working); no unguarded negative
> margins or >100vw elements found. Type-scale fixes: PreFooterCTA heading now
> 32→42px responsive; our-story h1 was backwards (46 mobile / 42 desktop) → 34/42.
> Testimonials: cards 78vw on mobile (peek scroll), real card-width scroll math,
> 36px dot tap targets + fixed aria. Gallery tabs got 8px vertical tap padding.
> MobileNavOverlay verified (Escape, focus + scroll lock, reduced motion).
> Pending: delete 3 leftover dead files + `npm run build`.

**Tasks**
1. Mobile navigation polish (MobileNavOverlay is already strong — verify on real devices).
2. Kill any horizontal overflow from scroll-snap/carousel sections.
3. Type/spacing scale-down review at tablet + mobile breakpoints per responsive-behaviour.md.
4. Simplify complex desktop interactions on touch (hover-dependent reveals get tap/fallback states).

**Done when:** clean at 360px / 768px / 1280px+ widths, no accidental overflow, touch interactions feel native.

---

## Phase 5 — Polish & Launch  *(the last 10% that makes it feel premium)*

**Tasks**
1. Full reduced-motion audit (Lenis, slideshow autoplay, GSAP leftovers gone).
2. Image performance: Cloudinary sizing `deviceSizes` sanity check, lazy-loading below the fold, LCP check on hero.
3. Accessibility pass: focus states, contrast on warm palette, hidden-scrollbar decision
   (currently `scrollbar-width: none` globally — reconsider), `not-found.tsx` layout drift fix.
4. Email delivery: wire the real provider (Resend key is already in env; Mailchimp code exists)
   or remove the forms until ready — no silent console-stub submissions.
5. Final QA sweep: metadata per page, favicon/OG cards, cross-browser, forms, 404 page.

**Done when:** Lighthouse-ish sanity (perf/a11y) is respectable, forms actually send, everything verified working.

---

## Out of scope (deliberately)

- Weddings/Meetings/Retreats/Corporate as separate deep sections — one elegant events page covers it
- `practical.json` / `hours.json` data layers — keep stored, build only if content demands it
- `themes/` as a live token source — stays documentation-only
- Blog/news/extras — not needed for the warm showcase experience

---

## Dependencies / user input needed

| Needed for | Item |
|---|---|
| Phase 1 (data) | Real address, phone, email, hours, social URLs, timezone |
| Phase 1 (legal) | Confirmed privacy/controller details for the policy rewrite |
| Phase 5 (email) | Chosen provider + API keys (Resend or Mailchimp) |

## Sizing (rough)

| Phase | Relative effort |
|---|---|
| 1 — Stabilize & Clean | M (mostly mechanical) |
| 2 — Foundation & Motion | M |
| 3 — Page Experience | L (the bulk of design work) |
| 4 — Responsive | S–M |
| 5 — Polish & Launch | S–M |
