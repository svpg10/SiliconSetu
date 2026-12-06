"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { makeIndex, searchItems, type Kind, type SearchItem } from "@/lib/search";
import SearchBox from "./SearchBox";

const groups: [Kind, string][] = [
  ["project", "Projects"],
  ["scheme", "Schemes"],
  ["call", "Open calls"],
  ["pathway", "Student pathways"],
  ["college", "Colleges in C2S"],
];

export default function SearchResults({ items }: { items: SearchItem[] }) {
  const q = useSearchParams().get("q")?.trim() ?? "";
  const index = useMemo(() => makeIndex(items), [items]);
  const hits = q ? searchItems(index, q) : [];

  return (
    <>
      <SearchBox key={q} defaultValue={q} autoFocus={!q} />
      {q && (
        <p className="mt-6 text-sm text-ink-2" aria-live="polite">
          {hits.length} result{hits.length === 1 ? "" : "s"} for “{q}”
        </p>
      )}
      {groups.map(([kind, label]) => {
        const list = hits.filter((h) => h.kind === kind);
        return list.length ? (
          <section key={kind} className="mt-6">
            <h2>{label}</h2>
            <ul className="mt-2 divide-y divide-line rounded-md border border-line bg-surface">
              {list.map((h) => (
                <li key={h.kind + h.id}>
                  <Link href={h.href} className="block px-4 py-3 hover:bg-page">
                    <span className="font-medium text-brand">{h.title}</span>
                    <span className="block text-sm text-ink-muted">{h.subtitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null;
      })}
      {q && !hits.length && <p className="mt-4 text-ink-muted">Nothing found. Try a company, a state, a scheme name or a skill.</p>}
    </>
  );
}
