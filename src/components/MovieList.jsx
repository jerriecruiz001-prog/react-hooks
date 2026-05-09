import MovieCard from "./MovieCard";

function MovieList({
  movies,
  onDelete,
}) {
  if (movies.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
          color: "#94a3b8",
          fontSize: "22px",
        }}
      >
        No movies found 🎬
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "25px",
      }}
    >
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MovieList;