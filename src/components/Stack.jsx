import React from "react";
import SchemaHeader from "./SchemaHeader.jsx";
import SkillBar from "./SkillBar.jsx";
import { DATA } from "../data.js";

export default function Stack() {
  return (
    <section id="stack">
      <SchemaHeader comment="dependencies, roughly ordered by proficiency" name="public.stack" />
      <div className="skills-list">
        {DATA.stack.map((s) => (
          <SkillBar key={s.group} group={s.group} items={s.items} level={s.level} />
        ))}
      </div>
    </section>
  );
}
