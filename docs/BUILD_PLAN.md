# SiliconSetu: Build Plan

## Phase 0: Data first (most important)
- [ ] Verify all 12 entries in `data/projects.json` against PIB releases and ism.gov.in; fill `investment_cr`, `approved_on`, `status`, exact city; set `verified: true` only when confirmed
- [ ] Fix the `TODO` items in `data/schemes.json` (DLI incentive %, caps, official portal links, C2S site, ChipIN URL)
- [ ] Add free resources to the packaging/OSAT pathway

## Phase 1: Skeleton
- [ ] `npx create-next-app@latest siliconsetu --ts --tailwind --app`
- [ ] Add Zod schemas (`src/lib/schemas.ts`) and loaders (`src/lib/data.ts`)
- [ ] `scripts/validate-data.ts` + GitHub Action that runs it on every PR
- [ ] Layout: nav + footer disclaimer

## Phase 2: Core pages
- [ ] Map page (react-leaflet, dynamic import, filters, table below)
- [ ] Project detail page
- [ ] Schemes list + detail pages
- [ ] Students list + track pages

## Phase 3: Checker + search
- [ ] `src/lib/eligibility.ts` + Vitest tests (5 cases in ELIGIBILITY_LOGIC.md)
- [ ] Checker UI (one question per step, results screen)
- [ ] Fuse.js search page

## Phase 4: Polish and ship
- [ ] Home page with computed stats
- [ ] About page + CONTRIBUTING.md
- [ ] Lighthouse 90+ (performance + accessibility)
- [ ] OG image for link previews
- [ ] Host the static site, add the live link to the README and to the svpg10 profile
- [x] Screenshot in the README

## Phase 5: Later
- [ ] Design centres layer on the map
- [ ] Timeline page
- [ ] Telugu / Tamil / Hindi
- [ ] "What changed" page from data git history
