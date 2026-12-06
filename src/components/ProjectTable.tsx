"use client";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/schemas";
import { STATUS_LABEL, TYPE_LABEL, formatDate } from "@/lib/labels";
import VerifiedBadge from "./VerifiedBadge";

type Key = "company" | "type" | "state" | "status" | "approved_on" | "investment_cr";
const cols: [Key, string][] = [
  ["company", "Company"],
  ["type", "Type"],
  ["state", "Location"],
  ["status", "Status"],
  ["investment_cr", "Investment (₹ cr)"],
  ["approved_on", "Approved"],
];

const sortValue = (p: Project, k: Key): string =>
  k === "investment_cr" ? "" : k === "type" ? TYPE_LABEL[p.type] : k === "status" ? STATUS_LABEL[p.status] : k === "state" ? `${p.state} ${p.city}` : (p[k] ?? "");

export default function ProjectTable({ projects }: { projects: Project[] }) {
  const [sort, setSort] = useState<{ key: Key; asc: boolean }>({ key: "company", asc: true });
  const cmp = (a: Project, b: Project) =>
    sort.key === "investment_cr" ? (a.investment_cr ?? -1) - (b.investment_cr ?? -1) : sortValue(a, sort.key).localeCompare(sortValue(b, sort.key));
  const rows = [...projects].sort((a, b) => cmp(a, b) * (sort.asc ? 1 : -1));

  return (
    <div className="rounded-md border border-line bg-surface">
      <table className="bds-table bds-table-stack">
        <caption className="sr-only">Projects shown on the map, sortable by column</caption>
        <thead>
          <tr>
            {cols.map(([key, label]) => (
              <th key={key} scope="col" aria-sort={sort.key === key ? (sort.asc ? "ascending" : "descending") : "none"} className={key === "investment_cr" ? "num" : undefined}>
                <button
                  type="button"
                  onClick={() => setSort((s) => ({ key, asc: s.key === key ? !s.asc : true }))}
                >
                  {label}
                  <span aria-hidden className="text-xs">{sort.key === key ? (sort.asc ? "▲" : "▼") : "↕"}</span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id}>
              <td data-label="Company">
                <Link href={`/projects/${p.id}`} className="bds-link font-semibold">
                  {p.company}
                </Link>
                {!p.verified && <span className="ml-2"><VerifiedBadge verified={false} /></span>}
              </td>
              <td data-label="Type">{TYPE_LABEL[p.type]}</td>
              <td data-label="Location">{p.city.includes("TODO") ? p.state : `${p.city}, ${p.state}`}</td>
              <td data-label="Status">{STATUS_LABEL[p.status]}</td>
              <td data-label="Investment (₹ cr)" className="num">{p.investment_cr == null ? "Not published" : p.investment_cr.toLocaleString("en-IN")}</td>
              <td data-label="Approved">{formatDate(p.approved_on)}</td>
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan={6} className="!py-8 text-center text-ink-muted">No projects match these filters.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
