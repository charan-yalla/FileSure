import { companyTypes, jurisdictions } from "../../reference/codes";
import type { Company, Issue } from "../../types/identifiers";
import { checkField, checkLength, checkZeros, describe } from "./checks";

export function parseCin(chars: string[], year: number, issues: Issue[]): Company | null {
  if (!checkLength(chars, 21, issues)) return null;

  const listing = chars[0];
  const industryCode = chars.slice(1, 6).join("");
  const stateCode = chars.slice(6, 8).join("");
  const incorporationYear = chars.slice(8, 12).join("");
  const companyTypeCode = chars.slice(12, 15).join("");
  const registrationNumber = chars.slice(15).join("");

  if (listing !== "L" && listing !== "U") {
    issues.push({ field: "listing", position: 1, severity: "error",
      reason: `Replace ${describe(listing)} at the start of the CIN with L for listed or U for unlisted.` });
  }
  checkField(industryCode, "industry", 2, "digit", issues);
  checkZeros(industryCode, "industry", 2, issues);
  checkField(stateCode, "state", 7, "letter", issues);
  const state = jurisdictions[stateCode];
  if (/^[A-Z]{2}$/.test(stateCode) && !state) {
    issues.push({ field: "state", position: 7, severity: "error",
      reason: `Unknown state code "${stateCode}". Check characters 7 and 8 of the CIN.` });
  }
  checkField(incorporationYear, "year", 9, "digit", issues);
  if (/^[0-9]{4}$/.test(incorporationYear) &&
      (incorporationYear === "0000" || Number(incorporationYear) > year)) {
    issues.push({ field: "year", position: 9, severity: "error",
      reason: incorporationYear === "0000"
        ? "The year cannot be 0000. Enter the four-digit year the company was incorporated."
        : `${incorporationYear} is in the future. Check the year and enter ${year} or earlier.` });
  }
  checkField(companyTypeCode, "companyType", 13, "letter", issues);
  const companyType = companyTypes[companyTypeCode];
  if (/^[A-Z]{3}$/.test(companyTypeCode) && !companyType) {
    issues.push({ field: "companyType", position: 13, severity: "error",
      reason: `Unknown company type code "${companyTypeCode}". Check characters 13 to 15 of the CIN.` });
  }
  checkField(registrationNumber, "registration", 16, "digit", issues);
  checkZeros(registrationNumber, "registration", 16, issues);

  if (!state || !companyType || issues.some(issue => issue.severity === "error")) return null;
  return {
    entityType: "Company", listingStatus: listing === "L" ? "Listed" : "Unlisted",
    industryCode, stateCode, state, incorporationYear, companyTypeCode, companyType,
    registrationNumber,
  };
}
