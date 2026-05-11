import MovieCard from "./MovieCard";

function MovieList({
  movies,
  onDelete,
}) {
  if (movies.length === 0) {
    return <h1>No movies found</h1>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(260px,1fr))",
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