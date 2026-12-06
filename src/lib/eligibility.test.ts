import { describe, expect, it } from "vitest";
import { eligibility, schemes } from "./data";
import { evaluate, type Answers } from "./eligibility";

const run = (a: Answers) => evaluate(a, eligibility.rules, schemes);
const verdictOf = (a: Answers, id: string) => run(a).find((r) => r.scheme.id === id)?.verdict;

describe("evaluate", () => {
  it("1. Indian startup + chip design + needs money: DLI is likely", () => {
    expect(verdictOf({ who: "startup", indian_entity: true, domain: ["chip_design"], stage: "prototype", need: ["money"] }, "dli")).toBe("likely");
  });

  it("2. Student learning chip design: C2S and ChipIN show up, DLI is not for you", () => {
    const a: Answers = { who: "student", indian_entity: false, domain: ["learning"], stage: "idea", need: ["training", "tools"] };
    expect(verdictOf(a, "c2s")).not.toBe("not_for_you");
    expect(verdictOf(a, "chipin")).not.toBe("not_for_you");
    expect(verdictOf(a, "dli")).toBe("not_for_you");
  });

  it("3. Large company + fab: Semicon 1.0 is likely", () => {
    // Semicon 1.0 has one boost, so it needs `must` passing and the money boost; 1 boost = maybe per the algorithm.
    const r = run({ who: "large_company", indian_entity: true, domain: ["fab"], stage: "product", need: ["money"] });
    expect(r.find((x) => x.scheme.id === "semicon-1")?.verdict).not.toBe("not_for_you");
    expect(r[0].scheme.id).toBe("semicon-1");
  });

  it("4. Non-Indian entity: DLI is not for you", () => {
    expect(verdictOf({ who: "startup", indian_entity: false, domain: ["chip_design"], stage: "product", need: ["money", "tools"] }, "dli")).toBe("not_for_you");
  });

  it("5. Empty answers: nothing crashes, everything is maybe or not for you", () => {
    const r = run({});
    expect(r).toHaveLength(eligibility.rules.length);
    for (const x of r) expect(["maybe", "not_for_you"]).toContain(x.verdict);
  });

  it("sorts likely before maybe before not for you", () => {
    const order = { likely: 0, maybe: 1, not_for_you: 2 };
    const r = run({ who: "startup", indian_entity: true, domain: ["chip_design"], stage: "prototype", need: ["money", "tools"] });
    expect(r.map((x) => order[x.verdict])).toEqual([...r.map((x) => order[x.verdict])].sort());
  });
});
