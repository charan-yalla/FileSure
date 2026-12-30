# FileSure · CIN and LLPIN checker

Selected exchanges from the internship assignment. The user prompts are excerpts and the assistant replies are condensed. [Read the full redacted transcript](https://github.com/charan-yalla/FileSure/blob/8ee75e8c88c97b0a3dd9fca0dd78e8f67a907be7/ai-chats/filesure.md).

## 1. Planning the checker

**User**
> I prefer a client-side architecture because the application only needs to validate and decode identifiers. I don't think a database, authentication or external API is necessary.

**Assistant**
The Next.js app processes pasted lines in the browser. TypeScript functions check each field against [local reference data](../src/reference/codes.ts). The checker can explain what a CIN encodes, but only the Ministry of Corporate Affairs (MCA) can confirm registration. The [research notes](../docs/research.md) document the sources and historical codes.

## 2. Building the validation engine

**User**
> Implement the reference data, CIN and LLPIN validation and decoding logic, and comprehensive Vitest tests covering the edge cases we discussed. Leave the UI for the next stage.

**Assistant**
The [parsers](../src/lib/identifiers) preserve leading zeros, duplicate entries and original line numbers. They skip blank lines and report independent errors together. The first 111 tests passed before UI integration.

## 3. Making results easier to compare

**User**
> State, incorporation year and listing status are important fields required by the assignment, so they shouldn't look like secondary metadata.

**Assistant**
The [results table](../src/components/Results.tsx) uses a labelled grid to show those fields and the full company type. Expanding a row reveals the industry code and registration number. LLPIN rows explain which fields cannot be decoded. The mobile layout keeps errors visible and uses the supplied FileSure logo, purple palette and Geist typography.

## 4. Fixing a problem found during manual testing

**User**
> I tested two identifiers separated by a space on the same line. The validation correctly rejects the input, but the error message "Unexpected U+0020 at position 9" is too technical for ordinary users.

**Assistant**
The checker now recognizes pairs such as `AAA-0025 BBB-1234`, `AAA-0025,BBB-1234` and `AAA-0025BBB-1234`. Each produces one message, including when a CIN and an LLPIN appear together.

> Multiple identifiers detected. Enter one CIN or LLPIN per line.

## 5. Choosing two outcomes

**User**
> During manual testing, I noticed that a CIN containing an unknown company type code XYZ returns "Needs review" instead of "Invalid".

**Assistant**
The initial third status reflected gaps in historical code lists. The assignment required two outcomes, so the checker now rejects unsupported codes and retains documented regional codes such as PN, TZ and LH. A genuine historical code missing from the local list could still fail.

| Example | Result | Reason |
|---|---|---|
| `U74999LH2021GOI011282` | Valid | LH is supported for Ladakh |
| `U27320CT2017XYZ007918` | Invalid | Unknown company type XYZ at positions 13–15 |
| `AAA-0000` | Valid with an advisory | The serial contains only zeros |

## 6. Checking the final build

**User**
> Provide the expected results separately so I can compare them.

**Assistant**
The [manual test batch](../docs/manual-testing/input.txt) yielded **23 valid and 42 invalid** entries. The [answer key](../docs/manual-testing/expected.md) lists each result by input line. All 161 automated tests passed, along with linting, TypeScript checks and the production build.
