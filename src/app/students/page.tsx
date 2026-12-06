import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PathwayCard from "@/components/PathwayCard";
import { pathways } from "@/lib/data";

export const metadata: Metadata = {
  title: "Student pathways",
  description: "How to get into the chip industry in India: RTL design, verification, physical design and packaging.",
};

export default function StudentsPage() {
  return (
    <>
      <PageHeader
        title="How do I get into the chip industry in India?"
        intro="Pick a track. Each one explains the job, the skills, free resources and five concrete first steps."
      />
      <div className="bds-panel mb-8 !bg-brand-subtle">
        <h2 className="!mb-1 !text-xl">Is your college in C2S?</h2>
        <p className="text-ink-2">Colleges in the programme get free chip-design tools and a route to real tape-outs.</p>
        <Link href="/students/colleges" className="bds-btn bds-btn-start mt-3">Check your college</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {pathways.map((p) => <PathwayCard key={p.id} pathway={p} />)}
      </div>
    </>
  );
}
