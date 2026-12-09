import { Clapperboard, Tv } from "lucide-react";
import Card from "./Card";
import Loader from "../components/Loader";
import FilterTab from "../utils/FilterTabs";
// import SelectField from "../utils/SelectField";

function Cards({
  data,
  error,
  hasSearched,
  activeFilter,
  onFilterChange,
  isLoading,
  theme,
  results
}) {
  const isDark = theme === "dark";

  let allMovies = [];
  if (data && data.Search && Array.isArray(data.Search)) {
    allMovies = data.Search;
  }

  const numericResults = Number(results) || 0;

  if (isLoading) return <Loader theme={theme} />;

  return (
    <div className={`cards-section ${isDark ? "cards-dark" : "cards-light"}`}>
      {/* Filter + results bar */}
      {hasSearched && !error && (
        <div className="flex flex-wrap items-center justify-start gap-2 px-8 pt-2 pb-3 mx-auto my-0">
          <div className="flex items-center gap-2">
            {(numericResults >= 1 || activeFilter !== "all") && (
              <div className="flex flex-nowrap gap-2 border-2 rounded-full p-1 border-black/10 bg-white/5 transition-all duration-300">
                <FilterTab
                  active={activeFilter === "all"}
                  isDark={isDark}
                  onClick={() => onFilterChange("all")}
                >
                  All
                </FilterTab>

                <FilterTab
                  active={activeFilter === "movie"}
                  isDark={isDark}
                  icon={<Clapperboard size={14} />}
                  onClick={() => onFilterChange("movie")}
                >
                  Movies
                </FilterTab>

                <FilterTab
                  active={activeFilter === "series"}
                  isDark={isDark}
                  icon={<Tv size={14} />}
                  onClick={() => onFilterChange("series")}
                >
                  Series
                </FilterTab>
              </div>
            )}
          </div>
          {/* <SelectField placeholder="Select an option" label="Filter by" options={[
            { value: "all", label: "All" },
            { value: "movie", label: "Movies" },
            { value: "series", label: "Series" }
          ]} /> */}
          {results !== undefined && (
            <p className="results-info">
              <span>{results}</span> {numericResults <= 1 ? "result" : "results"} found
            </p>
          )}
        </div>
      )}

      {/* Initial prompt before first search */}
      {!hasSearched && (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Clapperboard size={48} strokeWidth={1.2} />
          </div>
          <h3>Find your next favourite</h3>
          <p>Search for any movie or TV show above to get started</p>
        </div>
      )}

      {/* Empty / Error state after searching */}
      {hasSearched && allMovies.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Clapperboard size={48} strokeWidth={1.2} />
          </div>
          <h3>{error ? "Something went wrong" : "No movies found"}</h3>
          <p>{error || data?.Error || "Try searching for something else above"}</p>
        </div>
      )}

      {/* Cards grid */}
      {allMovies.length > 0 && (
        <div className="cards-grid">
          {allMovies.map((movie, idx) => (
            <Card
              key={movie.imdbID + idx}
              data={movie}
              theme={theme}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Cards;
