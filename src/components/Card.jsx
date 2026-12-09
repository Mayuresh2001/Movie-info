import { useNavigate } from "react-router";
import placeholder from "../poster_placeholder.png";

function Card({ data, theme }) {
  const isDark = theme === "dark";
  const navigate = useNavigate();

  return (
    <div
      className={`movie-card ${isDark ? "card-dark" : "card-light"}`}
      onClick={() => navigate(`/detailed-view/${data.imdbID}`)}
      title={data.Title}
    >
      {/* Poster */}
      <div style={{ overflow: "hidden", position: "relative" }}>
        <img
          src={!data.Poster || data.Poster === "N/A" ? placeholder : data.Poster}
          alt={data.Title}
          loading="lazy"
          className="movie-card-poster select-none [-webkit-user-drag:none]"
          onError={(e) => { e.target.onerror = null; e.target.src = placeholder; }}
        />
        <div className="movie-card-overlay" />

        {/* Type badge */}
        {data.Type && (
          <span className="movie-card-type-badge">
            {data.Type === "series" ? "TV" : data.Type}
          </span>
        )}
      </div>

      {/* Info overlay */}
      <div className="movie-card-info">
        <div className="movie-card-title">{data.Title}</div>
        <div className="movie-card-year">{data.Year}</div>
      </div>
    </div>
  );
}

export default Card;
