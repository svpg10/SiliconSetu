import Link from "next/link";
import type { Call } from "@/lib/schemas";
import { CALL_STATUS_LABEL, FOR_WHOM_LABEL, formatDate } from "@/lib/labels";
import Chip from "./Chip";
import StatusChip, { type Tone } from "./StatusChip";
import VerifiedBadge from "./VerifiedBadge";

const tone: Record<Call["status"], Tone> = { open: "success", upcoming: "info", closed: "neutral", unknown: "warning" };

export default function CallCard({ call: c, schemeName }: { call: Call; schemeName?: string }) {
  return (
    <article className="bds-panel flex flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <StatusChip tone={tone[c.status]}>{CALL_STATUS_LABEL[c.status]}</StatusChip>
        {!c.closes && c.status !== "closed" && <StatusChip tone="neutral">No closing date published</StatusChip>}
        {!c.verified && <VerifiedBadge verified={false} />}
      </div>
      <h3 className="!mb-1 mt-3">{c.title}</h3>
      <p className="text-sm text-ink-2">
        {c.run_by}
        {schemeName && (
          <>
            {" · "}
            <Link href={`/schemes/${c.scheme_id}`} className="bds-link">{schemeName}</Link>
          </>
        )}
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-2">
        <div><dt className="text-sm text-ink-muted">Opens</dt><dd className="font-semibold">{c.opens ? formatDate(c.opens) : "Not stated"}</dd></div>
        <div><dt className="text-sm text-ink-muted">Closes</dt><dd className="font-semibold">{c.closes ? formatDate(c.closes) : "Not stated"}</dd></div>
      </dl>
      <p className="mt-3 text-ink-2">{c.window_note}</p>
      {!c.verified && c.verify_note && <p className="mt-2 text-sm text-ink-2"><span className="font-semibold">Not verified:</span> {c.verify_note}</p>}
      <div className="mt-3 flex flex-wrap gap-1.5">{c.for_whom.map((w) => <Chip key={w}>{FOR_WHOM_LABEL[w]}</Chip>)}</div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
        <a href={c.apply_url} target="_blank" rel="noopener noreferrer" className="bds-btn bds-btn-secondary">
          Open the official page<span className="bds-sr"> (opens in a new tab)</span>
        </a>
        <span className="text-sm text-ink-muted">
          Checked {formatDate(c.last_checked)} ·{" "}
          {c.sources.map((s, i) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="bds-link">{i ? ", " : ""}source</a>
          ))}
        </span>
      </div>
    </article>
  );
}
