import type { Issue, Parsed, Result } from "../../types/identifiers";
import { parseCin } from "./cin";
import { parseLlpin } from "./llpin";

const yearInIndia = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", year: "numeric" });

// Consume complete identifiers from the start of each pasted group. Searching
// inside a CIN could mistake its company code and first four digits for an LLPIN.
function multipleIdentifierPosition(value: string): number | undefined {
  const identifier = /[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}|[A-Z]{3}-?[0-9]{4}/y;
  let firstEnd: number | undefined;
  for (const group of value.matchAll(/[^\s,;]+/g)) {
    identifier.lastIndex = 0;
    const first = identifier.exec(group[0]);
    if (!first) continue;

    let count = 1;
    while (identifier.lastIndex < group[0].length && identifier.test(group[0])) count++;
    // A partial match could just be a mistyped single identifier.
    if (identifier.lastIndex !== group[0].length) continue;
    if (firstEnd !== undefined) return firstEnd;
    firstEnd = Array.from(value.slice(0, group.index)).length + first[0].length + 1;
    if (count > 1) return firstEnd;
  }
}

function parse(value: string, year: number, issues: Issue[]): Parsed {
  const position = multipleIdentifierPosition(value);
  if (position !== undefined) {
    issues.push({ field: "identifier", severity: "error", position,
      reason: "Multiple identifiers detected. Enter one CIN or LLPIN per line." });
    return { kind: "unknown", decoded: null };
  }

  const chars = Array.from(value);
  if (chars.length === 21 || (chars.length > 8 && /^[LU][0-9]/.test(value))) return { kind: "CIN", decoded: parseCin(chars, year, issues) };
  if (chars[3] === "-" || /^[A-Z]{3}[0-9]/.test(value) ||
      (chars.length === 8 && /^[A-Z]{3}/.test(value) && /[0-9]/.test(value))) {
    return { kind: "LLPIN", decoded: parseLlpin(chars, issues) };
  }
  if (/^[LU][0-9]/.test(value) || /^[A-Z][0-9]{5}[A-Z]{2}/.test(value)) {
    return { kind: "CIN", decoded: parseCin(chars, year, issues) };
  }
  issues.push({ field: "identifier", severity: "error", position: 1,
    reason: "Enter a 21-character CIN like U27320CT2017PLC007918 or an LLPIN like AAA-0025." });
  return { kind: "unknown", decoded: null };
}

export function validateIdentifier(
  raw: string, year = Number(yearInIndia.format(Date.now())), line = 1,
): Result {
  // Unicode case folding can expand characters such as ß into apparently valid letters.
  const normalized = raw.trim().replace(/[a-z]/g, c => c.toUpperCase());
  const issues: Issue[] = [];
  const parsed = parse(normalized, year, issues);
  return {
    raw, normalized, line, issues, ...parsed,
    status: parsed.decoded ? "valid" : "invalid",
  };
}

export function validateBatch(input: string, year = Number(yearInIndia.format(Date.now()))) {
  const results: Result[] = [];
  const counts = { valid: 0, invalid: 0 };
  input.split(/\r\n?|\n/).forEach((raw, index) => {
    if (!raw.trim()) return;
    const result = validateIdentifier(raw, year, index + 1);
    results.push(result);
    counts[result.status]++;
  });
  return { results, counts };
}
