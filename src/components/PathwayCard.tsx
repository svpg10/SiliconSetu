import Link from "next/link";
import type { Pathway } from "@/lib/schemas";

export default function PathwayCard({ pathway }: { pathway: Pathway }) {
  return (
    <Link href={`/students/${pathway.id}`} className="bds-card flex h-full flex-col">
      <h3>{pathway.title}</h3>
      <p className="flex-1">{pathway.what_the_job_is}</p>
      <div className="bds-meta"><span>5 first steps</span><span>Free resources</span></div>
    </Link>
  );
}
