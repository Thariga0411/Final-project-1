import "./aimatch.css";

const mentors = [
  {
    id: 1,
    image: "/mentor1.jpg",
    name: "Sophia",
    skill: "Machine Learning",
    rating: "⭐ 4.9"
  },
  {
    id: 2,
    image: "/mentor2.jpg",
    name: "David",
    skill: "Web Development",
    rating: "⭐ 4.8"
  },
  {
    id: 3,
    image: "/mentor3.jpg",
    name: "Emma",
    skill: "UI/UX Design",
    rating: "⭐ 4.7"
  }
];

function AIMatch() {
  return (
    <section className="match-section">

      <div className="match-header">
        <h2>AI MATCH</h2>
      </div>

      <div className="match-container">

        {mentors.map((mentor) => (
          <div className="mentor-card" key={mentor.id}>

            <img
              src={mentor.image}
              alt={mentor.name}
              className="mentor-img"
            />

            <h3>{mentor.name}</h3>

            <p>{mentor.skill}</p>

            <span>{mentor.rating}</span>

            <button>Connect</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default AIMatch;