# SiliconSetu: Product Requirements

## 1. Problem

India's semiconductor push (ISM, Semicon 1.0, Semicon 2.0, DLI, C2S, ChipIN) is large and moving fast, but the information is scattered:

- Project approvals are announced one PIB press release at a time.
- Scheme rules sit in PDFs written for officials, not students or founders.
- Student programmes (VLSI labs, EDA tool access, training) are on separate sites.

As a result, students don't know how to get in, and small startups don't know what support they could apply for.

## 2. Users

| User | Main question | What they need |
|---|---|---|
| ECE / VLSI student | "How do I get into chip design in India?" | Pathways, programmes, free tools, companies near them |
| Early-stage startup / MSME founder | "Is there government support for my chip design idea?" | Scheme cards + eligibility checker |
| Curious public / journalist | "What has India actually built so far?" | Map + project list with status |
| Teacher / college placement cell | "What can I point my students to?" | Shareable pathway pages |

## 3. Goals

1. Show every approved ISM manufacturing project on one map with status and source.
2. Explain each scheme in plain language in under 1 minute of reading.
3. Let a founder find likely-relevant schemes in under 2 minutes.
4. Give a student a clear "first 5 steps" into the industry.

## 4. Non-goals

- Not an application portal. We never collect applications or documents.
- Not legal or financial advice. The checker says "you may qualify", never "you qualify".
- Not an official site. No government logos, emblems or official-looking branding.

## 5. Features

### 5.1 Ecosystem Map (MVP)
- Markers for each approved project (fab, compound fab, OSAT/ATMP, display) and major design centres.
- Filter by type, state and status.
- Click a marker to see a card: company, type, location, investment, technology, status, sources.

### 5.2 Scheme Explorer (MVP)
- One card per scheme: what it is, who it's for, what you get, how to apply, official link.
- "Last checked" date on each card.

### 5.3 Eligibility Checker (MVP)
- 5–7 questions (entity type, stage, domain, revenue, team, need).
- Output: list of schemes ranked "likely relevant / maybe / not for you", each with the reason and official link.
- Rules defined in `docs/ELIGIBILITY_LOGIC.md` and `data/eligibility_rules.json`.

### 5.4 Student Pathways (MVP)
- Tracks: RTL design, verification, physical design, analog, packaging/OSAT, fab/process.
- Each track: what the job is, skills, free resources, government programmes, companies to watch.

### 5.5 Search (MVP)
- Fuse.js fuzzy search across projects, schemes and pathways.

### 5.6 Later (phase 2)
- Timeline of approvals and milestones.
- "What changed" changelog page built from git history of `/data`.
- Telugu / Tamil / Hindi translations.
- Simple stats page (projects by state, by type, total investment).

## 6. Trust and safety rules

- Every record shows at least one source link.
- Records not yet checked against an official source show an "Unverified" badge.
- Persistent footer disclaimer: unofficial, verify on ism.gov.in.
- No personal data collected. Eligibility answers stay in the browser.

## 7. Success metrics

- 100% of displayed records have a source.
- Lighthouse performance and accessibility scores of 90+.
- At least 3 outside contributors fixing or adding data through pull requests.
