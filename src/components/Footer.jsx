import React from "react";
import { DATA } from "../data.js";

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} {DATA.name} — built with React
    </footer>
  );
}
