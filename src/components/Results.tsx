import { useState } from "react";
import { CircleCheck, CircleX, ChevronDown } from "lucide-react";
import type { Field, Result } from "@/types/identifiers";
import type { validateBatch } from "@/lib/identifiers";

const labels = {
  valid: ["Valid", CircleCheck],
  invalid: ["Invalid", CircleX],
} as const;

const fields: Record<Field, string> = {
  identifier: "Identifier", listing: "Listing status", industry: "Industry code",
  state: "State code", year: "Incorporation year", companyType: "Company type",
  registration: "Registration number", prefix: "First three letters", hyphen: "LLPIN hyphen",
  serial: "Serial number",
};

function ResultRow({ row }: { row: Result }) {
  const [open, setOpen] = useState(false);
  const [label, Icon] = labels[row.status];
  const data = row.decoded;
  const extraId = `codes-${row.line}`;

  return (
    <tr>
      <td className="line"><span>Line </span>{row.line}</td>
      <th scope="row">
        <code><bdi>{row.normalized}</bdi></code>
        <small>{row.kind === "unknown" ? "Unknown format" : row.kind}</small>
      </th>
      <td className="outcome">
        <span className={row.status}><Icon aria-hidden size={16} strokeWidth={1.5} />{label}</span>
      </td>
      <td className="record">
        {data?.entityType === "Company" && (
          <dl className="entity-grid">
            <div className="entity-type">
              <dt>Company type</dt>
              <dd>{data.companyType}&nbsp;({data.companyTypeCode})</dd>
            </div>
            <div>
              <dt>State / UT</dt>
              <dd>{data.state}&nbsp;({data.stateCode})</dd>
            </div>
            <div><dt>Incorporated</dt><dd>{data.incorporationYear}</dd></div>
            <div><dt>Listing status</dt><dd>{data.listingStatus}</dd></div>
          </dl>
        )}
        {data?.entityType === "LLP" && (
          <>
            <dl className="entity-grid">
              <div className="entity-type">
                <dt>Entity type</dt>
                <dd>Limited liability partnership</dd>
              </div>
            </dl>
            <p className="llp-note">An LLPIN does not encode state, incorporation year or listing status.</p>
          </>
        )}
        {row.issues.length > 0 && <ul className="issues">
          {row.issues.map((issue, index) => <li key={index} className={issue.severity}>
            <strong>{issue.severity === "warning" && "Advisory · "}{fields[issue.field]}</strong> · {issue.reason}
          </li>)}
        </ul>}
        {data && <div id={extraId} hidden={!open} className="extras">
          {data.entityType === "Company" ? <>
            <span>Industry code <code>{data.industryCode}</code></span>
            <span>Registration number <code>{data.registrationNumber}</code></span>
          </> : <>
            <span>Prefix <code>{data.prefix}</code></span>
            <span>Serial <code>{data.serial}</code></span>
          </>}
        </div>}
      </td>
      <td className="toggle">
        {data && <button type="button" aria-expanded={open} aria-controls={extraId}
          aria-label={`Additional details for line ${row.line}`}
          title={open ? "Hide additional details" : "Show additional details"}
          onClick={() => setOpen(!open)}>
          <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
        </button>}
      </td>
    </tr>
  );
}

export default function Results({ batch }: { batch?: ReturnType<typeof validateBatch> }) {
  const [limit, setLimit] = useState(50);
  if (!batch) return <p className="empty">Check a CIN or LLPIN to see its details here</p>;

  return <>
    <div className="counts">
      <span><b>{batch.counts.valid}</b> valid</span>
      <span><b>{batch.counts.invalid}</b> invalid</span>
    </div>
    <table>
      <caption className="sr-only">Validation results by input line</caption>
      <thead><tr>
        <th scope="col">Line</th><th scope="col">Identifier</th><th scope="col">Status</th>
        <th scope="col">Entity details</th><th scope="col"><span className="sr-only">Additional details</span></th>
      </tr></thead>
      <tbody>{batch.results.slice(0, limit).map(row => <ResultRow key={row.line} row={row} />)}</tbody>
    </table>
    {limit < batch.results.length && <button className="action mt-3" onClick={() => setLimit(limit + 50)}>
      Show more ({limit} of {batch.results.length} shown)
    </button>}
  </>;
}
