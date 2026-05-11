import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          backgroundColor: "#020617",
          margin: 0,
          padding: 0,
          overflowX: "hidden",
        }}
      >
        <nav
          style={{
            display: "flex",
            gap: "20px",
            padding: "20px",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Home
          </Link>

          <Link
            to="/about"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            About
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/movie/:id"
            element={<MovieDetails />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;