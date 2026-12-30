# CIN and LLPIN Checker

[**Open the live demo**](https://file-sure-omega.vercel.app) · [Research and sources](docs/research.md) · [AI conversation · 81 messages](ai-chats/filesure.md)

The CIN and LLPIN checker validates and decodes Corporate Identity Numbers (CINs) for Indian companies and LLP Identification Numbers (LLPINs) for limited liability partnerships. Paste a mixed batch to see which entries pass, what each identifier encodes and which fields need correction.

**Valid** means the identifier passes local format and supported code checks. The checker cannot confirm registration with the Ministry of Corporate Affairs (MCA).

## Try the checker

Select **Try sample**, then **Check identifiers** or press **Ctrl+Enter** or **⌘+Enter**. Expect **3 valid** and **2 invalid** entries. Line 4 lacks the LLPIN hyphen and line 5 uses the unsupported state code `ZZ`.

## Key features

- **Batch checking.** Paste one identifier per line. Results retain the original line numbers and duplicates. Editing the input clears previous results.
- **Decoded fields.** CIN rows show company type, state or union territory, incorporation year and listing status. Expand a valid row to see the CIN industry code and registration number or the LLPIN prefix and serial.
- **Review tools.** Errors and advisories stay visible when rows are collapsed. Totals cover the full batch. **Show more** reveals another 50 results after the first 50. The **Format guide** opens in a native dialog and closes with Escape.
- **Accessible results.** The desktop table uses scoped headers and becomes stacked records on narrow screens. A labeled input, visible keyboard focus, selectable monospace identifiers and text alongside status icons support review. A polite live region announces the totals.

## Validation policy

| Format | Example | Required fields, in order |
| --- | --- | --- |
| CIN | `U27320CT2017PLC007918` | `L` (listed) or `U` (unlisted), 5 industry digits, 2 jurisdiction letters, 4 year digits, 3 company type letters and 6 registration digits |
| LLPIN | `AAA-0025` | 3 letters, a literal hyphen and 4 serial digits |

- **Input handling.** The batch parser splits CRLF, LF and CR lines, skips blank lines, trims surrounding whitespace and uppercases ASCII letters. It preserves leading zeros. A blank batch returns no results and zero counts. The interface prompts for input.
- **Format detection.** The parser flags multiple recognizable identifiers on one line. It uses length, prefixes and the hyphen position to choose a likely format for malformed entries. Unknown input gets examples of both formats.
- **Errors.** Parsers check length before fixed positions. Unsupported jurisdiction or company type codes, year `0000` and future years are invalid. A missing LLPIN hyphen gets a specific correction.
- **Advisories.** All-zero industry codes, registration numbers and LLP serials trigger warnings. Any error makes the row **Invalid**. Warnings alone leave it **Valid**. Each nonblank line counts once.

## Technology stack and architecture

Next.js 16 App Router exports static HTML, CSS and JavaScript. React 19 manages the interface, and pure TypeScript modules handle validation. Tailwind CSS 4, Geist fonts and Lucide icons support the white and purple design inspired by [FileSure](https://www.filesure.in/).

```mermaid
flowchart TD
    A[Checker input] -->|Pasted text| B[validateBatch]
    B -->|Each nonblank line| C[validateIdentifier]
    C --> D[CIN parser]
    C --> E[LLPIN parser]
    F[Jurisdiction and company type tables] --> D
    D --> G[Per-line results and totals]
    E --> G
    C -->|Unrecognized or multiple identifiers| G
    G --> H[Results view]
```

[`src/app`](src/app) defines the page and layout. [Checker](src/components/Checker.tsx) holds input and submitted results in React state and passes the batch to [Results](src/components/Results.tsx).

### Architectural decisions

- **Client-side processing** keeps pasted identifiers private. The app keeps identifiers in memory until cleared or reloaded and does not send them to a server or write them to URLs, logs, analytics or browser storage. No login, database or API is required.
- **Local reference tables** keep code checks consistent across a batch without network requests. The bundled codes can be reviewed against the [research sources](docs/research.md).
- **Modular validation** lets each format be tested independently of the interface. The [validation modules](src/lib/identifiers) have no React dependency. Each parser checks and decodes its fields in one pass. The [shared types](src/types/identifiers.ts) use a discriminated union to keep CIN-only fields out of LLP results.

### Using the validation library

```ts
import { validateBatch, validateIdentifier } from "@/lib/identifiers";

const single = validateIdentifier("aaa-0025");
const { results, counts } = validateBatch("AAA-0025\nU27320ZZ2017XYZ007918");
// counts = { valid: 1, invalid: 1 }
```

Both functions accept an optional reference year as the second argument for repeatable tests. The default is the current year in India (`Asia/Kolkata`).

Each result includes the one-based line number, raw and normalized values, `kind` (`CIN`, `LLPIN` or `unknown`), status, decoded fields and issues. Invalid results have `decoded: null`. Each issue includes a field, severity, reason and one-based position measured in Unicode code points after trimming. Length errors point to the first missing or extra position by length. An inserted separator can produce an additional issue.

## Run locally

Use Node.js 24 and pnpm 11.25.0. Run these commands from the project root to install the locked dependencies and start the development server.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` to export the static site to `out/`.

## Testing

**161 of 161 automated tests passed** across 3 Vitest suites. The batch validator also matched the answer key by line number and status for all **65 manual test cases** (23 valid, 42 invalid).

- **Automated checks.** Run `pnpm test` for the [Vitest suites](tests) covering CIN, LLPIN and batch validation in Node.js. Use `pnpm test:watch` during edits.
- **Static checks.** Run `pnpm lint` for ESLint with zero warnings allowed and `pnpm typecheck` for strict TypeScript checks.
- **Manual review.** Paste the [test inputs](docs/manual-testing/input.txt), check the batch and compare the results with the [answer key](docs/manual-testing/expected.md). Confirm that blank line 20 is skipped, duplicates remain and **Show more** reveals the remaining rows.

## Known limitations

- The checker does not look up entities or verify whether an industry code, registration number or LLP serial was issued.
- CIN checks depend on [bundled reference tables](src/reference/codes.ts). An unlisted code fails validation even if it appears in an official record. Table updates require a rebuild.
- An LLPIN contains no state, incorporation year or listing status. The checker can decode only its prefix and serial.

## Review references

The [research notes](docs/research.md) document sources, code coverage and exceptions. The AI conversation includes discussions of [results layout and accessibility](ai-chats/filesure.md#design-and-accessibility), [manual testing feedback](ai-chats/filesure.md#errors-found-in-manual-testing) and [validation policy](ai-chats/filesure.md#validation-policy).
