import { useParams, Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();

  const movies = [
    {
      id: 1,
      title: "Inception",
      description:
        "Dom Cobb is a skilled thief who enters people's dreams to steal valuable secrets hidden deep inside their subconscious minds. He is given one final mission that could restore his normal life: planting an idea into someone’s mind instead of stealing one. The journey takes the team through multiple dream layers filled with action, danger, and emotional conflict.",
      trailer:
        "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 2,
      title: "Avatar",
      description:
        "Jake Sully, a former marine, travels to the distant planet Pandora where humans are mining valuable resources. Through an Avatar body, he connects with the Na’vi people and discovers their deep spiritual connection with nature. Torn between his mission and his growing loyalty to Pandora, Jake must choose where he truly belongs.",
      trailer:
        "https://www.youtube.com/embed/5PSNL1qE6VY",
    },
    {
      id: 3,
      title: "Titanic",
      description:
        "Jack and Rose come from completely different social classes but meet aboard the luxurious Titanic ship during its tragic maiden voyage. Their emotional love story unfolds while the ship faces one of history’s greatest disasters. The film combines romance, sacrifice, survival, and unforgettable moments at sea.",
      trailer:
        "https://www.youtube.com/embed/kVrqfYjkTdQ",
    },
    {
      id: 4,
      title: "Batman",
      description:
        "Bruce Wayne secretly becomes Batman, Gotham City’s masked vigilante, after witnessing tragedy in his childhood. Using advanced technology, intelligence, and martial arts, he fights dangerous criminals threatening the city. Batman struggles to balance justice, fear, and his own inner darkness while protecting innocent citizens.",
      trailer:
        "https://www.youtube.com/embed/EXeTwQWrcwY",
    },
    {
      id: 5,
      title: "Joker",
      description:
        "Arthur Fleck is a lonely comedian struggling with mental illness and rejection in Gotham City. Constantly ignored and mistreated by society, he slowly transforms into the chaotic criminal known as the Joker. The movie explores isolation, pain, and how society can shape a person’s descent into madness.",
      trailer:
        "https://www.youtube.com/embed/zAGVQLHvwOY",
    },
    {
      id: 6,
      title: "Interstellar",
      description:
        "As Earth faces environmental collapse, a team of astronauts travels through a mysterious wormhole searching for a new habitable planet for humanity. Cooper, the mission leader, must balance his love for his family with the responsibility of saving mankind. The story explores science, time, sacrifice, and emotional human connections.",
      trailer:
        "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
    {
      id: 7,
      title: "Doctor Strange",
      description:
        "After a terrible accident destroys his hands, brilliant surgeon Stephen Strange searches for healing and discovers the hidden world of magic and mystic arts. Under the guidance of powerful mentors, he learns to protect Earth from supernatural threats using powerful spells and ancient knowledge.",
      trailer:
        "https://www.youtube.com/embed/HSzx-zryEgM",
    },
    {
      id: 8,
      title: "Avengers",
      description:
        "Earth’s mightiest heroes including Iron Man, Captain America, Thor, Hulk, Black Widow, and Hawkeye join forces to stop Loki and an alien invasion threatening humanity. Despite their different personalities and conflicts, the Avengers must work together to save the planet from destruction.",
      trailer:
        "https://www.youtube.com/embed/eOrNdBpGMv8",
    },
    {
      id: 9,
      title: "Black Panther",
      description:
        "T’Challa returns to Wakanda to become king after the death of his father. As Black Panther, he must defend his technologically advanced nation from powerful enemies who threaten its future. The film explores leadership, tradition, responsibility, and cultural identity.",
      trailer:
        "https://www.youtube.com/embed/xjDjIWPwcPU",
    },
    {
      id: 10,
      title: "Spider Man",
      description:
        "Teenager Peter Parker struggles to manage school, friendships, and everyday life while secretly protecting New York City as Spider-Man. With incredible powers comes great responsibility, forcing him to make difficult choices between personal happiness and heroic duty.",
      trailer:
        "https://www.youtube.com/embed/JfVOs4VSpmA",
    },
    {
      id: 11,
      title: "Venom",
      description:
        "Investigative journalist Eddie Brock becomes the host of Venom, a powerful alien symbiote with incredible strength and unpredictable behavior. Together they form an unusual partnership while battling dangerous enemies and learning to coexist despite their differences.",
      trailer:
        "https://www.youtube.com/embed/u9Mv98Gr5pY",
    },
    {
      id: 12,
      title: "Aquaman",
      description:
        "Arthur Curry, born between the human world and Atlantis, discovers his destiny as the rightful heir to the underwater kingdom. To prevent war between land and sea, he must embrace his powers and unite divided kingdoms as Aquaman.",
      trailer:
        "https://www.youtube.com/embed/WDkg3h8PCVU",
    },
    {
      id: 13,
      title: "Frozen",
      description:
        "Princess Elsa hides magical ice powers that accidentally trap her kingdom in eternal winter. Her fearless sister Anna embarks on a dangerous journey to save her and restore peace. Along the way they discover the true meaning of family, courage, and unconditional love.",
      trailer:
        "https://www.youtube.com/embed/TbQm5doF_Uc",
    },
    {
      id: 14,
      title: "John Wick",
      description:
        "John Wick, a legendary retired hitman, returns to the criminal underworld after a personal tragedy destroys the peaceful life he tried to build. Using unmatched combat skills, he hunts those responsible while facing dangerous enemies from his violent past.",
      trailer:
        "https://www.youtube.com/embed/2AUmvWm5ZDQ",
    },
    {
      id: 15,
      title: "Matrix",
      description:
        "Computer hacker Neo discovers that the world he lives in is actually a simulated reality controlled by intelligent machines. Guided by Morpheus and Trinity, he joins a rebellion fighting to free humanity and uncover the truth about the Matrix.",
      trailer:
        "https://www.youtube.com/embed/vKQi3bBA1y8",
    },
    {
      id: 16,
      title: "Moana",
      description:
        "Moana, the adventurous daughter of a Polynesian chief, sets sail across the ocean to save her island from destruction. Alongside the demigod Maui, she faces dangerous challenges while discovering her identity, courage, and connection to the sea.",
      trailer:
        "https://www.youtube.com/embed/LKFuXETZUsI",
    },
    {
      id: 17,
      title: "Fast & Furious",
      description:
        "Dominic Toretto and his crew begin as underground street racers but eventually become highly skilled drivers carrying out dangerous global missions. Their loyalty, teamwork, and love for family help them survive intense action, fast cars, and powerful enemies.",
      trailer:
        "https://www.youtube.com/embed/2TAOizOnNPo",
    },
    {
      id: 18,
      title: "Transformers",
      description:
        "The Autobots and Decepticons, two powerful alien robot factions from Cybertron, bring their war to Earth. A young human named Sam Witwicky becomes involved in the conflict as humanity fights alongside Optimus Prime to protect the planet from destruction.",
      trailer:
        "https://www.youtube.com/embed/v8ItGrI-Ou0",
    },
    {
      id: 19,
      title: "Lion King",
      description:
        "After the tragic death of his father, young lion prince Simba runs away from his kingdom believing he caused the disaster. As he grows older, he learns the importance of responsibility, courage, and embracing his destiny to reclaim Pride Rock from evil rule.",
      trailer:
        "https://www.youtube.com/embed/7TavVZMewpY",
    },
    {
      id: 20,
      title: "Guardians Galaxy",
      description:
        "Peter Quill teams up with an unlikely group of outlaws including Gamora, Drax, Rocket, and Groot after stealing a powerful object wanted by dangerous enemies. Together they become the Guardians of the Galaxy, protecting the universe with humor, teamwork, and bravery.",
      trailer:
        "https://www.youtube.com/embed/d96cjJhvlMA",
    },
  ];

  const movie = movies.find(
    (movie) => movie.id === Number(id)
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "white",
        padding: "40px",
      }}
    >
      <h1>{movie.title}</h1>

      <p
        style={{
          marginTop: "20px",
          fontSize: "18px",
          lineHeight: "1.8",
        }}
      >
        {movie.description}
      </p>

      <iframe
        width="100%"
        height="500"
        src={movie.trailer}
        title={movie.title}
        frameBorder="0"
        allowFullScreen
        style={{
          marginTop: "30px",
          borderRadius: "20px",
        }}
      ></iframe>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "30px",
          padding: "14px 20px",
          backgroundColor: "#2563eb",
          color: "white",
          textDecoration: "none",
          borderRadius: "10px",
          fontWeight: "bold",
        }}
      >
        ← Back Home
      </Link>
    </div>
  );
}

export default MovieDetails;
