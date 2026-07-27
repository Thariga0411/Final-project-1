import "./eventsection.css";
const events = [
  {
    id: 1,
    image: "/event1.jpg",
    title: "AI Workshop",
    description: "Learn Artificial Intelligence with industry experts."
  },
  {
    id: 2,
    image: "/event2.jpg",
    title: "Hackathon",
    description: "Build innovative projects and compete with students."
  },
  {
    id: 3,
    image: "/event3.jpg",
    title: "Tech Talk",
    description: "Interact with professionals from leading companies."
  },
  {
    id: 4,
    image: "/event4.jpg",
    title: "Coding Contest",
    description: "Challenge yourself with exciting coding problems."
  }
];

function EventSection() {
  return (
    <section className="event-section">

      <div className="section-header">
        <h2>EVENT</h2>
      </div>

      <div className="event-container">

        {events.map((event) => (
          <div className="event-card" key={event.id}>

            <img
              src={event.image}
              alt={event.title}
            />

            <div className="event-content">

              <h3>{event.title}</h3>

              <p>{event.description}</p>

              <button>View Details</button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default EventSection;