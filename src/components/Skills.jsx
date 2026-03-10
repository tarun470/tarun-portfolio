export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "80px 20px",
        background: "#0f172a",
        color: "white",
        textAlign: "center"
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "60px",
          background: "linear-gradient(to right, #38bdf8, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        Technical Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "30px",
          maxWidth: "1100px",
          margin: "auto"
        }}
      >
        <SkillCard title="💻 Programming" skills={["Java", "JavaScript", "SQL"]} />

        <SkillCard title="🌐 Frontend" skills={["React.js", "HTML", "CSS"]} />

        <SkillCard title="⚙ Backend" skills={["Node.js", "Express.js"]} />

        <SkillCard title="🗄 Databases" skills={["Oracle DB", "MongoDB Atlas"]} />

        <SkillCard
          title="🛠 Tools & Tech"
          skills={["Git", "GitHub", "VS Code", "Twilio API", "Socket.IO"]}
        />

        <SkillCard
          title="🧠 Core Strengths"
          skills={[
            "Problem Solving",
            "DSA",
            "System Design Basics",
            "API Integration",
            "Real-time Apps"
          ]}
        />
      </div>
    </section>
  );
}

function SkillCard({ title, skills }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        padding: "30px",
        borderRadius: "20px",
        textAlign: "left",
        transition: "0.3s",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-8px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      <h3 style={{ color: "#38bdf8", marginBottom: "15px" }}>
        {title}
      </h3>

      <div>
        {skills.map((skill, index) => (
          <span
            key={index}
            style={{
              display: "inline-block",
              padding: "6px 14px",
              marginRight: "8px",
              marginBottom: "8px",
              borderRadius: "20px",
              fontSize: "14px",
              background: "#1e293b",
              color: "#a78bfa"
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}