import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { conflicts } from "@/lib/data";
import { formatDate } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Numbers that disagree",
  description: "Where official releases and news reports give different numbers for India's semiconductor programmes, and why.",
};

export default function NumbersPage() {
  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Numbers that disagree"
        intro="Different releases count different things at different dates. Instead of quietly picking one number, we show every value, what it counts, when, and who said it."
      />
      <div className="space-y-6">
        {conflicts.map((c) => (
          <section key={c.id} id={c.id} className="bds-panel scroll-mt-40">
            <h2 className="!mb-1">{c.metric}</h2>
            <p className="text-ink-2">{c.why}</p>
            <div className="mt-4">
              <table className="bds-table bds-table-stack">
                <thead>
                  <tr>
                    <th scope="col">Value</th>
                    <th scope="col">What it counts</th>
                    <th scope="col">As of</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {c.values.map((v) => (
                    <tr key={v.value + v.source.url}>
                      <td data-label="Value" className="font-semibold tabular-nums">{v.value}</td>
                      <td data-label="What it counts">{v.scope}</td>
                      <td data-label="As of" className="sm:whitespace-nowrap">{formatDate(v.as_of)}</td>
                      <td data-label="Source"><a href={v.source.url} target="_blank" rel="noopener noreferrer" className="bds-link">{v.source.title}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bds-note bds-note-important mt-4"><span className="bds-note-icon" aria-hidden="true">i</span><div><b>What SiliconSetu uses</b><p>{c.we_use}</p></div></div>
          </section>
        ))}
      </div>
    </div>
  );
}
