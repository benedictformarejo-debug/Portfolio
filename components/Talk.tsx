"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { CONTACT, EMAIL } from "../lib/contact";

export default function Talk() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      return; // the address is still on the button to select or type
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="talk" aria-labelledby="talk-title">
      <h2 id="talk-title">Got something to build? <b>Let’s talk.</b></h2>
      <div className="talk-row">
        <a className="talk-main" href={CONTACT[0].href} target="_blank" rel="noopener noreferrer">Email me</a>
        <button type="button" className="talk-copy" onClick={copy} aria-label={`Copy ${EMAIL}`}>{EMAIL} {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}</button>
        {CONTACT.slice(1).map((c) => <a key={c.label} className="talk-link" href={c.href} target="_blank" rel="noopener noreferrer">{c.label} <ArrowUpRight aria-hidden="true" /></a>)}
      </div>
      <span role="status" className="sr-only">{copied ? "Email copied" : ""}</span>
    </section>
  );
}
