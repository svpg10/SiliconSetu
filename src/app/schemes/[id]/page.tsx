import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import CallCard from "@/components/CallCard";
import Chip from "@/components/Chip";
import SourceList from "@/components/SourceList";
import StatusBadge from "@/components/StatusBadge";
import ToConfirm from "@/components/ToConfirm";
import VerifiedBadge from "@/components/VerifiedBadge";
import { calls, getScheme, schemes } from "@/lib/data";
import { FOR_WHOM_LABEL } from "@/lib/labels";

type Params = { params: Promise<{ id: string }> };

export const generateStaticParams = () => schemes.map((s) => ({ id: s.id }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getScheme((await params).id);
  return s ? { title: s.short_name, description: s.summary } : {};
}

export default async function SchemePage({ params }: Params) {
  const s = getScheme((await params).id);
  if (!s) notFound();
  const schemeCalls = calls.filter((c) => c.scheme_id === s.id);

  return (
    <article className="max-w-3xl">
      <Breadcrumbs trail={[["/", "Home"], ["/schemes", "Schemes"]]} current={s.short_name} />
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={s.status} />
        <VerifiedBadge verified={s.verified} />
      </div>
      <h1 className="mt-3">{s.name}</h1>
      <p className="mt-1 text-ink-muted">Run by {s.run_by}</p>
      <p className="bds-lead mt-4">{s.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        <span className="mr-1 self-center text-ink-2">For:</span>
        {s.for_whom.map((w) => <Chip key={w}>{FOR_WHOM_LABEL[w]}</Chip>)}
      </div>

      <section className="mt-8">
        <h2>What you get</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-2">
          {s.what_you_get.map((w) => <li key={w}><ToConfirm text={w} /></li>)}
        </ul>
      </section>

      <section className="mt-8">
        <h2>How to apply</h2>
        <p className="mt-3 text-ink-2"><ToConfirm text={s.how_to_apply} /></p>
        <a
          href={s.official_url}
          target="_blank"
          rel="noopener noreferrer"
          className="bds-btn bds-btn-start mt-4"
        >
          Go to the official website<span className="bds-sr"> (opens in a new tab)</span>
        </a>
      </section>

      {s.watch_out.length > 0 && (
        <section className="bds-note bds-note-warning mt-8" aria-labelledby="watch-out">
          <span className="bds-note-icon" aria-hidden="true">!</span>
          <div>
            <b id="watch-out">Know this before you apply</b>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-ink">
              {s.watch_out.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
        </section>
      )}

      {schemeCalls.length > 0 && (
        <section className="mt-8">
          <h2>Calls under this scheme</h2>
          <div className="mt-3 space-y-4">{schemeCalls.map((c) => <CallCard key={c.id} call={c} />)}</div>
        </section>
      )}

      <div className="bds-panel mt-8 !bg-brand-subtle">
        <p className="font-semibold">Not sure if this is for you?</p>
        <Link href="/check" className="bds-btn bds-btn-secondary mt-3">Check which schemes might fit you</Link>
      </div>

      <div className="mt-8">
        <SourceList sources={s.sources} verified={s.verified} lastChecked={s.last_checked} note={s.verify_note} />
      </div>
    </article>
  );
}
