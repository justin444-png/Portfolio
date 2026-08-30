import React from "react";

export default function Nav() {
  return (
    <nav className="pf-nav">
      <div className="pf-nav-logo">
        public<span>.</span>portfolio
      </div>
      <div className="pf-nav-links">
        <a href="#experience">experience</a>
        <a href="#stack">stack</a>
        <a href="#projects">projects</a>
        <a href="#contact">contact</a>
      </div>
    </nav>
  );
}
