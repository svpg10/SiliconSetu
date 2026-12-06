# SiliconSetu

**An independent, open-source guide to India's semiconductor ecosystem, for students and early-stage startups.**

It shows where the approved fabs and packaging units are, which government schemes exist, what you can apply to right now, and how a student gets into the chip industry. Every fact links to its official source.

[![Checks](https://github.com/svpg10/SiliconSetu/actions/workflows/validate-and-build.yml/badge.svg?branch=main)](https://github.com/svpg10/SiliconSetu/actions/workflows/validate-and-build.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> **Not a Government of India website.** SiliconSetu is not affiliated with or endorsed by MeitY or the India Semiconductor Mission (ISM). Always confirm details on [ism.gov.in](https://www.ism.gov.in) before you act on them.

![SiliconSetu home page](docs/screenshot.png)

## Contents

- [Why it exists](#why-it-exists)
- [What you can do](#what-you-can-do)
- [Quick start](#quick-start)
- [How the data stays accurate](#how-the-data-stays-accurate)
- [Project structure](#project-structure)
- [Status and limits](#status-and-limits)
- [Contributing](#contributing)
- [License](#license)

## Why it exists

Facts about India's chip programme are scattered across PIB press releases, gazette PDFs and five separate government portals. A student or a two-person startup cannot easily tell what exists, what is open, or whether they qualify. SiliconSetu puts it in one place, in plain language, and shows its sources.

## What you can do

| Page | What it answers |
|---|---|
| Map | Where are the 12 approved fabs and packaging units, and what stage is each at? |
| Schemes | What do Semicon 1.0, Semicon 2.0, DLI, C2S and ChipIN offer, and what should I watch out for? |
| Calls | What can I apply to now, and is there a published closing date? |
| Check | Which schemes might fit me? Five questions, answered in the browser, nothing sent anywhere. |
| Students | Step-by-step routes into the industry: courses, EDA access, labs and internships. |
| Is my college in C2S? | A searchable copy of the official C2S institute list. |
| Numbers that disagree | Figures where official sources differ, side by side, with what each one counts. |
| Updates | Every dated milestone, newest first, also as an RSS feed at `/feed.xml`. |
| Open data | All data as JSON and CSV downloads at `/open-data`. |

![Map of approved projects](docs/screenshot-map.png)

## Quick start

You need [Node.js](https://nodejs.org) 22 or later.

```bash
git clone https://github.com/svpg10/SiliconSetu.git
cd SiliconSetu
npm install
npm run dev        # open http://localhost:3000
```

Other commands:

| Command | What it does |
|---|---|
| `npm run validate` | Checks every file in `data/` against the schemas |
| `npm test` | Runs the eligibility checker tests (Vitest) |
| `npm run build` | Builds the static site into `out/` |

The site is static, so `out/` can be served by any static host. Set `NEXT_PUBLIC_SITE_URL` to the site's address before building, so the RSS feed and link previews use it.

## How the data stays accurate

- All data lives in [`data/`](data) as JSON: projects, schemes, calls, conflicts, C2S institutes, pathways and eligibility rules.
- Every record lists its `sources` and a `last_checked` date.
- A record is marked `verified` only when an official source confirms it: pib.gov.in, ism.gov.in, pmindia.gov.in, chips-dli.gov.in, c2s.gov.in or nielit.gov.in. News reports can add context but never verify.
- When official figures disagree, the site does not pick one silently. It lists them in [`data/conflicts.json`](data/conflicts.json) and says which one it uses and why.
- Student pathways are editorial guides, written from official programme pages, and are labelled that way.
- GitHub Actions runs the schema check, the tests and the build on every push and pull request.

The full schema is in [`docs/DATA_MODEL.md`](docs/DATA_MODEL.md).

## Project structure

```
data/             JSON data, one file per type
docs/             product, architecture, data model and page specs
scripts/          data validation script
src/app/          pages (Next.js App Router)
src/components/   shared UI
src/lib/          schemas, labels, eligibility logic, search
```

Built with Next.js 15 (static export), TypeScript, Tailwind CSS, react-leaflet with OpenStreetMap, Fuse.js and Zod. No backend, no database, no tracking.

More detail: [architecture](docs/ARCHITECTURE.md), [pages](docs/PAGES.md), [eligibility rules](docs/ELIGIBILITY_LOGIC.md).

## Status and limits

- Data was last checked on 6 December 2026. Government pages change; open an issue if something is out of date.
- The eligibility checker gives a short list with reasons, not a decision. Only the scheme's own portal can confirm eligibility.
- Project locations are city-level, not exact sites.
- The site is not hosted yet.

## Contributing

Corrections are the most useful contribution: a wrong date, a broken link, a newer official source. See [CONTRIBUTING.md](CONTRIBUTING.md) for the rules, then run `npm run validate` before opening a pull request.

## License

The code is under the [MIT License](LICENSE). The data is compiled from public government sources, listed in each record's `sources`.

Made by [SVPG](https://github.com/svpg10).
