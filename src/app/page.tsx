import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { calls, pathways, projects, schemes, updates } from "@/lib/data";
import { formatDate } from "@/lib/labels";

// Task-first: every card names a job the visitor came to do (verb + object).
const tasks = [
  { href: "/check", title: "Check which schemes might fit you", text: "Five questions, then a short list with reasons.", meta: ["About 2 minutes", "Nothing sent anywhere"] },
  { href: "/calls", title: "See what you can apply to now", text: "Every open call, with honest deadline flags.", meta: ["ISM, DLI, C2S, NIELIT"] },
  { href: "/map", title: "Find fabs and packaging units", text: "Every approved project on a map, with status and sources.", meta: ["Map and table"] },
  { href: "/schemes", title: "Understand a scheme", text: "Semicon 1.0 and 2.0, DLI, C2S and ChipIN in plain language.", meta: ["With what to watch out for"] },
  { href: "/students", title: "Start a chip career", text: "RTL, verification, physical design and packaging.", meta: ["First 5 steps each"] },
  { href: "/students/colleges", title: "Check if your college is in C2S", text: "Search the official list for free EDA tools and tape-out.", meta: ["113 organisations"] },
];

const audiences = [
  { href: "/students", title: "I'm a student", text: "Pick a track, find free courses and check your college's C2S access." },
  { href: "/check", title: "I run a startup", text: "See which design or manufacturing schemes might fit, and what's open now." },
  { href: "/map", title: "I want to follow the industry", text: "Track every approved project, what was promised and what has happened." },
];

const lastChecked = [...projects, ...schemes, ...pathways, ...calls].map((r) => r.last_checked).sort().at(-1) ?? null;

export default function Home() {
  // Computed from /data, never hardcoded.
  const known = projects.filter((p) => p.investment_cr != null);
  const lakhCr = known.reduce((sum, p) => sum + (p.investment_cr ?? 0), 0) / 100000;
  const stats = [
    [projects.length, "approved projects"],
    [projects.filter((p) => p.status === "commercial_production").length, "in commercial production"],
    [`₹${lakhCr.toFixed(2)} lakh cr`, `committed across ${known.length} projects with published figures`],
    [calls.filter((c) => c.status === "open").length, "calls open now"],
  ] as const;

  return (
    <>
      <section className="pb-8">
        <h1 className="bds-display bds-measure">India&apos;s chip ecosystem, in one place</h1>
        <p className="bds-lead bds-measure mt-4">
          Where the fabs and packaging units are, which government schemes exist, whether you might qualify, and how a student gets into the industry.
        </p>
        <div className="bds-measure mt-6">
          <SearchBox label="What do you want to do?" hint="For example: Micron, DLI, verification, Gujarat" />
        </div>
      </section>

      <p className="bds-status mb-10" role="status">
        <span><span aria-hidden="true" className="font-bold text-success">✓ </span>Every fact links to its official source</span>
        <time dateTime={lastChecked ?? undefined}>Data last checked {formatDate(lastChecked)}</time>
      </p>

      <h2>Popular tasks</h2>
      <div className="bds-cards !grid-cols-1 sm:!grid-cols-2 lg:!grid-cols-3">
        {tasks.map((t) => (
          <Link key={t.href} href={t.href} className="bds-card">
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <div className="bds-meta">{t.meta.map((m) => <span key={m}>{m}</span>)}</div>
          </Link>
        ))}
      </div>

      <h2 className="mt-12">The numbers today</h2>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-4">
        {stats.map(([n, label]) => (
          <div key={label} className="flex flex-col bg-surface px-3 py-5 sm:px-5">
            <dt className="text-sm text-ink-2">{label}</dt>
            <dd className="order-first text-2xl font-bold text-ink sm:text-3xl">{n}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm text-ink-muted">
        Figures are counted from this site&apos;s data. Where sources disagree, see <Link className="bds-link" href="/numbers">numbers that disagree</Link>.
      </p>

      <h2 className="mt-12">Start from who you are</h2>
      <div className="bds-cards !grid-cols-1 md:!grid-cols-3">
        {audiences.map((a) => (
          <Link key={a.title} href={a.href} className="bds-card bds-card-flat">
            <h3>{a.title}</h3>
            <p className="!mb-0">{a.text}</p>
          </Link>
        ))}
      </div>

      <section className="mt-12">
        <h2>Latest milestones</h2>
        <ul className="divide-y divide-line rounded-md border border-line bg-surface">
          {updates.slice(0, 5).map((r) => (
            <li key={r.project.id + r.date + r.event} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
              <span>
                <Link href={`/projects/${r.project.id}`} className="bds-link font-semibold">{r.project.company}</Link>
                <span className="ml-2 text-ink-2">{r.event}</span>
              </span>
              <time dateTime={r.date} className="text-sm text-ink-muted">{formatDate(r.date)}</time>
            </li>
          ))}
        </ul>
        <p className="mt-3"><Link href="/updates" className="bds-link">See all updates</Link></p>
      </section>
    </>
  );
}
