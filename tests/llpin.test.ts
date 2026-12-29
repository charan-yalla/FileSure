import { expect, it } from "vitest";
import { validateIdentifier } from "../src/lib/identifiers";

it.each(["AAA-0025", "AAA-0700", "ZZZ-9999", "LBC-0001", "UAB-0123"])(
  "decodes %s without CIN fields", raw => {
    const result = validateIdentifier(raw);
    expect(result.kind).toBe("LLPIN");
    expect(result.status).toBe("valid");
    expect(result.issues).toEqual([]);
    expect(result.decoded).toEqual({ entityType: "LLP", prefix: raw.slice(0, 3), serial: raw.slice(4) });
  },
);

it.each(["AAA0025", "AAA–0025", "AAA—0025", "AAA 0025", "AAA_0025", "AAA/0025", "AAA10025"])(
  "explains the required separator in %s", raw => {
    expect(validateIdentifier(raw)).toMatchObject({
      kind: "LLPIN", status: "invalid", decoded: null,
      issues: [{ field: "hyphen", position: 4, reason: expect.stringContaining("hyphen (-)") }],
    });
  },
);

it.each([
  ["AA1-0025", "prefix", 3, '"1"'],
  ["1AA-0025", "prefix", 1, '"1"'],
  ["AßA-0025", "prefix", 2, "ß"],
  ["AıA-0025", "prefix", 2, "ı"],
  ["😀AA-0025", "prefix", 1, "😀"],
  ["AAA-00O5", "serial", 7, '"O"'],
  ["AAA-00５5", "serial", 7, "５"],
  ["AAA-0 25", "serial", 6, "the space"],
  ["AAA-00\u200b5", "serial", 7, "the hidden character"],
])("reports the offending character in %s", (raw, field, position, offending) => {
  expect(validateIdentifier(String(raw))).toMatchObject({
    status: "invalid", decoded: null,
    issues: [{ field, position, severity: "error", reason: expect.stringContaining(String(offending)) }],
  });
});

it.each(["AAA-123", "AAA-12345", "AAA-"])("checks length first in %s", raw => {
  expect(validateIdentifier(raw).issues).toMatchObject([
    { field: "identifier", reason: `An LLPIN needs 8 characters. This entry has ${raw.length}. Use the format AAA-0025.` },
  ]);
});

it("flags an all-zero serial without discarding it", () => {
  expect(validateIdentifier("AAA-0000")).toMatchObject({
    status: "valid", decoded: { serial: "0000" },
    issues: [{ field: "serial", position: 5, severity: "warning" }],
  });
});
