import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { updates } from "@/lib/data";
import { STATUS_LABEL, formatDate } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Updates",
  description: "Every dated milestone of India's semiconductor projects, newest first, each with its source.",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function UpdatesPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Follow what has changed"
        intro="Every approval, groundbreaking and production start we track, newest first, each with its source."
      >
        <a href="/feed.xml" className="bds-btn bds-btn-secondary mt-4">
          Subscribe with RSS
        </a>
      </PageHeader>
      <ol className="space-y-4 border-l-2 border-line pl-5">
        {updates.map((u) => (
          <li key={u.project.id + u.date + u.event} className="relative">
            <span aria-hidden className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full ring-4 ring-line ${u.status ? "bg-brand" : "bg-line"}`} />
            <p className="text-xs font-medium text-ink-muted">{formatDate(u.date)}</p>
            <p>
              <Link href={`/projects/${u.project.id}`} className="font-medium text-brand hover:underline">{u.project.company}</Link>
              {" · "}{u.event}
            </p>
            <p className="text-xs text-ink-muted">
              {u.status && <>Stage: {STATUS_LABEL[u.status]} · </>}
              <a href={u.source.url} target="_blank" rel="noopener noreferrer" className="underline">{u.source.title}</a>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
