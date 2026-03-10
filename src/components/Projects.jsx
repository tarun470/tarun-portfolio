export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "80px 16px",
        background: "#0f172a",
        color: "white",
        textAlign: "center"
      }}
    >
      <h2
        style={{
          fontSize: "clamp(26px, 5vw, 42px)", // auto responsive
          marginBottom: "50px",
          background: "linear-gradient(to right, #38bdf8, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        Projects
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px",
          maxWidth: "1200px",
          margin: "auto"
        }}
      >
        <ProjectCard
          title="AI-Powered Tic-Tac-Toe (Real-Time Multiplayer)"
          description="Developed a real-time multiplayer Tic-Tac-Toe application with an AI opponent powered by the Minimax algorithm. Implemented room-based gameplay using WebSockets for seamless live interaction between players."
          tech={["React", "Node.js", "Socket.IO"]}
        />

        <ProjectCard
          title="Water Release Notification System"
          description="Built a notification platform that delivers multi-language SMS alerts to farmers regarding dam water releases and electricity availability. Integrated Twilio API for automated real-time messaging."
          tech={["JavaFX", "Oracle Database", "Twilio API"]}
        />

        <ProjectCard
          title="Online Examination Portal"
          description="Designed and developed a full-stack examination platform with secure authentication, dynamic question management, and automated result evaluation. Deployed with MongoDB Atlas for scalable cloud-based data storage."
          tech={["React", "Node.js", "Express", "MongoDB Atlas"]}
        />
      </div>
    </section>
  );
}

function ProjectCard({ title, description, tech }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        padding: "24px",
        borderRadius: "20px",
        textAlign: "left",
        transition: "all 0.3s ease",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        border: "1px solid rgba(255,255,255,0.05)"
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-6px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      <h3
        style={{
          color: "#38bdf8",
          marginBottom: "12px",
          fontSize: "clamp(18px, 4vw, 20px)",
          fontWeight: "600"
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "18px",
          lineHeight: "1.6",
          fontSize: "clamp(14px, 3.5vw, 16px)"
        }}
      >
        {description}
      </p>

      <div>
        {tech.map((item, index) => (
          <span
            key={index}
            style={{
              display: "inline-block",
              padding: "6px 12px",
              marginRight: "8px",
              marginBottom: "8px",
              borderRadius: "20px",
              fontSize: "12px",
              background: "#1e293b",
              color: "#38bdf8",
              fontWeight: "500"
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}