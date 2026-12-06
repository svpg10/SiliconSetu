# Contributing to SiliconSetu

Thanks for helping keep India's chip ecosystem map accurate.

## Fixing or adding data

1. Edit the right file in `/data` (`projects.json`, `schemes.json`, `pathways.json`).
2. Every record needs at least one entry in `sources` with a working URL.
3. Set `verified: true` **only** if one of the sources is official (ism.gov.in, pib.gov.in, meity.gov.in, or the scheme's own portal).
4. Update `last_checked` to today's date (YYYY-MM-DD).
5. Run `npm run validate` before opening a pull request.

## Code changes

- Keep pages static. No backend, no tracking.
- Follow the existing component style.
- Add a test if you touch `src/lib/eligibility.ts`.

## Ground rules

- No government logos or official-looking branding.
- No personal data, ever.
- Be kind in reviews.
