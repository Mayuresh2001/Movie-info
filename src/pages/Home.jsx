import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import axios from "axios";
import Navbar from "../components/Navbar";
import Searchbar from "../components/Searchbar";
import Cards from "../components/Cards";
import Pagination from "../components/Pagination";
import { useTheme } from "../hooks/useTheme";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { theme } = useTheme();

  const query = searchParams.get("s") || "";
  const activeFilter = searchParams.get("type") || "all";
  const currentPage = Math.max(1, Number(searchParams.get("page")) || 1);

  useEffect(() => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      setData(null);
      setError(null);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    async function getData() {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const API_KEY = import.meta.env.VITE_API_KEY;
        const apiParams = new URLSearchParams({
          apikey: API_KEY,
          s: trimmedQuery,
          page: String(currentPage),
        });
        if (activeFilter !== "all") {
          apiParams.set("type", activeFilter);
        }

        const url = `${API_URL}?${apiParams.toString()}`;
        const response = await axios.get(url, { signal: controller.signal });
        setData(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setData(null);
          setError(err?.message || "Failed to fetch movies. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    getData();

    return () => {
      controller.abort();
    };
  }, [query, activeFilter, currentPage]);

  const handleSearch = (nextQuery) => {
    const trimmed = nextQuery.trim();
    setSearchParams(() => {
      const next = new URLSearchParams();
      if (trimmed) next.set("s", trimmed);
      return next;
    });
  };

  const handleFilterChange = (type) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (type === "all") {
        next.delete("type");
      } else {
        next.set("type", type);
      }
      next.delete("page");
      return next;
    });
  };

  const handlePageChange = (page) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (page <= 1) {
        next.delete("page");
      } else {
        next.set("page", String(page));
      }
      return next;
    });
  };

  const totalResults = Number(data?.totalResults) || 0;

  return (
    <div className={`Home ${theme} min-h-screen`}>
      <Navbar theme={theme} />
      <Searchbar
        query={query}
        onSearch={handleSearch}
        theme={theme}
      />
      <Cards
        data={data}
        error={error}
        hasSearched={Boolean(query.trim())}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        isLoading={isLoading}
        theme={theme}
        results={data?.totalResults}
      />
      {totalResults >= 11 && (
        <Pagination
          results={totalResults}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          theme={theme}
        />
      )}
    </div>
  );
}

export default Home;
