# SiliconSetu: Vibe-Coding Prompts

Paste these one at a time into your AI coding tool (Claude Code, Cursor, etc.) from the repo root. Copy the `/data` and `/docs` folders from this kit into the repo first, so the AI can read them.

---

## Prompt 1: Setup

```
Read docs/PRD.md, docs/ARCHITECTURE.md and docs/DATA_MODEL.md.
Set up a Next.js 15 App Router project with TypeScript and Tailwind, configured for static export (output: 'export').
Create src/lib/schemas.ts with Zod schemas exactly matching docs/DATA_MODEL.md, and src/lib/data.ts with typed loaders for every file in /data.
Create scripts/validate-data.ts that validates all /data files with those schemas and exits non-zero on failure. Add "validate" to package.json scripts.
Add .github/workflows/validate-and-build.yml that runs npm ci, npm run validate and npm run build on every push and PR.
Do not build any pages yet.
```

## Prompt 2: Layout

```
Build src/app/layout.tsx with a top nav (Map, Schemes, Check, Students, Search, About) and a footer that always shows:
"Unofficial project. Not affiliated with the Government of India. Verify details on ism.gov.in."
Design: white/slate background, one teal accent, clean and calm. No tricolour, emblems or government-style branding. Mobile-first.
Also create components SourceList.tsx (sources + last_checked) and VerifiedBadge.tsx (shows "Unverified" when verified is false).
```

## Prompt 3: Map

```
Read docs/PAGES.md (the /map and /projects/[id] sections).
Build src/components/Map/EcosystemMap.tsx using react-leaflet with OpenStreetMap tiles, loaded via next/dynamic with ssr: false.
One marker colour/icon per project type. Popups show company, type, city, status and a Details link.
Add MapFilters.tsx (type, state, status) and a sortable table of the filtered projects below the map.
Then build src/app/projects/[id]/page.tsx with generateStaticParams.
```

## Prompt 4: Schemes and students

```
Read docs/PAGES.md. Build /schemes, /schemes/[id], /students and /students/[track] using data/schemes.json and data/pathways.json.
Use SchemeCard and PathwayCard components. Every detail page shows SourceList and VerifiedBadge.
Use generateStaticParams for the dynamic routes.
```

## Prompt 5: Eligibility checker

```
Read docs/ELIGIBILITY_LOGIC.md and data/eligibility_rules.json.
Implement src/lib/eligibility.ts as a pure function evaluate(answers, rules, schemes) exactly as described.
Add Vitest and write the 5 test cases from the doc. Make them pass.
Then build /check: one question per step with a progress bar, back/next buttons, answers in React state only, and a results screen grouped Likely / Maybe / Not for you with reasons, links and the "not an official decision" line.
```

## Prompt 6: Search and home

```
Build src/lib/search.ts with a Fuse.js index over projects, schemes and pathways, and a /search page with results grouped by type.
Build the home page per docs/PAGES.md. All stats must be computed from /data, never hardcoded.
Build /about with the disclaimer, data sources and a link to CONTRIBUTING.md.
```

## Prompt 7: Polish

```
Run a Lighthouse-style review: fix accessibility issues (labels, contrast, alt text, keyboard navigation on the checker and map table), add metadata and an OG image, and make sure every page works well on a 375px-wide phone screen.
Then update README.md with a screenshot placeholder and the live URL placeholder.
```
