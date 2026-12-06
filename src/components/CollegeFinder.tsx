"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { C2SOrg } from "@/lib/schemas";

// Lowercase, drop punctuation and filler words so "NIT Trichy" style queries still match.
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const ABBR: Record<string, string> = {
  iit: "indian institute of technology", nit: "national institute of technology", iiit: "indian institute of information technology",
  iisc: "indian institute of science", trichy: "tiruchirappalli", cusat: "cochin university", ceg: "guindy",
};
const expand = (q: string) => norm(q).split(" ").map((w) => ABBR[w] ?? w).join(" ");

export default function CollegeFinder({ orgs, listUrl }: { orgs: C2SOrg[]; listUrl: string }) {
  const [q, setQ] = useState(useSearchParams().get("q") ?? "");
  const [state, setState] = useState("");
  const states = [...new Set(orgs.map((o) => o.state))].sort();
  const words = expand(q).split(" ").filter(Boolean);
  const shown = orgs.filter((o) => (!state || o.state === state) && words.every((w) => norm(`${o.name} ${o.state}`).includes(w)));
  const searching = q.trim().length > 0;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="bds-field flex-1 !mb-0">
          <span className="bds-label">College or company name</span>
          <span className="bds-hint">For example: NIT Trichy, BMS, Anna University</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="bds-input w-full"
          />
        </label>
        <label className="bds-field sm:w-56 !mb-0 self-end">
          <span className="bds-label">State</span>
          <select value={state} onChange={(e) => setState(e.target.value)} className="bds-select">
            <option value="">All states</option>
            {states.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>

      <p className="mt-4 text-sm text-ink-2" aria-live="polite">{shown.length} of {orgs.length} listed organisations</p>

      {searching && shown.length === 0 && (
        <div className="mt-4 rounded-md border-2 border-warning bg-warning-bg p-5 text-ink">
          <p className="font-semibold">Not on the public list, but that doesn't mean you're out.</p>
          <p className="mt-2 text-sm">
            The public list has {orgs.length} organisations, while the programme reports more than 300 institutions. Ask your HoD or VLSI faculty:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            <li>Is our college part of the Chips to Startup (C2S) programme or ChipIN?</li>
            <li>Do we have access to the ChipIN EDA tools, and how do students get an account?</li>
            <li>Can student designs go on the SCL Mohali shared wafer runs?</li>
            <li>If not, can the college apply through the C2S eligibility page?</li>
          </ul>
          <p className="mt-3 text-sm">
            Meanwhile, you can start for free with open-source tools and the free NIELIT SMART Lab courses (see <a href="/calls" className="underline">open calls</a>).
          </p>
        </div>
      )}

      <ul className="mt-4 divide-y divide-line rounded-md border border-line bg-surface">
        {shown.map((o) => (
          <li key={o.name} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3">
            <span className="font-medium">{o.name}</span>
            <span className="text-sm text-ink-muted">{o.state}{o.kind === "company" ? " · company" : ""}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ink-muted">
        From the <a href={listUrl} target="_blank" rel="noopener noreferrer" className="underline">official C2S list</a>, with spacing and spelling glitches fixed.
      </p>
    </div>
  );
}
