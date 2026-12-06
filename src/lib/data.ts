import { z } from "zod";
import projectsJson from "@data/projects.json";
import schemesJson from "@data/schemes.json";
import eligibilityJson from "@data/eligibility_rules.json";
import pathwaysJson from "@data/pathways.json";
import callsJson from "@data/calls.json";
import conflictsJson from "@data/conflicts.json";
import c2sJson from "@data/c2s_institutes.json";
import { C2SListSchema, CallSchema, ConflictSchema, EligibilitySchema, PathwaySchema, ProjectSchema, SchemeSchema } from "./schemas";

// Parsing here means a bad data file fails the build, not just `npm run validate`.
export const projects = z.array(ProjectSchema).parse(projectsJson);
export const schemes = z.array(SchemeSchema).parse(schemesJson);
export const eligibility = EligibilitySchema.parse(eligibilityJson);
export const pathways = z.array(PathwaySchema).parse(pathwaysJson);
export const calls = z.array(CallSchema).parse(callsJson);
export const conflicts = z.array(ConflictSchema).parse(conflictsJson);
export const c2s = C2SListSchema.parse(c2sJson);

/** Every dated project event, newest first: feeds /updates and /feed.xml. */
export const updates = projects
  .flatMap((p) => p.history.map((h) => ({ ...h, project: p })))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getProject = (id: string) => projects.find((p) => p.id === id);
export const getScheme = (id: string) => schemes.find((s) => s.id === id);
export const getPathway = (id: string) => pathways.find((p) => p.id === id);

/** Problems a schema can't see: duplicate ids and references to ids that don't exist. */
export function crossCheck(): string[] {
  const errors: string[] = [];
  const dupes = (name: string, ids: string[]) =>
    ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => errors.push(`${name}: duplicate id "${id}"`));
  dupes("projects", projects.map((p) => p.id));
  dupes("schemes", schemes.map((s) => s.id));
  dupes("pathways", pathways.map((p) => p.id));
  dupes("calls", calls.map((c) => c.id));
  dupes("conflicts", conflicts.map((c) => c.id));

  const schemeIds = new Set(schemes.map((s) => s.id));
  const questionIds = new Set(eligibility.questions.map((q) => q.id));
  for (const r of eligibility.rules) {
    if (!schemeIds.has(r.scheme_id)) errors.push(`eligibility_rules: unknown scheme "${r.scheme_id}"`);
    for (const c of [...r.must, ...r.boost])
      if (!questionIds.has(c.question)) errors.push(`eligibility_rules (${r.scheme_id}): unknown question "${c.question}"`);
  }
  for (const c of calls) if (!schemeIds.has(c.scheme_id)) errors.push(`calls (${c.id}): unknown scheme "${c.scheme_id}"`);
  for (const p of projects) {
    const last = p.history.filter((h) => h.status).at(-1);
    if (last && last.status !== p.status) errors.push(`projects (${p.id}): status "${p.status}" but latest history stage is "${last.status}"`);
  }
  for (const p of pathways)
    for (const g of p.government_programmes)
      if (!schemeIds.has(g)) errors.push(`pathways (${p.id}): unknown scheme "${g}"`);
  return errors;
}
