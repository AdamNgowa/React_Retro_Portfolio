import React from "react";

export default function StatusRow() {
  return (
    <div className="status-row">
      <div className="status-item">
        <div className="status-dot" /> SERVERS ONLINE
      </div>
      <div className="status-item">
        <div className="status-dot blue" /> API ACTIVE
      </div>
      <div className="status-item">
        <div className="status-dot amber" /> BUILD RUNNING
      </div>
    </div>
  );
}
