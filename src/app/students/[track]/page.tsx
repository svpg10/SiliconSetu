import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import Chip from "@/components/Chip";
import SchemeCard from "@/components/SchemeCard";
import SourceList from "@/components/SourceList";
import ToConfirm from "@/components/ToConfirm";
import StatusChip from "@/components/StatusChip";
import { getPathway, getScheme, pathways } from "@/lib/data";

type Params = { params: Promise<{ track: string }> };

export const generateStaticParams = () => pathways.map((p) => ({ track: p.id }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getPathway((await params).track);
  return p ? { title: p.title, description: p.what_the_job_is } : {};
}

export default async function TrackPage({ params }: Params) {
  const p = getPathway((await params).track);
  if (!p) notFound();
  const programmes = p.government_programmes.map(getScheme).filter((s) => s !== undefined);

  return (
    <article className="max-w-3xl">
      <Breadcrumbs trail={[["/", "Home"], ["/students", "Students"]]} current={p.title} />
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="!m-0">{p.title}</h1>
        <StatusChip tone="neutral" title="Advice written by SiliconSetu, not an official fact">Editorial guide</StatusChip>
      </div>

      <section className="mt-6">
        <h2>What the job is</h2>
        <p className="mt-2 text-lg text-ink-2">{p.what_the_job_is}</p>
      </section>

      <section className="mt-8">
        <h2>Core skills</h2>
        <div className="mt-3 flex flex-wrap gap-2">{p.core_skills.map((s) => <Chip key={s}>{s}</Chip>)}</div>
      </section>

      <section className="mt-8">
        <h2>Your first 5 steps</h2>
        <ol className="mt-3 space-y-3">
          {p.first_steps.map((step, i) => (
            <li key={step} className="flex gap-3 rounded-md border border-line bg-surface p-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-on-brand">{i + 1}</span>
              <span className="pt-0.5 text-ink-2"><ToConfirm text={step} /></span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8">
        <h2>Free resources</h2>
        {p.free_resources.length ? (
          <ul className="mt-3 space-y-2">
            {p.free_resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="bds-link">{r.title}<span className="bds-sr"> (opens in a new tab)</span></a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-ink-muted">None listed yet. Know a good free resource? Suggest it on the About page.</p>
        )}
      </section>

      {programmes.length > 0 && (
        <section className="mt-8">
          <h2>Government programmes</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">{programmes.map((s) => <SchemeCard key={s.id} scheme={s} />)}</div>
        </section>
      )}

      <div className="mt-8">
        <SourceList sources={p.sources} verified={p.verified} lastChecked={p.last_checked} note={p.verify_note} editorial />
      </div>
    </article>
  );
}
