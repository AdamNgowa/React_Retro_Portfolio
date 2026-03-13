import React from "react";

export default function TerminalBox() {
  return (
    <div className="terminal-box" data-label="// SYSTEM.BOOT">
      <div className="typing-line">
        <span className="prompt">root@duma:~$</span>{" "}
        <span className="cmd">initialize --core services</span>
      </div>
      <div className="typing-line">
        <span className="prompt">root@duma:~$</span>{" "}
        <span className="cmd">load modules --all</span>
      </div>
      <div className="typing-line">
        <span className="prompt">root@duma:~$</span> ✓ All systems operational.
        Welcome.
      </div>
    </div>
  );
}
