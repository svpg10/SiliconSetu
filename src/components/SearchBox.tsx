// A plain GET form: works without JavaScript and on a static host.
export default function SearchBox({
  defaultValue = "",
  autoFocus = false,
  label = "Search projects, schemes and pathways",
  hint,
}: { defaultValue?: string; autoFocus?: boolean; label?: string; hint?: string }) {
  return (
    <form action="/search" method="get" role="search" className="bds-field w-full !max-w-none">
      <label htmlFor="q" className="bds-label">{label}</label>
      {hint && <p id="q-hint" className="bds-hint">{hint}</p>}
      <div className="bds-search">
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={defaultValue}
          autoFocus={autoFocus}
          aria-describedby={hint ? "q-hint" : undefined}
          className="bds-input min-w-0 flex-1"
        />
        <button type="submit" className="bds-btn">Search</button>
      </div>
    </form>
  );
}
