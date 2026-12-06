import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import MapClient from "@/components/Map/MapClient";
import ProjectProgress from "@/components/ProjectProgress";
import SourceList from "@/components/SourceList";
import VerifiedBadge from "@/components/VerifiedBadge";
import { getProject, projects } from "@/lib/data";
import { STATUS_LABEL, TYPE_COLOR, TYPE_LABEL, formatCr, formatDate } from "@/lib/labels";

type Params = { params: Promise<{ id: string }> };

export const generateStaticParams = () => projects.map((p) => ({ id: p.id }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).id);
  return p ? { title: p.company, description: `${TYPE_LABEL[p.type]} in ${p.state}: ${p.technology}` } : {};
}

export default async function ProjectPage({ params }: Params) {
  const p = getProject((await params).id);
  if (!p) notFound();
  const city = p.city.includes("TODO") ? "City to be confirmed" : p.city;

  const facts: [string, string][] = [
    ["Type", TYPE_LABEL[p.type]],
    ["Technology", p.technology],
    ["Location", `${city}, ${p.state}`],
    ["Partners", p.partners.length ? p.partners.join(", ") : "None listed"],
    ["Investment", formatCr(p.investment_cr)],
    ["Approved on", formatDate(p.approved_on)],
    ["Status", STATUS_LABEL[p.status]],
  ];

  return (
    <article>
      <Breadcrumbs trail={[["/", "Home"], ["/map", "Map"]]} current={p.company} />
      <div className="flex flex-wrap items-center gap-3">
        <span aria-hidden className="h-4 w-4 rounded-full" style={{ background: TYPE_COLOR[p.type] }} />
        <h1 className="!m-0">{p.company}</h1>
        <VerifiedBadge verified={p.verified} />
      </div>
      <p className="bds-lead mt-2">{p.technology}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <dl className="divide-y divide-line rounded-md border border-line bg-surface">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-3 gap-4 px-5 py-3 text-sm">
              <dt className="font-medium text-ink-muted">{k}</dt>
              <dd className="col-span-2">{v}</dd>
            </div>
          ))}
        </dl>
        <MapClient projects={[p]} center={[p.lat, p.lng]} zoom={8} className="h-72 lg:h-full lg:min-h-72" />
      </div>

      <div className="mt-6">
        <ProjectProgress project={p} />
      </div>

      <div className="mt-6">
        <SourceList sources={p.sources} verified={p.verified} lastChecked={p.last_checked} note={p.verify_note} />
      </div>
    </article>
  );
}
