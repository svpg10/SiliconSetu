"use client";
import type { ProjectStatus, ProjectType } from "@/lib/schemas";
import { STATUS_LABEL, TYPE_COLOR, TYPE_LABEL } from "@/lib/labels";

export type Filters = { types: ProjectType[]; states: string[]; statuses: ProjectStatus[] };

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Group<T extends string>({ legend, options, selected, label, onChange, swatch }: {
  legend: string;
  options: readonly T[];
  selected: T[];
  label: (v: T) => string;
  onChange: (next: T[]) => void;
  swatch?: (v: T) => string;
}) {
  return (
    <fieldset className="border-t border-line pt-4 first:border-0 first:pt-0">
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <div className="space-y-1.5">
        {options.map((v) => (
          <label key={v} className="flex cursor-pointer items-center gap-2 text-sm text-ink-2">
            <input
              type="checkbox"
              checked={selected.includes(v)}
              onChange={() => onChange(toggle(selected, v))}
              className="h-4 w-4 accent-brand"
            />
            {swatch && <span aria-hidden className="h-3 w-3 rounded-full" style={{ background: swatch(v) }} />}
            {label(v)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function MapFilters({ filters, onChange, states }: { filters: Filters; onChange: (f: Filters) => void; states: string[] }) {
  return (
    <div className="space-y-4">
      <Group legend="Type" options={Object.keys(TYPE_LABEL) as ProjectType[]} selected={filters.types} label={(v) => TYPE_LABEL[v]} swatch={(v) => TYPE_COLOR[v]}
        onChange={(types) => onChange({ ...filters, types })} />
      <Group legend="State" options={states} selected={filters.states} label={(v) => v}
        onChange={(s) => onChange({ ...filters, states: s })} />
      <Group legend="Status" options={Object.keys(STATUS_LABEL) as ProjectStatus[]} selected={filters.statuses} label={(v) => STATUS_LABEL[v]}
        onChange={(statuses) => onChange({ ...filters, statuses })} />
      <p className="text-xs text-ink-muted">Nothing ticked in a group means all of that group are shown.</p>
    </div>
  );
}
