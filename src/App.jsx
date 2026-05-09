import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "Mind-bending sci-fi thriller.",
      posterURL: "https://picsum.photos/500/700?random=1",
      rating: 5,
    },
    {
      id: 2,
      title: "Avatar",
      description: "Epic science fiction adventure.",
      posterURL: "https://picsum.photos/500/700?random=2",
      rating: 4,
    },
    {
      id: 3,
      title: "Titanic",
      description: "Romantic disaster movie.",
      posterURL: "https://picsum.photos/500/700?random=3",
      rating: 5,
    },
    {
      id: 4,
      title: "Batman",
      description: "Dark superhero action.",
      posterURL: "https://picsum.photos/500/700?random=4",
      rating: 4,
    },
    {
      id: 5,
      title: "Joker",
      description: "Psychological thriller.",
      posterURL: "https://picsum.photos/500/700?random=5",
      rating: 3,
    },
    {
      id: 6,
      title: "Interstellar",
      description: "Space exploration masterpiece.",
      posterURL: "https://picsum.photos/500/700?random=6",
      rating: 5,
    },
    {
      id: 7,
      title: "Doctor Strange",
      description: "Marvel magic adventure.",
      posterURL: "https://picsum.photos/500/700?random=7",
      rating: 2,
    },
    {
      id: 8,
      title: "Avengers",
      description: "Heroes unite to save Earth.",
      posterURL: "https://picsum.photos/500/700?random=8",
      rating: 5,
    },
    {
      id: 9,
      title: "Black Panther",
      description: "Wakanda forever.",
      posterURL: "https://picsum.photos/500/700?random=9",
      rating: 4,
    },
    {
      id: 10,
      title: "Spider Man",
      description: "Friendly neighborhood hero.",
      posterURL: "https://picsum.photos/500/700?random=10",
      rating: 5,
    },
    {
      id: 11,
      title: "Venom",
      description: "Marvel anti-hero story.",
      posterURL: "https://picsum.photos/500/700?random=11",
      rating: 3,
    },
    {
      id: 12,
      title: "Aquaman",
      description: "King of Atlantis.",
      posterURL: "https://picsum.photos/500/700?random=12",
      rating: 4,
    },
    {
      id: 13,
      title: "Frozen",
      description: "Disney fantasy musical.",
      posterURL: "https://picsum.photos/500/700?random=13",
      rating: 2,
    },
    {
      id: 14,
      title: "John Wick",
      description: "Action revenge thriller.",
      posterURL: "https://picsum.photos/500/700?random=14",
      rating: 5,
    },
    {
      id: 15,
      title: "Matrix",
      description: "Reality is a simulation.",
      posterURL: "https://picsum.photos/500/700?random=15",
      rating: 5,
    },
    {
      id: 16,
      title: "Moana",
      description: "Ocean adventure animation.",
      posterURL: "https://picsum.photos/500/700?random=16",
      rating: 1,
    },
    {
      id: 17,
      title: "Fast Furious",
      description: "Street racing action.",
      posterURL: "https://picsum.photos/500/700?random=17",
      rating: 4,
    },
    {
      id: 18,
      title: "Transformers",
      description: "Robots battle on Earth.",
      posterURL: "https://picsum.photos/500/700?random=18",
      rating: 3,
    },
    {
      id: 19,
      title: "Lion King",
      description: "Disney animated classic.",
      posterURL: "https://picsum.photos/500/700?random=19",
      rating: 5,
    },
    {
      id: 20,
      title: "Guardians Galaxy",
      description: "Marvel space comedy.",
      posterURL: "https://picsum.photos/500/700?random=20",
      rating: 4,
    },
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  const filteredMovies = movies.filter((movie) => {
    const titleMatch = movie.title
      .toLowerCase()
      .includes(searchTitle.toLowerCase());

    const ratingMatch =
      searchRating === ""
        ? true
        : movie.rating === Number(searchRating);

    return titleMatch && ratingMatch;
  });

  const addMovie = () => {
    if (
      !newMovie.title ||
      !newMovie.description ||
      !newMovie.posterURL ||
      !newMovie.rating
    ) {
      alert("Please fill all fields");
      return;
    }

    const movie = {
      ...newMovie,
      id: Date.now(),
      rating: Number(newMovie.rating),
    };

    setMovies([...movies, movie]);

    setNewMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: "",
    });

    setShowModal(false);
  };

  const deleteMovie = (id) => {
    const updatedMovies = movies.filter(
      (movie) => movie.id !== id
    );

    setMovies(updatedMovies);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#020617,#0f172a,#111827)",
        padding: "30px",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "48px",
                marginBottom: "10px",
              }}
            >
              🎬 MovieVerse
            </h1>

            <p
              style={{
                color: "#94a3b8",
              }}
            >
              Browse, search, add and manage movies
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            style={{
              padding: "16px 24px",
              border: "none",
              borderRadius: "12px",
              background:
                "linear-gradient(90deg,#06b6d4,#3b82f6)",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px",
              transition: "0.3s",
            }}
          >
            + Add Movie
          </button>
        </div>

        <Filter
          searchTitle={searchTitle}
          setSearchTitle={setSearchTitle}
          searchRating={searchRating}
          setSearchRating={setSearchRating}
        />

        <MovieList
          movies={filteredMovies}
          onDelete={deleteMovie}
        />
      </div>

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.75)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            zIndex: 999,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "500px",
              backgroundColor: "#111827",
              borderRadius: "20px",
              padding: "30px",
              border: "1px solid #334155",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
              }}
            >
              Add New Movie
            </h2>

            <div
              style={{
                display: "grid",
                gap: "15px",
              }}
            >
              <input
                type="text"
                placeholder="Movie title"
                value={newMovie.title}
                onChange={(e) =>
                  setNewMovie({
                    ...newMovie,
                    title: e.target.value,
                  })
                }
                style={inputStyle}
              />

              <textarea
                placeholder="Description"
                value={newMovie.description}
                onChange={(e) =>
                  setNewMovie({
                    ...newMovie,
                    description: e.target.value,
                  })
                }
                style={{
                  ...inputStyle,
                  minHeight: "100px",
                }}
              />

              <input
                type="text"
                placeholder="Image URL"
                value={newMovie.posterURL}
                onChange={(e) =>
                  setNewMovie({
                    ...newMovie,
                    posterURL: e.target.value,
                  })
                }
                style={inputStyle}
              />

              <input
                type="number"
                placeholder="Rating 1-5"
                value={newMovie.rating}
                onChange={(e) =>
                  setNewMovie({
                    ...newMovie,
                    rating: e.target.value,
                  })
                }
                style={inputStyle}
              />

              <button
                onClick={addMovie}
                style={saveBtn}
              >
                Save Movie
              </button>

              <button
                onClick={() => setShowModal(false)}
                style={closeBtn}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  padding: "16px",
  borderRadius: "10px",
  border: "1px solid #334155",
  backgroundColor: "#0f172a",
  color: "white",
  fontSize: "15px",
};

const saveBtn = {
  padding: "15px",
  border: "none",
  borderRadius: "10px",
  background:
    "linear-gradient(90deg,#22c55e,#16a34a)",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

const closeBtn = {
  padding: "15px",
  border: "none",
  borderRadius: "10px",
  background:
    "linear-gradient(90deg,#ef4444,#dc2626)",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

export default App;