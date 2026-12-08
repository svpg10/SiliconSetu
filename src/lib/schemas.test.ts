import { describe, expect, it } from "vitest";
import { WebUrl } from "./schemas";

describe("WebUrl", () => {
  it("accepts web links", () => {
    for (const u of ["https://www.pib.gov.in/PressReleasePage.aspx?PRID=1", "http://example.in"]) expect(WebUrl.safeParse(u).success).toBe(true);
  });
  it("rejects links that could run code or are not web pages", () => {
    for (const u of ["javascript:alert(1)", "JavaScript:alert(1)", "data:text/html,<b>x</b>", "vbscript:x", "ftp://x.in", "file:///C:/x"])
      expect(WebUrl.safeParse(u).success).toBe(false);
  });
});
