# SiliconSetu: Page Specs

Every page has: the top nav (Map · Schemes · Check · Students · Search · About) and the footer disclaimer ("Unofficial. Not affiliated with the Government of India. Verify on ism.gov.in.").

## `/` Home
- Hero: "India's chip ecosystem, in one place." + search box.
- Stat strip, computed from `/data` (never hardcoded): number of approved projects, states covered, schemes tracked.
- 4 entry cards: Explore the map · Understand the schemes · Check what you qualify for · Start a chip career.
- "Recently added / updated" list (5 latest `last_checked`).

## `/map` Ecosystem Map
- Full-width Leaflet map centred on India (lat 22.5, lng 80, zoom 5).
- One marker icon + colour per `type`.
- Left panel (bottom sheet on mobile): filters for type, state and status, plus a count of results.
- Marker click → popup with company, type, city, status, and a "Details" link to `/projects/[id]`.
- Below the map: the same data as a sortable table (for accessibility and for people who prefer lists).

## `/projects/[id]`
- Company, partners, type, technology, location, investment, approved date, status.
- Small map with just this marker.
- SourceList + VerifiedBadge + last checked.

## `/schemes`
- Grid of SchemeCards: name, run by, who it's for (chips), 1-line summary, status badge.
- Filter by "for whom".

## `/schemes/[id]`
- Summary, what you get, how to apply, official link button, status.
- "Not sure if this is for you?" → link to `/check`.
- SourceList.

## `/check` Eligibility Checker
- One question per screen with a progress bar (5 steps).
- Back / Next; answers held in React state only.
- Results screen: grouped Likely / Maybe / Not for you, with reasons and links (see ELIGIBILITY_LOGIC.md).
- "Start over" button.

## `/students`
- Intro: "How do I get into the chip industry in India?"
- Grid of PathwayCards (RTL, Verification, Physical Design, Packaging/OSAT).

## `/students/[track]`
- What the job is · Core skills (chips) · First 5 steps (numbered) · Free resources · Government programmes (linked scheme cards).

## `/search`
- Fuse.js across projects, schemes and pathways. Results grouped by type.

## `/about`
- Why this exists, full disclaimer, data sources, how to contribute (link to CONTRIBUTING.md and GitHub).

## Design notes
- Calm, trustworthy look: white / slate background, one accent colour (e.g. teal). **No tricolour, Ashoka emblem or government-style branding**, so it can't be mistaken for an official site.
- Mobile first. Most students will open it on a phone.
- Unverified records always show a small "Unverified" badge.
