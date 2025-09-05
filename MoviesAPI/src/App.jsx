import { HashRouter, Routes, Route, NavLink } from "react-router-dom";
import SearchPage from "./pages/SearchPage.jsx";
import DetailsPage from "./pages/DetailsPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";

export default function App() {
  const linkStyle = ({ isActive }) => ({
    padding: "8px 12px",
    borderRadius: "12px",
    textDecoration: "none",
    color: isActive ? "#0e1117" : "#e6edf3",
    background: isActive ? "#58a6ff" : "transparent",
    border: "1px solid #30363d",
    marginRight: 8,
  });

  return (
    <HashRouter>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px",
          borderBottom: "1px solid #30363d",
          position: "sticky",
          top: 0,
          background: "#000000ff",
          zIndex: 5,
        }}
      >
        <h1 style={{ fontSize: 20, margin: 0, color: "#e6edf3" }}>
          🎬 MyMovie
        </h1>
        <nav>
          <NavLink to="/" style={linkStyle} end>
            Buscar
          </NavLink>
          <NavLink to="/favorites" style={linkStyle}>
            Favoritos
          </NavLink>
        </nav>
      </header>

      <main style={{ maxWidth: 1000, margin: "24px auto", padding: "0 16px" }}>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/movie/:id" element={<DetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
      <footer
        style={{
          textAlign: "center",
          padding: "12px",
          borderTop: "1px solid #30363d",
          color: "#0a0a0aff",
          opacity: 0.7,
        }}
      >
        Dados por OMDb API
      </footer>
    </HashRouter>
  );
}
