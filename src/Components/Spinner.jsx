import React from "react";

const Spinner = () => {
  return (
    <div className="jt-spinner" role="status">
      <span className="jt-spinner-ring" aria-hidden="true" />
      <span className="jt-spinner-label">Loading…</span>
    </div>
  );
};

export default Spinner;
