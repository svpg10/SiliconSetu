// BDS rule: colour is never the only signal, so every chip carries a symbol and a word.
export type Tone = "success" | "info" | "warning" | "error" | "neutral" | "brand";
const SYMBOL: Record<Tone, string> = { success: "✓", info: "◔", warning: "!", error: "✕", neutral: "•", brand: "●" };

export default function StatusChip({ tone, children, title }: { tone: Tone; children: React.ReactNode; title?: string }) {
  return (
    <span className={`bds-chip bds-chip-${tone}`} title={title}>
      <span aria-hidden="true">{SYMBOL[tone]}</span>
      {children}
    </span>
  );
}
