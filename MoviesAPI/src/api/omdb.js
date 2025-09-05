const OMDB_API_KEY = "c9d0274";
const BASE = "https://www.omdbapi.com/";

export async function searchMovies(query, page = 1) {
  const url = `${BASE}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(
    query
  )}&type=movie&page=${page}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("❌ Falha na comunicação com o servidor.");
  }

  const data = await res.json();
  if (data.Response === "False") {
    throw new Error(data.Error || "Nenhum filme encontrado.");
  }

  const totalResults = Number(data.totalResults || 0);
  return { results: data.Search, totalResults };
}

export async function getMovieById(imdbID) {
  const url = `${BASE}?apikey=${OMDB_API_KEY}&i=${encodeURIComponent(
    imdbID
  )}&plot=full`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("❌ Falha na comunicação com o servidor.");
  }

  const data = await res.json();
  if (data.Response === "False") {
    throw new Error(data.Error || "Filme não encontrado.");
  }

  return data;
}
