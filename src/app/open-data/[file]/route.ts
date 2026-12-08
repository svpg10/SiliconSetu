import { c2s, calls, conflicts, eligibility, pathways, projects, schemes } from "@/lib/data";
import { STATUS_LABEL, TYPE_LABEL } from "@/lib/labels";

export const dynamic = "force-static";
export const dynamicParams = false;

const csvCell = (v: unknown) => {
  // A text cell starting with = + - @ tab or CR runs as a formula in spreadsheets, so prefix ' to keep it text.
  const s = v == null ? "" : typeof v === "string" && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (rows: Record<string, unknown>[]) => [Object.keys(rows[0]), ...rows.map(Object.values)].map((r) => r.map(csvCell).join(",")).join("\n") + "\n";

const files: Record<string, () => [string, string]> = {
  "projects.json": () => [JSON.stringify(projects, null, 2), "application/json"],
  "schemes.json": () => [JSON.stringify(schemes, null, 2), "application/json"],
  "calls.json": () => [JSON.stringify(calls, null, 2), "application/json"],
  "conflicts.json": () => [JSON.stringify(conflicts, null, 2), "application/json"],
  "pathways.json": () => [JSON.stringify(pathways, null, 2), "application/json"],
  "eligibility_rules.json": () => [JSON.stringify(eligibility, null, 2), "application/json"],
  "c2s_institutes.json": () => [JSON.stringify(c2s, null, 2), "application/json"],
  "projects.csv": () => [
    csv(projects.map((p) => ({
      id: p.id, company: p.company, partners: p.partners.join("; "), type: TYPE_LABEL[p.type], technology: p.technology,
      state: p.state, city: p.city, lat: p.lat, lng: p.lng, investment_cr: p.investment_cr, approved_on: p.approved_on,
      status: STATUS_LABEL[p.status], verified: p.verified, last_checked: p.last_checked, sources: p.sources.map((s) => s.url).join(" "),
    }))),
    "text/csv; charset=utf-8",
  ],
  "c2s_institutes.csv": () => [csv(c2s.organisations), "text/csv; charset=utf-8"],
};

const FILES = Object.keys(files);
export const generateStaticParams = () => FILES.map((file) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const make = files[(await params).file];
  if (!make) return new Response("Not found", { status: 404 });
  const [body, type] = make();
  return new Response(body, { headers: { "Content-Type": type } });
}
