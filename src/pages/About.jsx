function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#020617",
        color: "white",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1>About MovieVerse 🎬</h1>

      <p
        style={{
          marginTop: "20px",
          fontSize: "18px",
          color: "#cbd5e1",
          lineHeight: "1.7",
        }}
      >
        MovieVerse is a React movie application built with
        React Hooks and React Router.
      </p>
    </div>
  );
}

export default About;