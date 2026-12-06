import type { Rule, Scheme } from "./schemas";

export type Answer = string | string[] | boolean;
export type Answers = Record<string, Answer | undefined>;
export type Verdict = "likely" | "maybe" | "not_for_you";
export type Result = { scheme: Scheme; verdict: Verdict; score: number; reasons: string[] };

const ORDER: Record<Verdict, number> = { likely: 0, maybe: 1, not_for_you: 2 };

/** A condition passes when the answer (or any answer, for multi-select) is in its `in` list. Booleans compare as "true"/"false". */
const passes = (answer: Answer | undefined, allowed: string[]) =>
  answer !== undefined && (Array.isArray(answer) ? answer : [answer]).some((a) => allowed.includes(String(a)));

/** Pure: answers -> ranked schemes. Never says "you qualify", only likely / maybe / not for you. See docs/ELIGIBILITY_LOGIC.md. */
export function evaluate(answers: Answers, rules: Rule[], schemes: Scheme[]): Result[] {
  const results: Result[] = [];
  for (const rule of rules) {
    const scheme = schemes.find((s) => s.id === rule.scheme_id);
    if (!scheme) continue;

    if (rule.must.some((c) => !passes(answers[c.question], c.in))) {
      results.push({ scheme, verdict: "not_for_you", score: 0, reasons: [rule.not_for_you_reason] });
      continue;
    }

    const reasons = rule.boost.filter((b) => passes(answers[b.question], b.in)).map((b) => b.reason);
    const score = reasons.length;
    const verdict: Verdict = score >= 2 ? "likely" : score === 1 ? "maybe" : rule.must.length > 0 ? "maybe" : "not_for_you";
    results.push({ scheme, verdict, score, reasons: verdict === "not_for_you" ? [rule.not_for_you_reason] : reasons });
  }
  return results.sort((a, b) => ORDER[a.verdict] - ORDER[b.verdict] || b.score - a.score);
}
