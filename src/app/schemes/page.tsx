import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SchemeFilter from "@/components/SchemeFilter";
import { schemes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Schemes",
  description: "India's semiconductor schemes (Semicon 1.0, Semicon 2.0, DLI, C2S, ChipIN) in plain language.",
};

export default function SchemesPage() {
  return (
    <>
      <PageHeader title="Understand the government schemes" intro="Government support for chip manufacturing, design and talent, explained in plain language." />
      <SchemeFilter schemes={schemes} />
    </>
  );
}
