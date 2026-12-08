import { z } from "zod";

// Single source of truth for data shapes (docs/DATA_MODEL.md).

// Links are rendered as href, so only web links pass (no javascript:, data: and the like).
export const WebUrl = z.url({ protocol: /^https?$/ });

export const Source = z.object({
  title: z.string(),
  url: WebUrl,
  date: z.string().optional(),
});

const Meta = {
  sources: z.array(Source).min(1),
  verified: z.boolean(),
  // Why a record is still unverified: which fact has no official source yet.
  verify_note: z.string().optional(),
  last_checked: z.string(),
};

export const ProjectTypes = ["silicon_fab", "compound_fab", "osat_atmp", "display_fab", "packaging_substrate"] as const;
export const ProjectStatuses = ["approved", "under_construction", "pilot_production", "commercial_production"] as const;

const Claim = z.object({ says: z.string(), said_on: z.string(), source: Source });

export const ProjectSchema = z.object({
  id: z.string(),
  company: z.string(),
  partners: z.array(z.string()).default([]),
  type: z.enum(ProjectTypes),
  technology: z.string(),
  state: z.string(),
  city: z.string(),
  lat: z.number(),
  lng: z.number(),
  investment_cr: z.number().nullable(),
  approved_on: z.string().nullable(),
  status: z.enum(ProjectStatuses),
  // Dated events; `status` marks the event that moved the project to a new stage.
  history: z.array(z.object({ date: z.string(), event: z.string(), status: z.enum(ProjectStatuses).optional(), source: Source })).default([]),
  // What was promised when, next to the latest word on it.
  promises: z.array(z.object({ milestone: z.string(), original: Claim, latest: Claim.optional() })).default([]),
  ...Meta,
});

export const ForWhom = ["student", "startup", "msme", "large_company", "academic_institute", "researcher"] as const;

export const SchemeSchema = z.object({
  id: z.string(),
  name: z.string(),
  short_name: z.string(),
  run_by: z.string(),
  for_whom: z.array(z.enum(ForWhom)),
  summary: z.string(),
  what_you_get: z.array(z.string()),
  how_to_apply: z.string(),
  official_url: WebUrl,
  status: z.enum(["open", "closed", "announced", "unknown"]),
  watch_out: z.array(z.string()).default([]),
  ...Meta,
});

export const CallSchema = z.object({
  id: z.string(),
  title: z.string(),
  scheme_id: z.string(),
  run_by: z.string(),
  for_whom: z.array(z.enum(ForWhom)),
  status: z.enum(["open", "upcoming", "closed", "unknown"]),
  opens: z.string().nullable(),
  closes: z.string().nullable(), // null = no closing date published
  window_note: z.string(),
  apply_url: WebUrl,
  ...Meta,
});

export const ConflictSchema = z.object({
  id: z.string(),
  metric: z.string(),
  we_use: z.string(),
  why: z.string(),
  values: z.array(z.object({ value: z.string(), scope: z.string(), as_of: z.string(), source: Source })).min(2),
  last_checked: z.string(),
});

export const C2SListSchema = z.object({
  source: Source,
  last_checked: z.string(),
  note: z.string(),
  organisations: z.array(z.object({ name: z.string(), state: z.string(), kind: z.enum(["institution", "company"]) })),
});

export const QuestionSchema = z.object({
  id: z.string(),
  text: z.string(),
  type: z.enum(["single", "multi", "boolean"]),
  options: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
});

export const RuleSchema = z.object({
  scheme_id: z.string(),
  must: z.array(z.object({ question: z.string(), in: z.array(z.string()) })).default([]),
  boost: z.array(z.object({ question: z.string(), in: z.array(z.string()), reason: z.string() })).default([]),
  not_for_you_reason: z.string(),
});

export const EligibilitySchema = z.object({
  questions: z.array(QuestionSchema),
  rules: z.array(RuleSchema),
});

export const PathwaySchema = z.object({
  id: z.string(),
  title: z.string(),
  what_the_job_is: z.string(),
  core_skills: z.array(z.string()),
  free_resources: z.array(z.object({ title: z.string(), url: WebUrl })),
  government_programmes: z.array(z.string()),
  first_steps: z.array(z.string()),
  ...Meta,
});

export type SourceT = z.infer<typeof Source>;
export type Project = z.infer<typeof ProjectSchema>;
export type ProjectType = Project["type"];
export type ProjectStatus = Project["status"];
export type Scheme = z.infer<typeof SchemeSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type Rule = z.infer<typeof RuleSchema>;
export type Pathway = z.infer<typeof PathwaySchema>;
export type Call = z.infer<typeof CallSchema>;
export type Conflict = z.infer<typeof ConflictSchema>;
export type C2SOrg = z.infer<typeof C2SListSchema>["organisations"][number];
