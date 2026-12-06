import Fuse from "fuse.js";
import type { C2SOrg, Call, Pathway, Project, Scheme } from "./schemas";
import { STATUS_LABEL, TYPE_LABEL } from "./labels";

export type Kind = "project" | "scheme" | "call" | "pathway" | "college";
export type SearchItem = { kind: Kind; id: string; title: string; subtitle: string; text: string; href: string };

/** Flattens all records into plain objects (built on the server, passed to the client). */
export function buildItems(projects: Project[], schemes: Scheme[], pathways: Pathway[], calls: Call[], orgs: C2SOrg[]): SearchItem[] {
  return [
    ...projects.map((p) => ({
      kind: "project" as const,
      id: p.id,
      title: p.company,
      subtitle: `${TYPE_LABEL[p.type]} · ${p.state} · ${STATUS_LABEL[p.status]}`,
      text: [p.technology, p.city, p.state, ...p.partners, TYPE_LABEL[p.type]].join(" "),
      href: `/projects/${p.id}`,
    })),
    ...schemes.map((s) => ({
      kind: "scheme" as const,
      id: s.id,
      title: s.name,
      subtitle: s.run_by,
      text: [s.short_name, s.summary, ...s.what_you_get].join(" "),
      href: `/schemes/${s.id}`,
    })),
    ...pathways.map((p) => ({
      kind: "pathway" as const,
      id: p.id,
      title: p.title,
      subtitle: "Student pathway",
      text: [p.what_the_job_is, ...p.core_skills].join(" "),
      href: `/students/${p.id}`,
    })),
    ...calls.map((c) => ({
      kind: "call" as const,
      id: c.id,
      title: c.title,
      subtitle: `${c.run_by} · ${c.status === "open" ? "open now" : c.status}`,
      text: c.window_note,
      href: "/calls",
    })),
    ...orgs.map((o) => ({
      kind: "college" as const,
      id: o.name,
      title: o.name,
      subtitle: `On the C2S list · ${o.state}`,
      text: o.state,
      href: `/students/colleges?q=${encodeURIComponent(o.name)}`,
    })),
  ];
}

export const makeIndex = (items: SearchItem[]) =>
  new Fuse(items, {
    keys: [{ name: "title", weight: 3 }, { name: "subtitle", weight: 1.5 }, { name: "text", weight: 1 }],
    threshold: 0.3,
    ignoreLocation: true,
  });

/** Exact (case-insensitive) matches win; fuzzy results are only a fallback for typos, so "micron" doesn't also return "Semicon". */
export function searchItems(index: Fuse<SearchItem>, q: string): SearchItem[] {
  const all = index.search(q).map((r) => r.item);
  const needle = q.toLowerCase();
  const exact = all.filter((i) => `${i.title} ${i.subtitle} ${i.text}`.toLowerCase().includes(needle));
  return exact.length ? exact : all;
}
