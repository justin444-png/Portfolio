import React from "react";
import { DATA, PULSE_PATH, ER_NODES } from "../data.js";

export default function Hero() {
  return (
    <header className="hero">
      <svg className="er-bg" viewBox="0 0 800 300" preserveAspectRatio="none">
        <line className="er-edge" x1="154" y1="41" x2="640" y2="83" />
        <line className="er-edge" x1="168" y1="253" x2="700" y2="262" />
        <line className="er-edge" x1="120" y1="64" x2="168" y2="230" />
        {ER_NODES.map((n) => (
          <g className="er-node" key={n.label}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="5" />
            <text x={n.x + 12} y={n.y + 26}>
              {n.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="hero-inner">
        <div className="hero-eyebrow">status: available</div>
        <h1>{DATA.name}</h1>
        <p className="subrole">
          {DATA.role}
          <span className="sep">/</span>
          {DATA.subrole}
        </p>
        <p className="tagline">{DATA.tagline}</p>

        <div className="hero-cta">
          <a className="btn btn-primary" href="#projects">
            View projects →
          </a>
          <a
            className="btn btn-ghost"
            href={DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View resume
          </a>
          {/* <a className="btn btn-ghost" href={`mailto:${DATA.email}`}>
            Say hello
          </a> */}
        </div>

        <div className="stats-strip">
          {DATA.stats.map((s) => (
            <div className="stat-cell" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="pulse-wrap">
          <svg
            className="pulse-svg"
            viewBox="0 0 800 80"
            preserveAspectRatio="none"
          >
            <line className="pulse-baseline" x1="0" y1="40" x2="800" y2="40" />
            <path className="pulse-line" d={PULSE_PATH} />
          </svg>
        </div>
      </div>
    </header>
  );
}
