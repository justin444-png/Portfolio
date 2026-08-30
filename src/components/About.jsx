import React from "react";
import SchemaHeader from "./SchemaHeader.jsx";
import { DATA } from "../data.js";

export default function About() {
  return (
    <section id="about">
      <SchemaHeader comment="who's running this service" name="public.about" />

      <p className="about-body" style={{ color: "#7FA6C9" }}>
        {DATA.about}
      </p>

      <div className="education">
        <h3 style={{ color: "#F1F5F9" }}>Education</h3>

        <h4 style={{ color: "#7FA6C9" }}>
          Bachelor of Engineering (B.E.) – Mechanical Engineering
        </h4>

        <p style={{ color: "#7FA6C9" }}>
          SKP Engineering College, Tiruvannamalai
        </p>

        <p style={{ color: "#7FA6C9" }}>May 2012 – May 2016</p>

        <p style={{ color: "#7FA6C9" }}>CGPA: 7.5/10</p>
      </div>
    </section>
  );
}
