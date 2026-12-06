import type { Project, ProjectStatus } from "@/lib/schemas";
import { STATUS_LABEL, formatDate } from "@/lib/labels";

const LADDER: ProjectStatus[] = ["approved", "under_construction", "pilot_production", "commercial_production"];

/** Status ladder + dated timeline + promised-vs-latest, all from the project's own sourced history. */
export default function ProjectProgress({ project: p }: { project: Project }) {
  const reached = LADDER.indexOf(p.status);
  const stageDate = (s: ProjectStatus) => p.history.find((h) => h.status === s)?.date;

  return (
    <section className="rounded-md border border-line bg-surface p-5">
      <h2 className="text-base font-semibold">Progress</h2>
      <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Project stages">
        {LADDER.map((s, i) => {
          const done = i <= reached;
          const date = stageDate(s);
          return (
            <li key={s} aria-current={i === reached ? "step" : undefined} className="text-xs">
              <div className={`h-2 rounded-full ${done ? "bg-brand" : "bg-line"}`} />
              <p className={`mt-2 font-medium ${done ? "text-ink" : "text-ink-muted"}`}>{STATUS_LABEL[s]}</p>
              <p className="text-ink-muted">{done ? (date ? formatDate(date) : "Date not published") : "Not yet"}</p>
            </li>
          );
        })}
      </ol>

      {p.promises.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold">Promised vs latest</h3>
          <ul className="mt-2 space-y-3">
            {p.promises.map((pr) => (
              <li key={pr.milestone} className="rounded-md bg-page p-3 text-sm">
                <p className="font-medium">{pr.milestone}</p>
                <dl className="mt-2 grid gap-2 sm:grid-cols-2">
                  {([["First said", pr.original], ["Latest", pr.latest]] as const).map(([label, c]) =>
                    c ? (
                      <div key={label}>
                        <dt className="text-xs text-ink-muted">{label} ({formatDate(c.said_on)})</dt>
                        <dd>
                          <span className="font-semibold">{c.says}</span>{" "}
                          <a href={c.source.url} target="_blank" rel="noopener noreferrer" className="text-xs text-brand underline">{c.source.title}</a>
                        </dd>
                      </div>
                    ) : null,
                  )}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      )}

      {p.history.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold">Timeline</h3>
          <ol className="mt-2 space-y-3 border-l-2 border-line pl-4">
            {[...p.history].reverse().map((h) => (
              <li key={h.date + h.event} className="text-sm">
                <p className="text-xs font-medium text-ink-muted">{formatDate(h.date)}</p>
                <p>{h.event}</p>
                <a href={h.source.url} target="_blank" rel="noopener noreferrer" className="text-xs text-brand underline">{h.source.title}</a>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
