import Link from "next/link";
import type { Result, Verdict } from "@/lib/eligibility";
import StatusChip, { type Tone } from "../StatusChip";

const groups: { verdict: Verdict; title: string; tone: Tone }[] = [
  { verdict: "likely", title: "Likely relevant", tone: "success" },
  { verdict: "maybe", title: "Maybe", tone: "warning" },
  { verdict: "not_for_you", title: "Not for you", tone: "neutral" },
];

export default function Results({ results }: { results: Result[] }) {
  return (
    <div>
      <div className="bds-note bds-note-warning">
        <span className="bds-note-icon" aria-hidden="true">!</span>
        <div><b>This is a guide, not an official decision</b><p>Check the official guidelines before you apply.</p></div>
      </div>
      {groups.map(({ verdict, title, tone }) => {
        const list = results.filter((r) => r.verdict === verdict);
        if (!list.length) return null;
        return (
          <section key={verdict} className="mt-8">
            <h3 className="flex items-center gap-2">
              <StatusChip tone={tone}>{title}</StatusChip>
              <span className="text-base font-normal text-ink-muted">{list.length} {list.length === 1 ? "scheme" : "schemes"}</span>
            </h3>
            <ul className="mt-3 space-y-3">
              {list.map((r) => (
                <li key={r.scheme.id} className="bds-panel">
                  <p className="text-lg font-semibold">{r.scheme.name}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
                    {r.reasons.map((reason) => <li key={reason}>{reason}</li>)}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-4">
                    <Link href={`/schemes/${r.scheme.id}`} className="bds-link">Read about {r.scheme.short_name}</Link>
                    <a href={r.scheme.official_url} target="_blank" rel="noopener noreferrer" className="bds-link">Official site<span className="bds-sr"> (opens in a new tab)</span></a>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
