import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../api/omdb.js";
import { isFavorite, addFavorite, removeFavorite } from "../storage/favorites.js";

export default function DetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [fav, setFav] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setErr("");
      try {
        const data = await getMovieById(id);
        if (!alive) return;
        setMovie(data);
        setFav(isFavorite(id));
      } catch (e) {
        setErr(e.message || "Erro ao carregar detalhes.");
      } finally {
        setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [id]);

  const toggleFav = () => {
    if (!movie) return;
    if (fav) {
      removeFavorite(movie.imdbID);
      setFav(false);
    } else {
      addFavorite({ imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Poster: movie.Poster });
      setFav(true);
    }
  };

  if (loading) return <div style={pill}>Carregando…</div>;
  if (err) return <div style={{...pill, background:"#3d1e1e", borderColor:"#5d2a2a"}}>Erro: {err}</div>;
  if (!movie) return null;

  return (
    <article style={{display:"grid", gridTemplateColumns:"180px 1fr", gap:16}}>
      <img src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/180x260?text=No+Image"} alt={movie.Title} width="180" height="260" style={{borderRadius:16, objectFit:"cover"}} />
      <div>
        <h2 style={{marginTop:0}}>{movie.Title} ({movie.Year})</h2>
        <div style={{opacity:.85, marginBottom:8}}>
          <strong>Diretor:</strong> {movie.Director}<br/>
          <strong>Elenco:</strong> {movie.Actors}<br/>
          <strong>Gênero:</strong> {movie.Genre}<br/>
          <strong>Duração:</strong> {movie.Runtime}<br/>
          <strong>Avaliação:</strong> {movie.imdbRating} / 10<br/>
        </div>
        <p style={{lineHeight:1.5}}>{movie.Plot}</p>
        <button onClick={toggleFav} style={{padding:"10px 16px", borderRadius:12, border:"1px solid #30363d", background: fav ? "#238636" : "#1f6feb", color:"#fff", cursor:"pointer"}}>
          {fav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        </button>
      </div>
    </article>
  );
}

const pill = {padding:"10px 12px", borderRadius:12, border:"1px solid #30363d", background:"#1b2838", display:"inline-block", marginBottom:12};
