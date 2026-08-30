import React from "react";
import SchemaHeader from "./SchemaHeader.jsx";
import { DATA } from "../data.js";

export default function Experience() {
  return (
    <section id="experience">
      <SchemaHeader comment="ordered by start_date desc" name="public.experience" />
      <div className="timeline">
        {DATA.experience.map((e) => (
          <div className={`timeline-item ${e.current ? "current" : ""}`} key={e.company}>
            <div className="timeline-dot" />
            <div className="timeline-period">{e.period}</div>
            <h3 className="timeline-role">{e.role}</h3>
            <div className="timeline-company">
              {e.company} — {e.note}
            </div>
            <ul className="timeline-points">
              {e.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
