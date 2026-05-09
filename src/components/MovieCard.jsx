function MovieCard({
  movie,
  onDelete,
}) {
  return (
    <div
      style={{
        background:
          "linear-gradient(180deg,#1e293b,#0f172a)",
        borderRadius: "20px",
        overflow: "hidden",
        transition: "0.35s",
        cursor: "pointer",
        border: "1px solid #334155",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-10px)";
        e.currentTarget.style.boxShadow =
          "0 20px 40px rgba(59,130,246,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0px)";
        e.currentTarget.style.boxShadow =
          "0 10px 30px rgba(0,0,0,0.3)";
      }}
    >
      <div
        style={{
          overflow: "hidden",
        }}
      >
        <img
          src={movie.posterURL}
          alt={movie.title}
          style={{
            width: "100%",
            height: "350px",
            objectFit: "cover",
            transition: "0.4s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "scale(1.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "scale(1)";
          }}
        />
      </div>

      <div
        style={{
          padding: "20px",
        }}
      >
        <h2
          style={{
            fontSize: "24px",
            marginBottom: "10px",
          }}
        >
          {movie.title}
        </h2>

        <p
          style={{
            color: "#cbd5e1",
            lineHeight: "1.6",
            marginBottom: "16px",
          }}
        >
          {movie.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(90deg,#facc15,#eab308)",
              color: "black",
              padding: "8px 14px",
              borderRadius: "30px",
              fontWeight: "bold",
            }}
          >
            ⭐ {movie.rating}
          </span>

          <button
            onClick={() => onDelete(movie.id)}
            style={{
              border: "none",
              padding: "10px 16px",
              borderRadius: "10px",
              background:
                "linear-gradient(90deg,#ef4444,#dc2626)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;