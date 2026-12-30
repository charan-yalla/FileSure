# FileSure internship · CIN and LLPIN checker

[**AI conversation · 81 messages**](ai-chats/filesure.md) · [Research and sources](docs/research.md) · [Manual test inputs](docs/manual-testing/input.txt) · [Answer key](docs/manual-testing/expected.md)

## Assignment review

| To review | Start here |
| --- | --- |
| How feedback changed the interface | [Results layout and accessibility](ai-chats/filesure.md#design-and-accessibility) |
| How the checker handles pasted identifiers | [Manual testing feedback](ai-chats/filesure.md#errors-found-in-manual-testing) |
| Why the checker returns only Valid or Invalid | [Validation policy discussion](ai-chats/filesure.md#validation-policy) |

## Try the checker

Stage 3 includes the responsive checker, local validation, decoding and batch processing. Start with the [research and proposed validation cases](docs/research.md). At the root route, choose **Try sample** or paste one identifier per line. Select **Check identifiers** or press Ctrl/Command + Enter.

## Design decisions

Use Next.js App Router with static export. The build produces the page shell, CSS and browser JavaScript. A single client component owns the input and submitted results through React state. Pasted identifiers stay in memory and clear on reload. Keep them out of URLs, logs, analytics and browser storage. Local rules and small bundled tables need no database, login, API route or external service. Updating a table requires a rebuild.

| Location | Responsibility |
|---|---|
| src/app | Static page, root layout and Tailwind import |
| src/components | Client checker, labeled multiline input, summary and results. Keep rendering separate from rules. |
| src/lib/identifiers | Pure TypeScript modules for batch handling, CIN and LLPIN. Each parser checks and decodes its own fields in one pass. |
| src/reference | Read-only state and company code tables with sources and confidence notes |
| src/types | Shared result and issue types. Use a discriminated union so LLP results cannot acquire CIN-only fields. |
| tests | Vitest cases in Node, starting with the research examples |

Rules import types and tables. Components call the batch function. No React imports belong in the rules.

## Using the validation library

```ts
import { validateBatch, validateIdentifier } from "@/lib/identifiers";

const single = validateIdentifier("aaa-0025");
const { results, counts } = validateBatch("AAA-0025\nU27320ZZ2017XYZ007918");
// counts = { valid: 1, invalid: 1 }
```

Both functions accept an optional second argument for the reference year. The default uses the current year in India. Each result retains the raw line and normalized value. Issue positions count Unicode code points from 1 after trimming. A length mismatch points to the first missing or extra position by length. Inserted separators can produce an additional issue.

Use `kind` to distinguish CIN, LLPIN and unknown input. For malformed lines it indicates the likely format for diagnostics. Invalid rows have `decoded: null`. Unsupported state and company type codes are errors. All-zero industry codes, registration numbers and LLP serials produce non-blocking advisories. Zero and future years are errors. Blank batches return empty results and zero counts.

## From paste to results

1. On Check, split CRLF, LF or CR lines. Keep raw text and one-based line numbers. Trim outside whitespace, uppercase ASCII letters and ignore blank lines. Retain duplicates. Prompt for input if nothing remains.
2. Recognize likely CINs by 21-character length or a listing marker followed by digits. Recognize likely LLPINs by a three-letter prefix with digits or a separator at position four. Prefer full matches first. For ambiguous input show both expected forms.
3. Validate length before fixed-position checks. Return structured issues with field, position, severity and reason. Pass the current year in India into the batch function so tests can fix the year. Keep numeric strings intact.
4. Return one result per nonblank line with original and normalized values, kind, decoded fields and issues. Errors take precedence over warnings. Derive totals from these results. Clear stale results when the input changes.
5. Show **Valid** when the format and supported code checks pass, or **Invalid** with each specific error. Each line counts once. Advisories never change the status. The checker cannot confirm registration with MCA.

## Interface

Take the white background and purple emphasis from [FileSure](https://www.filesure.in/). Use Geist typography, a visible input label and one primary action. Place results below the input in a desktop table with scoped headers and stacked labeled records on narrow screens. Keep identifiers selectable in monospace. Pair Lucide icons with text, hide decorative icons from assistive technology, provide visible keyboard focus and announce the summary through a polite live region. Use plain text for errors so color is optional.

## Local development

Use Node 24 and pnpm 11.25.0 with the locked dependency versions in pnpm-lock.yaml.

- `pnpm install --frozen-lockfile` installs dependencies.
- `pnpm dev` starts the local development server.
- `pnpm lint` checks Next.js and TypeScript rules with zero warnings allowed.
- `pnpm typecheck` checks strict TypeScript.
- `pnpm build` produces the static site in out/.
- `pnpm test` runs Vitest once and `pnpm test:watch` watches for changes.

The results show 50 entries at a time. Use the arrow on a decoded row to see the industry and registration codes or the LLP prefix and serial. Errors and warnings stay visible. Use Show more to reveal the next 50. Editing input clears stale results. The format guide opens as a native dialog and closes with Escape.
