import { Link } from "react-router-dom";
import {
  isFavorite,
  addFavorite,
  removeFavorite,
} from "../storage/favorites.js";
import { useState, useEffect } from "react";

export default function MovieCard({ movie }) {
  const { Title, Year, Poster, imdbID } = movie;
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(isFavorite(imdbID));
  }, [imdbID]);

  const toggleFav = () => {
    if (fav) {
      removeFavorite(imdbID);
      setFav(false);
    } else {
      addFavorite({ Title, Year, Poster, imdbID });
      setFav(true);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "90px 1fr",
        gap: 12,
        border: "1px solid #30363d",
        borderRadius: 16,
        padding: 12,
        background: "#161b22",
      }}
    >
      <img
        src={
          Poster !== "N/A"
            ? Poster
            : "https://via.placeholder.com/90x135?text=No+Image"
        }
        alt={Title}
        width="90"
        height="135"
        style={{ borderRadius: 12, objectFit: "cover" }}
      />
      <div>
        <h3 style={{ margin: "0 0 4px 0", color: "#e6edf3" }}>{Title}</h3>
        <div style={{ opacity: 0.8, marginBottom: 8 }}>{Year}</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link
            to={`/movie/${imdbID}`}
            style={{
              textDecoration: "none",
              padding: "6px 10px",
              borderRadius: 12,
              border: "1px solid #30363d",
              color: "#e6edf3",
            }}
          >
            Ver detalhes
          </Link>
          <button
            onClick={toggleFav}
            style={{
              padding: "6px 10px",
              borderRadius: 12,
              border: "1px solid #30363d",
              background: fav ? "#238636" : "transparent",
              color: "#e6edf3",
              cursor: "pointer",
            }}
          >
            {fav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          </button>
        </div>
      </div>
    </div>
  );
}
