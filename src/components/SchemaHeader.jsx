import React from "react";
import { useInView } from "../hooks.js";

export default function SchemaHeader({ comment, name }) {
  const [ref, inView] = useInView(0.3);
  return (
    <div ref={ref} className={`schema-header ${inView ? "in" : ""}`}>
      <div className="sql-comment">-- {comment}</div>
      <h2 className="schema-name">{name}</h2>
    </div>
  );
}
