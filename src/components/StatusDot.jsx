import React from "react";

const COLOR_MAP = {
  shipped: "#3ed9ae",
  "in production": "#3ed9ae",
  documented: "#e8a857",
  internal: "#7891a3",
};

export default function StatusDot({ status }) {
  return (
    <span className="status">
      <span className="status-dot" style={{ background: COLOR_MAP[status] || "#7891a3" }} />
      {status}
    </span>
  );
}
