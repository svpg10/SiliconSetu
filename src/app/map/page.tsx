import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MapExplorer from "@/components/Map/MapExplorer";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ecosystem map",
  description: "Approved semiconductor fabs, OSAT/ATMP and packaging units in India on one map.",
};

export default function MapPage() {
  return (
    <>
      <PageHeader
        title="Find fabs and packaging units"
        intro="Approved fabs, compound fabs and packaging units under the India Semiconductor Mission. Locations are city-level."
      />
      <MapExplorer projects={projects} />
    </>
  );
}
