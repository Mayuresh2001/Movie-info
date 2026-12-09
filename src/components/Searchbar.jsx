import { Search, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";

// Popular genre/mood quick-search chips
const QUICK_SEARCHES = [
  "Action", "Comedy", "Horror", "Sci-Fi", "Thriller", "Romance", "Drama", "Animation",
];

function Searchbar({ query = "", onSearch, theme }) {
  const isDark = theme === "dark";
  const inputRef = useRef(null);
  const debounceTimer = useRef(null);
  const lastCommittedQuery = useRef(query);

  const [value, setValue] = useState(query);
  const [isFocused, setIsFocused] = useState(false);

  // Sync input when URL search param changes externally (e.g. Navbar reset or Back)
  useEffect(() => {
    if (query !== lastCommittedQuery.current) {
      lastCommittedQuery.current = query;
      setValue(query);
    }
  }, [query]);

  // Clear pending debounce on unmount
  useEffect(() => {
    return () => clearTimeout(debounceTimer.current);
  }, []);

  // ── Ctrl+K / Cmd+K to focus ──────────────────────────────────────────────
  useEffect(() => {
    function onKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const commitSearch = (nextValue) => {
    const trimmed = nextValue.trim();
    lastCommittedQuery.current = trimmed;
    onSearch(trimmed);
  };

  function handleInput(e) {
    const v = e.target.value;
    setValue(v);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => commitSearch(v), 400);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      clearTimeout(debounceTimer.current);
      commitSearch(value);
    }
    if (e.key === "Escape") handleClear();
  }

  function handleClear() {
    setValue("");
    clearTimeout(debounceTimer.current);
    commitSearch("");
    inputRef.current?.focus();
  }

  function handleChip(label) {
    clearTimeout(debounceTimer.current);
    setValue(label);
    commitSearch(label);
    inputRef.current?.focus();
  }

  return (
    <div className={`search-section ${isDark ? "search-dark" : "search-light"}`}>

      {/* ── Hero ── */}
      <div className="search-hero-text">
        <h2>Discover <span>Movies</span> &amp; TV Shows</h2>
        <p>Search across millions of titles — press <kbd className={`search-kbd ${isDark ? "kbd-dark" : "kbd-light"}`}>Ctrl K</kbd> to focus</p>
      </div>

      {/* ── Search bar ── */}
      <div className="search-wrapper">
        <div className={`search-input-group ${isFocused ? "search-focused" : ""}`}>

          {/* Magnifier */}
          <Search className={`search-icon ${isFocused ? "search-icon-active" : ""}`} size={18} strokeWidth={2} />

          {/* Input */}
          <input
            ref={inputRef}
            id="search"
            type="text"
            value={value}
            placeholder="Search movies, TV shows, series…"
            className="search-input searchbox"
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoComplete="off"
            spellCheck="false"
            aria-label="Search movies and TV shows"
          />

          {/* Clear */}
          {value.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              title="Clear (Esc)"
              className={`search-clear-btn ${isDark ? "clear-dark" : "clear-light"}`}
              aria-label="Clear search"
            >
              <X size={13} strokeWidth={2.5} />
            </button>
          )}

          {/* Search + Filter buttons */}
          {/* <div className="search-actions-group">
            {value.length > 0 && (
              <button
                onClick={() => {setFilters(true)}}
                title="Filters"
                className={`filter-pop-btn ${isDark ? "filter-pop-dark" : "filter-pop-light"}`}
                aria-label="Filters"
              >
                <SlidersHorizontal size={18} strokeWidth={2} />
              </button>
            )} */}

          <button
            className="search-submit-btn"
            type="button"
            onClick={() => { clearTimeout(debounceTimer.current); commitSearch(value); }}
            aria-label="Search"
          >
            <Search size={15} strokeWidth={2.5} style={{ marginRight: "6px" }} />
            Search
          </button>
        </div>
      </div>

      {/* ── Quick-search chips ── */}
      <div className=" flex flex-wrap gap-2 justify-center mt-3">
        {QUICK_SEARCHES.map((chip) => (
          <button
            key={chip}
            className={`
    px-3.75 py-[5px]
    rounded-full
    text-[0.78rem]
    font-medium
    font-['Inter']
    cursor-pointer
    transition-all duration-(--transition)
    border-border
 border-2

    ${value === chip
                ? `
          bg-[linear-gradient(135deg,var(--red),var(--red-dark))]
              text-white
              shadow-[0_2px_12px_var(--red-glow)]
          border-transparent!

        `
                : isDark
                  ? `
            bg-[#ffffff0d]
            border-[#ffffff17]
            text-[#4a5f72]
            hover:bg-[#e639461a]
            hover:border-[rgba(230,57,70,0.3)]
            hover:text-[#e0e0e0]
          `
                  : `
            bg-[rgba(0,0,0,0.04)]
            border-[rgba(0,0,0,0.08)]
            text-[#8899aa]
            hover:bg-[#e6394612]
            hover:border-[#e6394638]
            hover:text-[#1a1d2e]
          `
              }
  `}
            onClick={() => handleChip(chip)}
            type="button"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Searchbar;
