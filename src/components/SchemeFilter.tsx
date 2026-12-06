"use client";
import { useState } from "react";
import type { Scheme } from "@/lib/schemas";
import { FOR_WHOM_LABEL } from "@/lib/labels";
import SchemeCard from "./SchemeCard";

export default function SchemeFilter({ schemes }: { schemes: Scheme[] }) {
  const [who, setWho] = useState<Scheme["for_whom"][number] | null>(null);
  const shown = who ? schemes.filter((s) => s.for_whom.includes(who)) : schemes;
  const options = [null, ...(Object.keys(FOR_WHOM_LABEL) as Scheme["for_whom"][number][])];

  return (
    <>
      <div role="group" aria-label="Filter by who it's for" className="mb-6 flex flex-wrap gap-2">
        {options.map((w) => (
          <button
            key={w ?? "all"}
            type="button"
            aria-pressed={who === w}
            onClick={() => setWho(w)}
            className="bds-filter"
          >
            {w ? FOR_WHOM_LABEL[w] : "Everyone"}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} schemes shown</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => <SchemeCard key={s.id} scheme={s} />)}
      </div>
      {!shown.length && <p className="text-ink-muted">No schemes listed for this group yet.</p>}
    </>
  );
}
