# SiliconSetu: Data Model

All data is static JSON in `/data`. Every record must have `sources` and `verified`. Copy these as Zod schemas into `src/lib/schemas.ts`.

## Shared types

```ts
const Source = z.object({
  title: z.string(),                 // e.g. "PIB: Cabinet approves two more projects"
  url: z.string().url(),
  date: z.string().optional(),       // YYYY-MM-DD of the source
});

const Meta = {
  sources: z.array(Source).min(1),
  verified: z.boolean(),             // true only after checking an official source
  last_checked: z.string(),          // YYYY-MM-DD
};
```

## projects.json

```ts
const Project = z.object({
  id: z.string(),                    // kebab-case, unique
  company: z.string(),
  partners: z.array(z.string()).default([]),
  type: z.enum(["silicon_fab", "compound_fab", "osat_atmp", "display_fab", "packaging_substrate"]),
  technology: z.string(),            // short description
  state: z.string(),
  city: z.string(),
  lat: z.number(),                   // city-level is fine
  lng: z.number(),
  investment_cr: z.number().nullable(),   // INR crore, null if unknown
  approved_on: z.string().nullable(),     // YYYY-MM-DD
  status: z.enum(["approved", "under_construction", "pilot_production", "commercial_production"]),
  ...Meta,
});
```

## schemes.json

```ts
const Scheme = z.object({
  id: z.string(),
  name: z.string(),
  short_name: z.string(),
  run_by: z.string(),                // e.g. "MeitY / ISM", "C-DAC"
  for_whom: z.array(z.enum(["student", "startup", "msme", "large_company", "academic_institute", "researcher"])),
  summary: z.string(),               // 1–2 plain sentences
  what_you_get: z.array(z.string()),
  how_to_apply: z.string(),
  official_url: z.string().url(),
  status: z.enum(["open", "closed", "announced", "unknown"]),
  ...Meta,
});
```

## eligibility_rules.json

```ts
const Question = z.object({
  id: z.string(),
  text: z.string(),
  type: z.enum(["single", "multi", "boolean"]),
  options: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
});

const Rule = z.object({
  scheme_id: z.string(),
  // every condition must pass for "likely"; any failed "must" condition = "not for you"
  must: z.array(z.object({ question: z.string(), in: z.array(z.string()) })).default([]),
  // each passed "boost" adds to the score
  boost: z.array(z.object({ question: z.string(), in: z.array(z.string()), reason: z.string() })).default([]),
  not_for_you_reason: z.string(),
});
```

## pathways.json

```ts
const Pathway = z.object({
  id: z.string(),                    // "rtl-design", "verification", ...
  title: z.string(),
  what_the_job_is: z.string(),
  core_skills: z.array(z.string()),
  free_resources: z.array(z.object({ title: z.string(), url: z.string().url() })),
  government_programmes: z.array(z.string()),   // scheme ids
  first_steps: z.array(z.string()),             // 5 concrete steps
  ...Meta,
});
```

## Rules for contributors

- Never mark `verified: true` without an official source (ism.gov.in, pib.gov.in, meity.gov.in, chips-dli.gov.in, c2s / C-DAC sites).
- News articles are fine as extra sources but not enough alone for `verified: true`.
- Coordinates at city level are enough; never pin a private address.
