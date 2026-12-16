const DarkModeToggle = () => {
  const toggleDarkMode = () => {
    const isDark = document.documentElement.classList.toggle("dark");

    localStorage.setItem("mode", isDark ? "dark" : "light");
  };

  return (
    <div className="">
      <button
        type="button"
        className="jt-theme-toggle"
        onClick={() => toggleDarkMode()}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z" />
        </svg>
        <span>
          DarkMode{" "}
          <span className="jt-theme-state jt-theme-state-off">OFF</span>
          <span className="jt-theme-state jt-theme-state-on">ON</span>
        </span>
      </button>
    </div>
  );
};

export default DarkModeToggle;
