import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--paper)",
        color: "var(--ink)",
        padding: "0 1rem",
      }}
    >
      <div style={{ maxWidth: "28rem", textAlign: "center" }}>
        <p
          className="font-condensed"
          style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.4em",
            color: "var(--flame)",
          }}
        >
          Error 404
        </p>
        <h1
          className="font-display"
          style={{
            marginTop: "1.5rem",
            fontSize: "4.5rem",
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          Fuera de juego
        </h1>
        <p style={{ marginTop: "1rem", fontSize: "0.875rem", color: "var(--ink-60)" }}>
          La página que buscás no existe o fue movida.
        </p>
        <div style={{ marginTop: "2rem" }}>
          <Link
            to="/"
            className="font-condensed"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--ink)",
              color: "var(--paper)",
              padding: "0.75rem 1.5rem",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.3em",
              textDecoration: "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--flame)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--ink)")}
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
