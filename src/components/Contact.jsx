import React, { useState } from "react";
import SchemaHeader from "./SchemaHeader.jsx";
import { DATA } from "../data.js";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(DATA.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact">
      <SchemaHeader comment="how to reach the maintainer" name="public.contact" />
      <div className="contact-panel">
        <div className="contact-grid">
          <div className="contact-links">
            <button onClick={copyEmail}>
              ✉ {DATA.email} {copied && <span className="copied">copied</span>}
            </button>
            <a href={`tel:${DATA.phone.replace(/\s+/g, "")}`}>☎ {DATA.phone}</a>
            <a href={DATA.linkedin} target="_blank" rel="noreferrer">
              ↗ LinkedIn
            </a>
            <a href={DATA.github} target="_blank" rel="noreferrer">
              ↗ GitHub
            </a>
          </div>
          <div className="contact-links">
            <span style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
              {DATA.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
