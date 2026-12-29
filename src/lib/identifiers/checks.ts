import type { Field, Issue } from "../../types/identifiers";

export function describe(char: string) {
  if (char === "\t") return "the tab";
  if (/\s/.test(char)) return "the space";
  if (/[\p{C}\p{M}\p{Default_Ignorable_Code_Point}]/u.test(char)) return "the hidden character";
  if (/[–—−‑‐]/.test(char)) return "the dash";
  return `"${char}"`;
}

export function checkLength(chars: string[], expected: 8 | 21, issues: Issue[]) {
  if (chars.length === expected) return true;
  issues.push({
    field: "identifier", severity: "error",
    position: Math.min(chars.length, expected) + 1,
    reason: expected === 21
      ? `A CIN needs 21 characters. This entry has ${chars.length}.`
      : `An LLPIN needs 8 characters. This entry has ${chars.length}. Use the format AAA-0025.`,
  });
  // Explain inserted separators without checking fields shifted by the insertion.
  const index = chars.findIndex((c, i) =>
    !(expected === 8 && i === 3 && c === "-") && !/[A-Z0-9]/.test(c));
  if (index >= 0) {
    issues.push({
      field: "identifier", severity: "error", position: index + 1,
      reason: `Check ${describe(chars[index])} at position ${index + 1}. ${expected === 21
        ? "Use only letters and numbers in a CIN."
        : "Use three letters, a hyphen (-) and four digits."}`,
    });
  }
  return false;
}

export function checkField(
  value: string, field: Field, start: number, expected: "letter" | "digit", issues: Issue[],
) {
  const pattern = expected === "letter" ? /[A-Z]/ : /[0-9]/;
  Array.from(value).forEach((char, index) => {
    if (!pattern.test(char)) {
      const position = start + index;
      issues.push({
        field, position, severity: "error",
        reason: `Replace ${describe(char)} at position ${position} with ${expected === "letter"
          ? "a letter from A to Z" : "a digit from 0 to 9"}.`,
      });
    }
  });
}

export function checkZeros(value: string, field: Field, position: number, issues: Issue[]) {
  if (/^0+$/.test(value)) {
    issues.push({ field, position, severity: "warning",
      reason: "All the digits are zero. Check them against the original document." });
  }
}
