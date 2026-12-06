"use client";
import { useState } from "react";
import type { Project } from "@/lib/schemas";
import MapClient from "./MapClient";
import MapFilters, { type Filters } from "./MapFilters";
import ProjectTable from "../ProjectTable";

export default function MapExplorer({ projects }: { projects: Project[] }) {
  const [filters, setFilters] = useState<Filters>({ types: [], states: [], statuses: [] });
  const [sheetOpen, setSheetOpen] = useState(false);
  const states = [...new Set(projects.map((p) => p.state))].sort();
  const shown = projects.filter(
    (p) =>
      (!filters.types.length || filters.types.includes(p.type)) &&
      (!filters.states.length || filters.states.includes(p.state)) &&
      (!filters.statuses.length || filters.statuses.includes(p.status)),
  );
  const count = `${shown.length} of ${projects.length} projects`;

  return (
    <>
      <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-6">
        {/* Left panel on desktop, bottom sheet on mobile: one element, two layouts. */}
        <aside
          id="map-filters"
          aria-label="Map filters"
          className={`fixed inset-x-0 bottom-0 z-[1050] max-h-[75vh] overflow-y-auto rounded-t-2xl border-t border-line bg-surface p-5 shadow-2xl transition-[transform,visibility] duration-300 lg:static lg:z-auto lg:max-h-none lg:translate-y-0 lg:rounded-md lg:border lg:shadow-none ${
            sheetOpen ? "translate-y-0" : "invisible translate-y-full lg:visible"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold" aria-live="polite">{count}</p>
            <button type="button" onClick={() => setSheetOpen(false)} className="rounded-md px-3 py-1.5 text-sm font-medium text-brand hover:bg-brand-subtle lg:hidden">
              Done
            </button>
          </div>
          <MapFilters filters={filters} onChange={setFilters} states={states} />
        </aside>
        <div>
          <MapClient projects={shown} />
        </div>
      </div>

      <button
        type="button"
        aria-controls="map-filters"
        aria-expanded={sheetOpen}
        onClick={() => setSheetOpen(true)}
        className={`fixed bottom-4 left-1/2 z-[1040] -translate-x-1/2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-on-brand shadow-lg lg:hidden ${sheetOpen ? "hidden" : ""}`}
      >
        Filters · {count}
      </button>

      <h2 className="mb-3 mt-10 ">All projects as a list</h2>
      <ProjectTable projects={shown} />
    </>
  );
}
