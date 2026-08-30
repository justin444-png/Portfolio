import React from "react";
import { useInView } from "../hooks.js";

export default function SkillBar({ group, items, level }) {
  const [ref, inView] = useInView(0.4);
  return (
    <div className="skill-row" ref={ref}>
      <div className="skill-top">
        <h3>{group}</h3>
        <span className="skill-pct">{inView ? level : 0}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: inView ? `${level}%` : "0%" }} />
      </div>
      <div className="tag-row">
        {items.map((it) => (
          <span className="tag" key={it}>
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
