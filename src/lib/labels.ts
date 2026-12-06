import type { ProjectStatus, ProjectType, Scheme } from "./schemas";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"; // set when the site is hosted
export const REPO_URL = "https://github.com/svpg10/SiliconSetu";

export const TYPE_LABEL: Record<ProjectType, string> = {
  silicon_fab: "Silicon fab",
  compound_fab: "Compound semiconductor fab",
  osat_atmp: "OSAT / ATMP",
  display_fab: "Display fab",
  packaging_substrate: "Packaging substrate",
};

export const TYPE_COLOR: Record<ProjectType, string> = {
  silicon_fab: "#0f766e",
  compound_fab: "#b45309",
  osat_atmp: "#be123c",
  display_fab: "#0369a1",
  packaging_substrate: "#334155",
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  approved: "Approved",
  under_construction: "Under construction",
  pilot_production: "Pilot production",
  commercial_production: "Commercial production",
};

export const SCHEME_STATUS_LABEL: Record<Scheme["status"], string> = {
  open: "Open",
  closed: "Closed",
  announced: "Announced",
  unknown: "Status unknown",
};

export const FOR_WHOM_LABEL: Record<Scheme["for_whom"][number], string> = {
  student: "Students",
  startup: "Startups",
  msme: "MSMEs",
  large_company: "Large companies",
  academic_institute: "Academic institutes",
  researcher: "Researchers",
};

export const formatCr = (cr: number | null) => (cr == null ? "Not yet confirmed" : `₹${cr.toLocaleString("en-IN")} crore`);

/** Dates in the data can be YYYY, YYYY-MM or YYYY-MM-DD; show only the precision the source gave. */
export const formatDate = (d: string | null) => {
  if (!d) return "Not yet confirmed";
  if (/^\d{4}$/.test(d)) return d;
  const [y, m, day] = d.split("-").map(Number);
  const opts: Intl.DateTimeFormatOptions = { month: "long", year: "numeric", timeZone: "UTC", ...(day ? { day: "numeric" } : {}) };
  return new Date(Date.UTC(y, m - 1, day || 1)).toLocaleDateString("en-IN", opts);
};

export const CALL_STATUS_LABEL = { open: "Open now", upcoming: "Coming", closed: "Closed", unknown: "Status unclear" } as const;

/** Data still carries "TODO" notes for contributors; show them as a plain "to confirm" marker. */
export const isTodo = (s: string) => s.includes("TODO");
