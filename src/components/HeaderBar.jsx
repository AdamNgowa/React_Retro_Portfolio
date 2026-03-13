import React from "react";

export default function HeaderBar({ time }) {
  return (
    <div className="header-bar">
      <span>DUMA_TECH_OS v3.7.1</span>
      <span>{time}</span>
    </div>
  );
}
