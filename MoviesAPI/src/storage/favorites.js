const KEY = "omdb_favorites_v1";

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function write(obj) {
  localStorage.setItem(KEY, JSON.stringify(obj));
}

export function isFavorite(id) {
  const map = read();
  return Boolean(map[id]);
}

export function getFavoritesArray() {
  const map = read();
  return Object.values(map);
}

export function addFavorite(movie) {
  const map = read();
  map[movie.imdbID] = movie;
  write(map);
}

export function removeFavorite(id) {
  const map = read();
  delete map[id];
  write(map);
}
