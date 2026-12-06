import type { SourceT } from "@/lib/schemas";
import { formatDate } from "@/lib/labels";
import StatusChip from "./StatusChip";
import VerifiedBadge from "./VerifiedBadge";

export default function SourceList({ sources, verified, lastChecked, note, editorial }: { sources: SourceT[]; verified: boolean; lastChecked: string; note?: string; editorial?: boolean }) {
  return (
    <section className="bds-panel">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="!m-0 !text-lg">Sources</h2>
        {editorial ? <StatusChip tone="neutral">Editorial guide</StatusChip> : <VerifiedBadge verified={verified} />}
      </div>
      {editorial && <p className="mt-2 text-ink-2">This is advice written by SiliconSetu, not a government fact, so there is no official page to verify it against. The links below are where each resource lives.</p>}
      {!editorial && !verified && note && <p className="mt-2 text-ink-2"><span className="font-semibold">Why it isn&apos;t verified yet:</span> {note}</p>}
      <ul className="mt-3 space-y-2">
        {sources.map((s) => (
          <li key={s.url + s.title}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="bds-link">{s.title}</a>
            {s.date && <span className="text-ink-muted"> · {formatDate(s.date)}</span>}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-muted">Last checked <time dateTime={lastChecked}>{formatDate(lastChecked)}</time></p>
    </section>
  );
}
