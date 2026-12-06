import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import SearchResults from "@/components/SearchResults";
import { c2s, calls, pathways, projects, schemes } from "@/lib/data";
import { buildItems } from "@/lib/search";

export const metadata: Metadata = { title: "Search", description: "Search projects, schemes and student pathways." };

export default function SearchPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader title="Search SiliconSetu" intro="One search box across projects, schemes, open calls, student pathways and C2S colleges." />
      <Suspense>
        <SearchResults items={buildItems(projects, schemes, pathways, calls, c2s.organisations)} />
      </Suspense>
    </div>
  );
}
