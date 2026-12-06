import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { pathways, projects, schemes } from "@/lib/data";
import { REPO_URL } from "@/lib/labels";

export const metadata: Metadata = { title: "About", description: "Why SiliconSetu exists, where the data comes from, and how to contribute." };

export default function AboutPage() {
  const all = [...projects, ...schemes, ...pathways];
  const sources = [...new Map(all.flatMap((r) => r.sources).map((s) => [s.url, s])).values()].sort((a, b) => a.title.localeCompare(b.title));
  const verified = all.filter((r) => r.verified).length;

  return (
    <div className="max-w-3xl space-y-10">
      <PageHeader title="About SiliconSetu" intro="An unofficial, open-source navigator for India's semiconductor ecosystem." />

      <section>
        <h2>Why this exists</h2>
        <p className="mt-3 text-ink-2">
          Project approvals are announced one press release at a time, scheme rules sit in PDFs written for officials, and student programmes are
          spread across separate sites. Students don&apos;t know how to get in, and small startups don&apos;t know what support exists. SiliconSetu
          puts it in one place, in plain language, with a source on every record.
        </p>
      </section>

      <section className="rounded-md border border-warning bg-warning-bg p-5">
        <h2>Disclaimer</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink">
          <li>SiliconSetu is not affiliated with, endorsed by, or operated by the Government of India, MeitY or the India Semiconductor Mission.</li>
          <li>It is not an application portal. It never collects applications, documents or personal data.</li>
          <li>It is not legal or financial advice. The eligibility checker says &quot;might be relevant&quot;, never &quot;you qualify&quot;.</li>
          <li>Always confirm details on the official website, <a className="underline" href="https://ism.gov.in/" target="_blank" rel="noopener noreferrer">ism.gov.in</a>, before acting.</li>
        </ul>
      </section>

      <section>
        <h2>Data sources</h2>
        <p className="mt-3 text-ink-2">
          {all.length} records, {verified} verified against an official source so far. Records not yet checked show an &quot;Unverified&quot; badge.
          Every source used:
        </p>
        <ul className="mt-3 space-y-2">
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="bds-link">{s.title}</a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>How to contribute</h2>
        <p className="mt-3 text-ink-2">
          All data is plain JSON in the <code className="rounded bg-page px-1">/data</code> folder. Fix a date, add a source or a free resource,
          and open a pull request. A record is marked verified only when one of its sources is official (ism.gov.in, pib.gov.in, meity.gov.in or the
          scheme&apos;s own portal).
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer" className="rounded-md bg-brand px-5 py-3 font-medium text-on-brand hover:bg-brand-hover">
            Read CONTRIBUTING.md
          </a>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="rounded-md px-5 py-3 font-medium text-ink-2 ring-1 ring-line hover:bg-page">
            GitHub repository
          </a>
        </div>
      </section>
    </div>
  );
}
