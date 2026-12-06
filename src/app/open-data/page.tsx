import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { c2s, calls, conflicts, projects, schemes } from "@/lib/data";
import { REPO_URL } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Open data",
  description: "Download SiliconSetu's sourced data on India's semiconductor projects, schemes and calls as JSON or CSV.",
};

const downloads: [string, string, string][] = [
  ["projects.csv", "Projects (spreadsheet)", `${projects.length} ISM projects with type, location, investment, approval date, stage and sources`],
  ["projects.json", "Projects (JSON)", "Everything above plus the dated history and promised-vs-latest dates"],
  ["schemes.json", "Schemes (JSON)", `${schemes.length} schemes with benefits, how to apply and things to watch out for`],
  ["calls.json", "Open calls (JSON)", `${calls.length} calls with status and honest deadline notes`],
  ["conflicts.json", "Numbers that disagree (JSON)", `${conflicts.length} contested figures with every value and its source`],
  ["c2s_institutes.csv", "C2S organisations (spreadsheet)", `${c2s.organisations.length} organisations from the official C2S list, cleaned up`],
  ["pathways.json", "Student pathways (JSON)", "Career tracks with skills, steps and free resources"],
  ["eligibility_rules.json", "Checker rules (JSON)", "The exact rules the eligibility checker uses"],
];

export default function OpenDataPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Download the data"
        intro="Everything on this site is downloadable, free to reuse with credit, and every record carries its sources. Cite it, chart it, or tell us what's wrong."
      />
      <ul className="divide-y divide-line rounded-md border border-line bg-surface">
        {downloads.map(([file, title, text]) => (
          <li key={file} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div>
              <p className="font-medium">{title}</p>
              <p className="text-sm text-ink-muted">{text}</p>
            </div>
            <a href={`/open-data/${file}`} download className="bds-btn bds-btn-secondary">
              Download {file}
            </a>
          </li>
        ))}
      </ul>
      <section className="mt-8 space-y-3 text-ink-2">
        <h2>Found a mistake?</h2>
        <p>
          Open an issue or a pull request on <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="text-brand underline">GitHub</a> with a link
          to the source. Corrections need a source; a record is marked verified only when that source is official.
        </p>
        <p>
          Get new milestones as they're added: <a href="/feed.xml" className="text-brand underline">RSS feed</a>. Any RSS-to-email service can turn it into email alerts.
        </p>
      </section>
    </div>
  );
}
