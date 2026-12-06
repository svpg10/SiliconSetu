// Validates every /data file against src/lib/schemas.ts. Exits non-zero on failure.
import { readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { C2SListSchema, CallSchema, ConflictSchema, EligibilitySchema, PathwaySchema, ProjectSchema, SchemeSchema } from "../src/lib/schemas";

const files: Record<string, z.ZodType> = {
  "projects.json": z.array(ProjectSchema),
  "schemes.json": z.array(SchemeSchema),
  "eligibility_rules.json": EligibilitySchema,
  "pathways.json": z.array(PathwaySchema),
  "calls.json": z.array(CallSchema),
  "conflicts.json": z.array(ConflictSchema),
  "c2s_institutes.json": C2SListSchema,
};

let failed = false;
for (const [file, schema] of Object.entries(files)) {
  const raw = JSON.parse(readFileSync(path.join(__dirname, "..", "data", file), "utf8"));
  const res = schema.safeParse(raw);
  if (res.success) console.log(`ok   ${file}`);
  else {
    failed = true;
    console.error(`FAIL ${file}\n${z.prettifyError(res.error)}`);
  }
}

if (failed) process.exit(1);

// Loaded only after the schemas pass, because data.ts throws on bad data.
import("../src/lib/data").then(({ crossCheck }) => {
  const errors = crossCheck();
  errors.forEach((e) => console.error(`FAIL ${e}`));
  if (!errors.length) console.log("ok   cross-references");
  process.exit(errors.length ? 1 : 0);
});
