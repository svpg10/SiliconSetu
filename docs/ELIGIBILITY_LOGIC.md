# SiliconSetu: Eligibility Checker Logic

The checker is a **pure function** in `src/lib/eligibility.ts`. It never says "you qualify", only "likely relevant", "maybe" or "not for you".

## Inputs

- `answers`: `Record<questionId, string | string[] | boolean>`, from the form
- `rules`: from `data/eligibility_rules.json`
- `schemes`: from `data/schemes.json`

## Algorithm

```ts
for each rule:
  // 1. Hard requirements
  if any `must` condition fails:
      result = { scheme, verdict: "not_for_you", reasons: [rule.not_for_you_reason] }
      continue

  // 2. Score the soft matches
  score = 0; reasons = []
  for each boost condition that passes:
      score += 1
      reasons.push(boost.reason)

  // 3. Verdict
  verdict = score >= 2 ? "likely" : score == 1 ? "maybe" : (rule.must.length > 0 ? "maybe" : "not_for_you")

sort results: likely > maybe > not_for_you, then by score
```

A condition **passes** when the answer (or any of the answers, for multi-select) is in the condition's `in` list. Booleans are compared as the strings `"true"` / `"false"`.

## Output shown to the user

For each scheme:
- Verdict badge: 🟢 Likely relevant / 🟡 Maybe / ⚪ Not for you
- The reasons
- Link to the scheme card and the official site
- The line: *"This is a guide, not an official eligibility decision. Check the official guidelines."*

## Tests to write (Vitest)

1. Indian startup + chip design + needs money → DLI is "likely".
2. Student learning chip design → C2S and ChipIN show up, DLI is "not for you".
3. Large company + fab → Semicon 1.0 is "likely".
4. Non-Indian entity → DLI is "not for you".
5. Empty answers → nothing crashes; everything is "maybe" or "not for you".

## Privacy

Answers stay in the browser. Nothing is sent anywhere.
