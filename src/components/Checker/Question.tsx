"use client";
import type { Question as Q } from "@/lib/schemas";
import type { Answer } from "@/lib/eligibility";

export default function Question({ q, value, onChange }: { q: Q; value: Answer | undefined; onChange: (v: Answer) => void }) {
  const options = q.type === "boolean" ? [{ value: "true", label: "Yes" }, { value: "false", label: "No" }] : (q.options ?? []);
  const multi = q.type === "multi";
  const isChecked = (v: string) =>
    multi ? Array.isArray(value) && value.includes(v) : q.type === "boolean" ? value !== undefined && String(value) === v : value === v;

  const pick = (v: string) => {
    if (multi) {
      const list = Array.isArray(value) ? value : [];
      onChange(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
    } else onChange(q.type === "boolean" ? v === "true" : v);
  };

  return (
    <fieldset className="bds-fieldset">
      <legend><h2 className="!m-0">{q.text}</h2></legend>
      {multi && <p className="bds-hint">Pick all that apply.</p>}
      <div className="mt-4 grid gap-1">
        {options.map((o) => (
          <label
            key={o.value}
            className="bds-radio"
          >
            <input
              type={multi ? "checkbox" : "radio"}
              name={q.id}
              value={o.value}
              checked={isChecked(o.value)}
              onChange={() => pick(o.value)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
