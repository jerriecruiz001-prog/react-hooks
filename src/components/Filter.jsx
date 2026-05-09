function Filter({
  searchTitle,
  setSearchTitle,
  searchRating,
  setSearchRating,
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px",
        marginBottom: "35px",
      }}
    >
      <input
        type="text"
        placeholder="🔍 Search movie title..."
        value={searchTitle}
        onChange={(e) =>
          setSearchTitle(e.target.value)
        }
        style={inputStyle}
      />

      <input
        type="number"
        placeholder="⭐ Exact rating"
        value={searchRating}
        onChange={(e) =>
          setSearchRating(e.target.value)
        }
        style={inputStyle}
      />
    </div>
  );
}

const inputStyle = {
  padding: "18px",
  borderRadius: "14px",
  border: "1px solid #334155",
  backgroundColor: "#111827",
  color: "white",
  fontSize: "16px",
  outline: "none",
};

export default Filter;