import React from "react";
import SchemaHeader from "./SchemaHeader.jsx";
import StatusDot from "./StatusDot.jsx";
import { DATA } from "../data.js";

export default function Projects() {
  return (
    <section id="projects">
      <SchemaHeader comment="shipped systems, not side projects" name="public.projects" />
      <div className="col-labels">
        <span>id</span>
        <span>description</span>
        <span>status</span>
      </div>
      <div className="projects-grid">
        {DATA.projects.map((p) => (
          <div className="project-card" key={p.id}>
            <div className="project-id">
              <span>#{p.id}</span>
            </div>
            <h3>{p.title}</h3>
            <StatusDot status={p.status} />
            <p>{p.blurb}</p>
            <div className="tag-row">
              {p.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
