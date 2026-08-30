import React from "react";
import { useScrollProgress } from "../hooks.js";

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return <div className="scroll-bar" style={{ width: `${progress}%` }} />;
}
