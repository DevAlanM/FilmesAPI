import { useEffect, useState } from "react";
import { getFavoritesArray, removeFavorite } from "../storage/favorites.js";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const [items, setItems] = useState([]);
  const refresh = () => setItems(getFavoritesArray());
  useEffect(() => { refresh(); }, []);
  const removeOne = (id) => { removeFavorite(id); refresh(); };
  if (items.length === 0) {
    return <div style={{opacity:.8}}>Você ainda não tem favoritos.</div>;
  }
  return (
    <section style={{display:"grid", gap:12}}>
      {items.map((m) => (
        <div key={m.imdbID} style={{display:"grid",gridTemplateColumns:"90px 1fr auto",gap:12,border:"1px solid #30363d",borderRadius:16,padding:12,background:"#161b22"}}>
          <img src={m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/90x135?text=No+Image"} alt={m.Title} width="90" height="135" style={{borderRadius:12, objectFit:"cover"}} />
          <div>
            <h3 style={{margin:"0 0 4px 0"}}>{m.Title}</h3>
            <div style={{opacity:.8}}>{m.Year}</div>
            <div style={{marginTop:8}}>
              <Link to={`/movie/${m.imdbID}`} style={{textDecoration:"none", padding:"6px 10px", borderRadius:12, border:"1px solid #30363d", color:"#e6edf3"}}>Ver detalhes</Link>
            </div>
          </div>
          <div>
            <button onClick={() => removeOne(m.imdbID)} style={{padding:"6px 10px", borderRadius:12, border:"1px solid #30363d", background:"#a40e26", color:"#fff", cursor:"pointer"}}>Remover</button>
          </div>
        </div>
      ))}
    </section>
  );
}
