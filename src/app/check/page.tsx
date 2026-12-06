import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Checker from "@/components/Checker/Checker";
import { eligibility, schemes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Eligibility checker",
  description: "Answer 5 questions to see which Indian semiconductor schemes might be relevant to you.",
};

export default function CheckPage() {
  return (
    <>
      <PageHeader
        title="Which schemes might fit you?"
        intro="Five quick questions. Your answers stay in your browser and are never sent anywhere."
      />
      <Checker questions={eligibility.questions} rules={eligibility.rules} schemes={schemes} />
    </>
  );
}
