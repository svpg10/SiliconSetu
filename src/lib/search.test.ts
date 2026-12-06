import { describe, expect, it } from "vitest";
import { c2s, calls, pathways, projects, schemes } from "./data";
import { buildItems, makeIndex, searchItems } from "./search";

const index = makeIndex(buildItems(projects, schemes, pathways, calls, c2s.organisations));
const titles = (q: string) => searchItems(index, q).map((i) => i.title);

describe("searchItems", () => {
  it("exact words win over fuzzy look-alikes", () => {
    expect(titles("micron")).toContain("Micron Technology");
    expect(titles("micron").some((t) => t.includes("Semicon"))).toBe(false);
  });
  it("still finds typos", () => expect(titles("micorn").length).toBeGreaterThan(0));
  it("short acronyms stay precise", () => {
    expect(titles("dli").length).toBeLessThan(10);
    expect(titles("dli")[0]).toMatch(/DLI|Design Linked/);
  });
  it("finds colleges from the C2S list", () => expect(titles("anna university")).toContain("Anna University Regional Campus Coimbatore"));
});
