import type { Issue, Partnership } from "../../types/identifiers";
import { checkField, checkLength, checkZeros, describe } from "./checks";

export function parseLlpin(chars: string[], issues: Issue[]): Partnership | null {
  if (chars.length === 7 && /^[A-Z]{3}[0-9]{4}$/.test(chars.join(""))) {
    issues.push({ field: "hyphen", position: 4, severity: "error",
      reason: "Add a hyphen (-) after the first three letters, as in AAA-0025." });
    return null;
  }
  if (!checkLength(chars, 8, issues)) return null;
  const prefix = chars.slice(0, 3).join("");
  const serial = chars.slice(4).join("");
  checkField(prefix, "prefix", 1, "letter", issues);
  if (chars[3] !== "-") {
    issues.push({ field: "hyphen", position: 4, severity: "error",
      reason: `Replace ${describe(chars[3])} at position 4 with a hyphen (-), as in AAA-0025.` });
  }
  checkField(serial, "serial", 5, "digit", issues);
  checkZeros(serial, "serial", 5, issues);
  if (issues.some(issue => issue.severity === "error")) return null;
  return { entityType: "LLP", prefix, serial };
}
