import { expect, it, vi } from "vitest";
import { validateBatch, validateIdentifier } from "../src/lib/identifiers";

it("keeps raw lines, duplicates, order and original numbering across newline styles", () => {
  const batch = validateBatch("\r\n  aaa-0025\t\r\n \nAAA0025\rU27320ZZ2017XYZ007918\nAAA-0025\n");
  expect(batch.counts).toEqual({ valid: 2, invalid: 2 });
  expect(batch.results).toMatchObject([
    { raw: "  aaa-0025\t", line: 2, normalized: "AAA-0025", status: "valid" },
    { line: 4, kind: "LLPIN", status: "invalid" },
    { line: 5, kind: "CIN", status: "invalid" },
    { line: 6, normalized: "AAA-0025", status: "valid" },
  ]);
});

it.each(["", "\n  \r\t\r\n"])("returns an empty batch for blank input", input => {
  expect(validateBatch(input)).toEqual({ results: [], counts: { valid: 0, invalid: 0 } });
});

it.each(["", "1234", "unknown", "F01234", "N01234"])("explains both formats for %s", raw => {
  expect(validateIdentifier(raw)).toMatchObject({
    kind: "unknown", status: "invalid", decoded: null,
    issues: [{ field: "identifier", reason: expect.stringMatching(/CIN.*LLPIN/) }],
  });
});

it.each([" ", "\u200B", "-"])("identifies extra separators without shifting CIN fields", separator => {
  expect(validateIdentifier("U27" + separator + "320CT2017PLC007918")).toMatchObject({
    kind: "CIN", status: "invalid",
    issues: [{ field: "identifier" }, { position: 4, reason: expect.stringContaining("at position 4") }],
  });
});

it("uses the Indian year boundary and supports a supplied year", () => {
  vi.useFakeTimers();
  try {
    const input = "U27320CT2027PLC007918";
    vi.setSystemTime(new Date("2026-12-31T18:29:59Z"));
    expect(validateBatch(input).counts.invalid).toBe(1);
    vi.setSystemTime(new Date("2026-12-31T18:30:00Z"));
    expect(validateBatch(input).counts.valid).toBe(1);
    expect(validateBatch(input, 2026).counts.invalid).toBe(1);
  } finally {
    vi.useRealTimers();
  }
});

it("counts each row once in a large mixed paste", () => {
  const batch = validateBatch("AAA-0025\nAAA-0000\nU27320CT20A7PLC00791X\n".repeat(1000));
  expect(batch.counts).toEqual({ valid: 2000, invalid: 1000 });
  expect(batch.results.at(-1)).toMatchObject({
    line: 3000, issues: [{ field: "year", position: 11 }, { field: "registration", position: 21 }],
  });
});

it.each([
  "AAA-0025 BBB-1234",
  "U27320CT2017PLC007918 L62010TG1983PLC003912",
  "aaa-0025   U27320CT2017PLC007918",
  "U27320CT2017PLC007918\tAAA-0025",
  "AAA-0025, BBB-1234;CCC-4567",
  "AAA-0025\u00a0BBB-1234",
])("gives one line-break instruction for %s", raw => {
  const batch = validateBatch(`AAA-0025\n${raw}\nBBB-1234`);
  expect(batch.counts).toEqual({ valid: 2, invalid: 1 });
  expect(batch.results[1]).toMatchObject({
    raw, line: 2, status: "invalid", decoded: null,
    issues: [{ field: "identifier", severity: "error",
      reason: "Multiple identifiers detected. Enter one CIN or LLPIN per line." }],
  });
});

it.each([
  ["AAA 0025", "the space at position 4 with a hyphen (-)"],
  ["AAA–0025", "the dash at position 4 with a hyphen (-)"],
  ["AAA-0\t25", "the tab at position 6 with a digit from 0 to 9"],
  ["AAA-0\u200B25", "the hidden character at position 6"],
  ["U27320C12017PLC007918", 'Replace "1" at position 8 with a letter from A to Z'],
  ["U27320CT0000PLC007918", "year cannot be 0000"],
  ["U27320CT2027PLC007918", "2027 is in the future"],
  ["U27320ZZ2017PLC007918", "Check characters 7 and 8"],
  ["U27320CT2017XYZ007918", "Check characters 13 to 15"],
  ["AAA-0000", "Check them against the original document"],
])("explains how to correct or check %s", (raw, correction) => {
  const message = validateIdentifier(raw, 2026).issues.map(issue => issue.reason).join(" ");
  expect(message).toContain(correction);
  expect(message).not.toMatch(/ASCII|U\+[0-9A-F]{4}|Unicode|Multiple identifiers detected/i);
});

const cin = "U27320CT2017PLC007918";
const llpin = "AAA-0025";

it.each([cin, llpin].flatMap(first =>
  [cin, llpin].flatMap(second =>
    ["", " ", ",", ",  "].map(separator => ({ first, separator, second }))
  )
))("detects $first$separator$second as one invalid line", ({ first, separator, second }) => {
  const result = validateIdentifier(first + separator + second);
  expect(result.status).toBe("invalid");
  expect(result.decoded).toBeNull();
  expect(result.issues).toEqual([{
    field: "identifier", severity: "error", position: first.length + 1,
    reason: "Multiple identifiers detected. Enter one CIN or LLPIN per line.",
  }]);
});

it.each([
  `${llpin}${cin}, BBB-1234`,
  `  ${cin.toLowerCase()}${llpin.toLowerCase()}${cin}  `,
  `${llpin} BBB-1234${cin}`,
  "AAA0025,BBB-1234",
  "AAA0025BBB1234CCC4567",
])("recognizes mixed runs without extra errors in %s", raw => {
  expect(validateIdentifier(raw).issues).toMatchObject([{
    reason: "Multiple identifiers detected. Enter one CIN or LLPIN per line.",
  }]);
});

it.each([
  ["AAA0025", "hyphen"],
  ["AAA-0025B", "identifier"],
  ["U27320CT2017PLC00791X", "registration"],
  ["U27320CT2017PLC0079180", "identifier"],
  ["U27320CT2017PLC00 918", "registration"],
])("keeps the single-entry diagnosis for %s", (raw, field) => {
  const result = validateIdentifier(raw);
  expect(result.status).toBe("invalid");
  expect(result.issues[0].field).toBe(field);
  expect(result.issues.some(issue => issue.reason.includes("Multiple identifiers"))).toBe(false);
});
