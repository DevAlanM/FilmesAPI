export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const canPrev = page > 1;
  const canNext = page < totalPages;
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 16,
      }}
    >
      <button onClick={() => onChange(1)} disabled={!canPrev} style={btnStyle}>
        « Primeiro
      </button>
      <button
        onClick={() => onChange(page - 1)}
        disabled={!canPrev}
        style={btnStyle}
      >
        ‹ Anterior
      </button>
      <span style={{ opacity: 0.8 }}>
        Página {page} de {totalPages}
      </span>
      <button
        onClick={() => onChange(page + 1)}
        disabled={!canNext}
        style={btnStyle}
      >
        Próxima ›
      </button>
      <button
        onClick={() => onChange(totalPages)}
        disabled={!canNext}
        style={btnStyle}
      >
        Último »
      </button>
    </div>
  );
}

const btnStyle = {
  padding: "6px 10px",
  borderRadius: 12,
  border: "1px solid #125bafff",
  background: "transparent",
  color: "#243c50ff",
  cursor: "pointer",
};
