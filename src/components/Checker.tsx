"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, BookOpen, List, LockKeyhole, Trash2, WandSparkles, X } from "lucide-react";
import { validateBatch } from "@/lib/identifiers";
import Results from "./Results";

const examples = "U27320CT2017PLC007918\nAAA-0025\nL62010TG1983PLC003912";
const sample = examples + "\nAAA0025\nU27320ZZ2017PLC007918";

export default function Checker() {
  const guide = useRef<HTMLDialogElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [batch, setBatch] = useState<ReturnType<typeof validateBatch>>();
  const lines = input.split("\n");
  const count = lines.filter(line => line.trim()).length;

  function edit(value: string) {
    setBatch(undefined);
    setError(false);
    setInput(value);
  }

  function check() {
    if (!count) {
      setError(true);
      editor.current?.focus();
      return;
    }
    setBatch(validateBatch(input));
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <>
      <header className="border-b border-line">
        <div className="nav flex items-center justify-between mx-auto">
          <div className="brand flex items-center gap-2">
            <Image unoptimized className="logo" src="/filesure.png" width="37" height="37" alt="" />
            FileSure
          </div>
          <button className="action" onClick={() => guide.current?.showModal()}>
            <BookOpen size={18} /> Format guide
          </button>
        </div>
      </header>
      <dialog ref={guide} aria-labelledby="guide-title" onClick={event => {
        if (event.target === guide.current) guide.current.close();
      }}>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <h2 id="guide-title">Format guide</h2>
            <button className="action" aria-label="Close guide" onClick={() => guide.current?.close()}><X /></button>
          </div>
          <h3>CIN · Corporate Identity Number</h3>
          <code>U27320CT2017PLC007918</code>
          <dl className="guide">
            {[
              ["U", "Unlisted (L means listed)"], ["27320", "Industry code"],
              ["CT", "State or union territory"], ["2017", "Incorporation year"],
              ["PLC", "Company type"], ["007918", "Registration number"],
            ].map(([key, label]) =>
              <div key={key}><dt>{key}</dt><dd>{label}</dd></div>)}
          </dl>
          <h3>LLPIN · LLP Identification Number</h3>
          <code>AAA-0025</code>
          <p>Enter three letters, a hyphen (-) and four digits. An LLPIN does not encode a state, listing status or year.</p>
          <p>Use one identifier per line. Lowercase letters and surrounding spaces are accepted. Valid means the format and supported codes pass these checks. Advisories highlight digits to double-check without changing the result.</p>
        </div>
      </dialog>
      <main className="mx-auto">
        <div className="intro text-center">
          <h1>CIN &amp; LLPIN <span>Checker</span></h1>
          <p>Validate and decode Indian company and LLP identifiers in bulk.</p>
        </div>
        <form className="panel" onSubmit={event => { event.preventDefault(); check(); }}>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <label htmlFor="identifiers"><List size={21} />Enter identifiers</label>
            {input.trim() ? <button type="button" className="action muted" onClick={() => { edit(""); editor.current?.focus(); }}>
              <Trash2 size={16} />Clear all
            </button> : <button type="button" className="action" onClick={() => { edit(sample); editor.current?.focus(); }}>
              <WandSparkles size={16} />Try sample
            </button>}
          </div>
          <p id="hint">Paste one CIN or LLPIN per line. You can mix both formats.</p>
          <div className={error ? "editor error" : "editor"}>
            <div ref={gutter} aria-hidden="true">{Array.from({ length: Math.max(lines.length, input ? 1 : 3) }, (_, i) => i + 1).join("\n")}</div>
            <textarea id="identifiers" ref={editor} value={input} placeholder={examples}
              aria-describedby={error ? "hint error" : "hint"} aria-invalid={error}
              wrap="off" spellCheck={false} autoComplete="off" autoCorrect="off"
              onChange={event => edit(event.target.value)}
              onScroll={event => { if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop; }}
              onKeyDown={event => {
                if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                  event.preventDefault();
                  check();
                }
              }} />
          </div>
          {error && <p id="error" role="alert">Enter at least one CIN or LLPIN to check.</p>}
          <div className="controls flex items-center justify-between gap-3">
            <span>{count} identifier{count === 1 ? "" : "s"}</span>
            <button className="primary" type="submit">Check identifiers <ArrowRight size={18} /></button>
          </div>
        </form>
        <section className="panel results" aria-labelledby="results">
          <h2 id="results" tabIndex={-1} ref={heading}>Results</h2>
          <div role="status" className="sr-only">{batch && `Checked ${batch.results.length} identifiers. ${batch.counts.valid} valid, ${batch.counts.invalid} invalid.`}</div>
          <Results key={batch ? "checked" : "empty"} batch={batch} />
        </section>
        <footer><LockKeyhole size={15} /> <span>This tool checks formats and supported codes in your browser. It does not verify MCA registration.</span></footer>
      </main>
    </>
  );
}
