# SiliconSetu: Architecture

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15 (App Router), static export | Fast, free hosting, good SEO |
| Language | TypeScript | Catches data-shape bugs |
| Styling | Tailwind CSS | Quick, consistent UI |
| Map | react-leaflet + OpenStreetMap tiles | Free, no API key |
| Search | Fuse.js | Client-side fuzzy search, no backend |
| Data | Static JSON in `/data`, validated with Zod | Easy for contributors to edit via PR |
| Hosting | Any static host (not hosted yet) | Free |
| CI | GitHub Actions: validate JSON + build | Stops broken data from merging |

No backend and no database. Everything is static, so it's free to host and hard to break.

## File structure

```
siliconsetu/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .github/
│   └── workflows/
│       └── validate-and-build.yml   # zod-validate /data, then next build
├── data/
│   ├── projects.json                # fabs, OSAT/ATMP, compound, display
│   ├── design_centres.json          # optional, phase 1.5
│   ├── schemes.json                 # Semicon 1.0/2.0, DLI, C2S, ChipIN
│   ├── eligibility_rules.json       # questions + rules for the checker
│   └── pathways.json                # student career tracks
├── docs/                            # this kit
├── public/
│   ├── og-image.png
│   └── icons/                       # marker icons per project type
├── scripts/
│   └── validate-data.ts             # runs zod schemas over /data
└── src/
    ├── app/
    │   ├── layout.tsx               # nav + footer disclaimer
    │   ├── page.tsx                 # home: hero, stats, entry cards
    │   ├── map/page.tsx             # ecosystem map
    │   ├── schemes/page.tsx         # scheme list
    │   ├── schemes/[id]/page.tsx    # scheme detail
    │   ├── check/page.tsx           # eligibility checker
    │   ├── students/page.tsx        # pathways overview
    │   ├── students/[track]/page.tsx
    │   ├── projects/[id]/page.tsx   # project detail
    │   ├── search/page.tsx
    │   └── about/page.tsx           # disclaimer, sources, how to contribute
    ├── components/
    │   ├── Map/EcosystemMap.tsx     # client component (dynamic import, ssr: false)
    │   ├── Map/MapFilters.tsx
    │   ├── ProjectCard.tsx
    │   ├── SchemeCard.tsx
    │   ├── PathwayCard.tsx
    │   ├── Checker/Question.tsx
    │   ├── Checker/Results.tsx
    │   ├── SourceList.tsx           # renders sources + "last checked"
    │   ├── VerifiedBadge.tsx
    │   ├── SearchBox.tsx
    │   └── Disclaimer.tsx
    └── lib/
        ├── schemas.ts               # zod schemas (single source of truth for types)
        ├── data.ts                  # typed loaders for /data
        ├── eligibility.ts           # pure function: answers -> ranked schemes
        └── search.ts                # Fuse.js index
```

## Key decisions

- **Leaflet must be client-only.** Load `EcosystemMap` with `dynamic(() => import(...), { ssr: false })`.
- **Types come from Zod.** `type Project = z.infer<typeof ProjectSchema>` so data and UI can't drift apart.
- **Eligibility is a pure function.** `evaluate(answers, rules, schemes)` is easy to unit-test.
- **Static export.** `output: 'export'` in `next.config.ts` means it also works on GitHub Pages.
