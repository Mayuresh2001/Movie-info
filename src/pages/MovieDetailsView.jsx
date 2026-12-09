import { useEffect, useState } from "react";
import { ArrowLeft, Award, Play } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import placeholder from "../poster_placeholder.png";
import { useTheme } from "../hooks/useTheme";

const MovieDetailsView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    const fetchMovieDetails = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const API_KEY = import.meta.env.VITE_API_KEY;
        const res = await axios.get(`${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`, {
          signal: controller.signal,
        });
        if (res.data && res.data.Response !== "False") {
          setMovie(res.data);
        } else {
          setError(res.data?.Error || "Movie details not found");
        }
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err?.message || "Failed to load movie details");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchMovieDetails();

    return () => {
      controller.abort();
    };
  }, [id]);

  const handleWatchNow = (movieItem) => {
    const target = movieItem || movie;
    if (!target) return;
    const { Type, imdbID } = target;

    const removePrefix = (str) => (str ? str.replace(/^tt/, "") : "");
    const urlHandler = (type) => {
      const videoId = type === "movie" ? imdbID : removePrefix(imdbID);
      const watchNowUrl = `https://vixsrc.to/${type}/${videoId}`;
      window.open(watchNowUrl, "_blank");
    };

    if (Type === "series") {
      urlHandler("tv");
    } else {
      urlHandler("movie");
    }
  };

  const handleBack = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (isLoading) {
    return (
      <div className={`Home ${theme} min-h-screen`}>
        <Navbar />
        <Loader theme={theme} />
      </div>
    );
  }

  if (error || (!movie && !isLoading)) {
    return (
      <div className={`Home ${theme} min-h-screen`}>
        <Navbar />
        <div className={`detail-container ${isDark ? "detail-dark" : "detail-light"}`}>
          <button className="detail-back-btn" onClick={handleBack}>
            <ArrowLeft size={16} strokeWidth={2} />
            Back to results
          </button>
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <h2 className="text-2xl font-bold mb-3">{error || "Movie not found"}</h2>
            <button
              className="px-5 py-2.5 rounded-lg bg-[var(--red)] text-white hover:opacity-90 transition-opacity font-medium cursor-pointer"
              onClick={() => navigate("/")}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`Home ${theme} min-h-screen`}>
      <Navbar />
      <div className={`detail-container ${isDark ? "detail-dark" : "detail-light"}`}>
        {/* Back button */}
        <button
          className="detail-back-btn"
          onClick={handleBack}
        >
          <ArrowLeft size={16} strokeWidth={2} />
          Back to results
        </button>

        {/* Hero section */}
        <div className="detail-hero">
          {/* Poster */}
          <div className="detail-poster-wrap">
            <img
              className="detail-poster select-none [-webkit-user-drag:none]"
              src={!movie?.Poster || movie?.Poster === "N/A" ? placeholder : movie?.Poster}
              alt={movie?.Title}
              onError={(e) => { e.target.onerror = null; e.target.src = placeholder; }}
            />
          </div>

          {/* Meta */}
          <div className="detail-meta-wrap">
            <h1 className="detail-title">{movie?.Title}</h1>
            <div className="detail-year">{movie?.Year}</div>

            {/* Badges row */}
            <div className="detail-badges">
              {movie?.Rated && movie?.Rated !== "N/A" && (
                <span className="detail-badge rated">{movie?.Rated}</span>
              )}
              {movie?.Type && (
                <span className="detail-badge type" style={{ textTransform: "capitalize" }}>
                  {movie?.Type}
                </span>
              )}
              {movie?.Runtime && movie?.Runtime !== "N/A" && (
                <span className="detail-badge">{movie?.Runtime}</span>
              )}
              {movie?.Genre &&
                movie?.Genre !== "N/A" &&
                movie?.Genre.split(",").map((g) => (
                  <span key={g.trim()} className="detail-badge">
                    {g.trim()}
                  </span>
                ))}
            </div>

            {/* Actions: IMDb + Watch Now */}
            <div className="detail-actions">
              {/* IMDb rating */}
              {movie?.imdbRating && movie?.imdbRating !== "N/A" && (
                <div className="imdb-rating">
                  <span className="imdb-label">IMDb</span>
                  <span className="imdb-score">{movie?.imdbRating}</span>
                  <span className="imdb-score-sub">/ 10</span>
                </div>
              )}

              {/* Watch Now Button */}
              <button
                className="watch-now-btn"
                onClick={() => handleWatchNow(movie)}
              >
                <Play size={16} fill="currentColor" />
                <span>Watch Now</span>
              </button>
            </div>

            {/* Plot */}
            {movie?.Plot && movie?.Plot !== "N/A" && (
              <p className="detail-plot">{movie?.Plot}</p>
            )}

            {/* Info grid */}
            <div className="detail-info-grid">
              {movie?.Director && movie?.Director !== "N/A" && (
                <div className="detail-info-item">
                  <div className="detail-info-label">Director</div>
                  <div className="detail-info-value">{movie?.Director}</div>
                </div>
              )}
              {movie?.Actors && movie?.Actors !== "N/A" && (
                <div className="detail-info-item">
                  <div className="detail-info-label">Cast</div>
                  <div className="detail-info-value">{movie?.Actors}</div>
                </div>
              )}
              {movie?.Writer && movie?.Writer !== "N/A" && (
                <div className="detail-info-item">
                  <div className="detail-info-label">Writer</div>
                  <div className="detail-info-value">{movie?.Writer}</div>
                </div>
              )}
              {movie?.Language && movie?.Language !== "N/A" && (
                <div className="detail-info-item">
                  <div className="detail-info-label">Language</div>
                  <div className="detail-info-value">{movie?.Language}</div>
                </div>
              )}
              {movie?.Country && movie?.Country !== "N/A" && (
                <div className="detail-info-item">
                  <div className="detail-info-label">Country</div>
                  <div className="detail-info-value">{movie?.Country}</div>
                </div>
              )}
              {movie?.Released && movie?.Released !== "N/A" && (
                <div className="detail-info-item">
                  <div className="detail-info-label">Released</div>
                  <div className="detail-info-value">{movie?.Released}</div>
                </div>
              )}
              {movie?.BoxOffice && movie?.BoxOffice !== "N/A" && (
                <div className="detail-info-item">
                  <div className="detail-info-label">Box Office</div>
                  <div className="detail-info-value">{movie?.BoxOffice}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Awards banner */}
        {movie?.Awards && movie?.Awards !== "N/A" && (
          <div className="awards-banner">
            <Award size={20} strokeWidth={2} style={{ flexShrink: 0 }} />
            <span>{movie?.Awards}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetailsView;
