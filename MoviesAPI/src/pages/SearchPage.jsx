import { useEffect, useState } from "react";
import { searchMovies } from "../api/omdb.js";
import MovieCard from "../components/MovieCard.jsx";
import Pagination from "../components/Pagination.jsx";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const totalPages = Math.max(1, Math.ceil(totalResults / 10));

  const doSearch = async (query, pg = 1) => {
    if (!query?.trim()) {
      setItems([]);
      setTotalResults(0);
      setErr("");
      return;
    }
    setLoading(true);
    setErr("");
    try {
      const { results, totalResults } = await searchMovies(query, pg);
      setItems(results);
      setTotalResults(totalResults);
    } catch (e) {
      setItems([]);
      setTotalResults(0);
      setErr(e.message || "Erro ao buscar.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (q.trim()) doSearch(q, page);
  }, [page, q]);

  const onSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    doSearch(q, 1);
  };

  return (
    <section style={{ maxWidth: 600, margin: "auto", padding: "0 16px 32px" }}>
      <form
        onSubmit={onSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 8,
          marginBottom: 16,
        }}
      >
        <input
          type="text"
          placeholder="Busque por título (ex: Batman)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #30363d",
            background: "#000000ff",
            color: "#e6edf3",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 16px",
            borderRadius: 12,
            border: "1px solid #30363d",
            background: "#1f6feb",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Buscar
        </button>
      </form>
      {loading && <div style={pill}>Carregando…</div>}
      {err && !loading && (
        <div
          style={{
            ...pill,
            background: "#ec0909ff",
            borderColor: "#661414ff",
            color: "#ffffffff",
          }}
        >
          Erro: {err}
        </div>
      )}
      <div style={{ display: "grid", gap: 12 }}>
        {items.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
      {!loading && !err && items.length > 0 && (
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      )}
    </section>
  );
}

const pill = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid #30363d",
  background: "#070707ff",
  color: "#e6edf3",
  display: "inline-block",
  marginBottom: 12,
};
