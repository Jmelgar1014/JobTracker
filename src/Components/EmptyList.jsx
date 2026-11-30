import React from "react";

const EmptyList = () => {
  return (
    <>
      <div className="container">
        <section className="jt-panel">
          <div className="jt-list-head">
            <h2>Applications</h2>
          </div>
          <div className="jt-empty">
            <span className="jt-empty-icon" aria-hidden="true">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              >
                <rect x="2" y="4.5" width="12" height="9" rx="1.5" />
                <path d="M6 4.5V3h4v1.5M2 8.5h12" />
              </svg>
            </span>
            <h3>No applications yet</h3>
            <p>
              Add your first job application using the form above to get
              started!
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default EmptyList;
