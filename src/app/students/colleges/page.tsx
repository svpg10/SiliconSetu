import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Suspense } from "react";
import CollegeFinder from "@/components/CollegeFinder";
import PageHeader from "@/components/PageHeader";
import { c2s } from "@/lib/data";
import { formatDate } from "@/lib/labels";

export const metadata: Metadata = {
  title: "Is my college in C2S?",
  description: "Search the official Chips to Startup (C2S) list of colleges and companies, and what to ask if yours isn't on it.",
};

export default function CollegesPage() {
  return (
    <div className="max-w-3xl">
      <Breadcrumbs trail={[["/", "Home"], ["/students", "Students"]]} current="Is my college in C2S?" />
      <PageHeader
        title="Check if your college is in C2S"
        intro="Colleges in the Chips to Startup programme get chip-design training, industry EDA tools through ChipIN, and a route to real tape-outs. Search the official list on your phone in seconds."
      />
      <Suspense>
        <CollegeFinder orgs={c2s.organisations} listUrl={c2s.source.url} />
      </Suspense>
      <p className="mt-2 text-xs text-ink-muted">List last checked {formatDate(c2s.last_checked)}.</p>
    </div>
  );
}
