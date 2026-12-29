import { describe, expect, it } from "vitest";
import { validateIdentifier } from "../src/lib/identifiers";
import { jurisdictions, companyTypes } from "../src/reference/codes";

const sample = "U27320CT2017PLC007918";
const check = (input: string) => validateIdentifier(input, 2026);

describe("CIN", () => {
  it("decodes the documented example", () => {
    expect(check(sample)).toMatchObject({
      kind: "CIN", status: "valid", issues: [],
      decoded: {
        entityType: "Company", listingStatus: "Unlisted", industryCode: "27320",
        stateCode: "CT", state: "Chhattisgarh", incorporationYear: "2017",
        companyTypeCode: "PLC", companyType: "Public limited Indian non-government company",
        registrationNumber: "007918",
      },
    });
  });

  it.each([
    ["U74999LH2021GOI011282", "Ladakh"],
    ["U72501UP2020OPC129086", "Uttar Pradesh"],
    ["U65923DD1992SGC001221", "Daman and Diu"],
    ["U65999DN1993GOI000051", "Dadra and Nagar Haveli"],
    ["U40109UR2001SGC025867", "Uttarakhand"],
    ["U36912PN2013PLC149288", "Maharashtra (Pune registration)"],
    ["L17111TZ1981PLC001109", "Tamil Nadu (Coimbatore registration)"],
    ["L62010TG1983PLC003912", "Telangana"],
    ["U00001DD1890NPL000001", "Daman and Diu"],
    ["U00001DN1890GAP000001", "Dadra and Nagar Haveli"],
    ["U00001OR1890GAT000001", "Odisha"],
  ])("preserves historical and regional codes in %s", (input, state) => {
    expect(check(input)).toMatchObject({ status: "valid", decoded: { state } });
  });

  it.each(Object.entries(jurisdictions))("recognizes %s", (code, state) => {
    expect(check(sample.replace("CT", code))).toMatchObject({
      status: "valid", decoded: { stateCode: code, state },
    });
  });

  it.each([
    ["PLC", "Public limited Indian"], ["PTC", "Private limited Indian"],
    ["GOI", "Union government"], ["SGC", "State government"],
    ["FTC", "Private limited foreign"], ["FLC", "Public limited foreign"],
    ["GAP", "Public guarantee"], ["GAT", "Private guarantee"],
    ["ULL", "Public company with unlimited"], ["ULT", "Private company with unlimited"],
    ["NPL", "Nonprofit"], ["OPC", "One person"],
  ])("decodes category %s", (code, label) => {
    expect(companyTypes[code]).toContain(label);
    expect(check(sample.replace("PLC", code))).toMatchObject({
      status: "valid", decoded: { companyTypeCode: code, companyType: expect.stringContaining(label) },
    });
  });

  it("normalizes ASCII case and preserves leading zeros", () => {
    expect(check("  l00001mh2026ptc000001 ")).toMatchObject({
      status: "valid", normalized: "L00001MH2026PTC000001",
      decoded: { listingStatus: "Listed", industryCode: "00001", registrationNumber: "000001" },
    });
  });

  it.each(["CG", "UT", "LA", "TS", "OD", "UK", "DH", "ZZ"])("rejects unsupported state %s", code => {
    expect(check(sample.replace("CT", code))).toMatchObject({
      status: "invalid", decoded: null,
      issues: [{ field: "state", position: 7, severity: "error",
        reason: `Unknown state code "${code}". Check characters 7 and 8 of the CIN.` }],
    });
  });

  it("rejects an unsupported company type even when every other field passes", () => {
    expect(check(sample.replace("PLC", "XYZ"))).toMatchObject({
      status: "invalid", decoded: null,
      issues: [{ field: "companyType", position: 13, severity: "error",
        reason: 'Unknown company type code "XYZ". Check characters 13 to 15 of the CIN.' }],
    });
  });

  it("reports both unsupported codes on the same line", () => {
    expect(check("U27320ZZ2017XYZ007918")).toMatchObject({
      status: "invalid", decoded: null,
      issues: [{ field: "state", severity: "error" }, { field: "companyType", severity: "error" }],
    });
  });

  it.each(["0000", "2027", "9999"])("rejects implausible year %s", year => {
    expect(check(sample.replace("2017", year))).toMatchObject({
      status: "invalid", decoded: null, issues: [{ field: "year", position: 9 }],
    });
  });

  it("reports all bad fields without issuing duplicate code errors for malformed codes", () => {
    expect(check("X2A320C120A7P1C00791X")).toMatchObject({
      kind: "CIN", status: "invalid", decoded: null,
      issues: [
        { field: "listing", position: 1 }, { field: "industry", position: 3 },
        { field: "state", position: 8 }, { field: "year", position: 11 },
        { field: "companyType", position: 14 }, { field: "registration", position: 21 },
      ],
    });
  });

  it("distinguishes zero warnings from errors", () => {
    expect(check("U00000CT2017PLC000000")).toMatchObject({
      status: "valid", decoded: { industryCode: "00000", registrationNumber: "000000" },
      issues: [{ field: "industry", severity: "warning" }, { field: "registration", severity: "warning" }],
    });
    expect(check("U00000ZZ2017PLC00000X")).toMatchObject({
      status: "invalid", decoded: null,
      issues: [{ severity: "warning" }, { severity: "error" }, { severity: "error" }],
    });
  });

  it.each([sample.slice(0, -1), sample + "1"])("avoids shifted errors for %s", raw => {
    expect(check(raw).issues).toMatchObject([
      { field: "identifier", reason: `A CIN needs 21 characters. This entry has ${raw.length}.` },
    ]);
  });
});
