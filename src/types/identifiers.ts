export type Field = "identifier" | "listing" | "industry" | "state" | "year"
  | "companyType" | "registration" | "prefix" | "hyphen" | "serial";

export interface Issue {
  field: Field;
  position: number; // One-based, relative to the trimmed identifier.
  severity: "error" | "warning";
  reason: string;
}

export interface Company {
  entityType: "Company";
  listingStatus: "Listed" | "Unlisted";
  industryCode: string;
  stateCode: string;
  state: string;
  incorporationYear: string;
  companyTypeCode: string;
  companyType: string;
  registrationNumber: string;
}

export interface Partnership {
  entityType: "LLP";
  prefix: string;
  serial: string;
}

export type Parsed =
  | { kind: "CIN"; decoded: Company | null }
  | { kind: "LLPIN"; decoded: Partnership | null }
  | { kind: "unknown"; decoded: null };

export type Result = Parsed & {
  line: number;
  raw: string;
  normalized: string;
  status: "valid" | "invalid";
  issues: Issue[];
};
