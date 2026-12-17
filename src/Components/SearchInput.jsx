import React, { useRef } from "react";

const SearchInput = ({ setCompanyName }) => {
  const timer = useRef(null);

  const updateInput = (e) => {
    const value = e.target.value;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCompanyName(value), 300);
  };
  return (
    <div className="jt-search">
      <svg
        className="jt-search-icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="7" cy="7" r="4.5" />
        <path d="M10.5 10.5 13.5 13.5" />
      </svg>
      <input
        type="search"
        className="jt-search-input"
        placeholder="Search by company"
        aria-label="Search by company"
        onChange={updateInput}
      />
    </div>
  );
};

export default SearchInput;
