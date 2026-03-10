export default function Education() {
  return (
    <section
      id="education"
      style={{
        padding: "100px 20px",
        backgroundColor: "#0f172a",
        color: "white"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "70px",
          background: "linear-gradient(to right, #38bdf8, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        Education
      </h2>

      <div style={{ maxWidth: "850px", margin: "auto" }}>

        {/* B.Tech - Main Focus */}
        <TimelineItem
          title="Bachelor of Technology (2023 – 2027)"
          subtitle="Computer Science & Engineering"
          institution="Vasireddy Venkatadri Institute of Technology (VVIT)"
          highlight="CGPA: 8.85"
        />

        {/* Intermediate - Minimal */}
        <TimelineItem
          title="Intermediate (MPC)"
          subtitle="Narayana Junior College, Vijayawada"
        />

      </div>
    </section>
  );
}

function TimelineItem({ title, subtitle, institution, highlight }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        padding: "30px",
        borderRadius: "20px",
        marginBottom: "35px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        transition: "0.3s"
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
          fontSize: "22px",
          fontWeight: "600"
        }}
      >
        {title}
      </h3>

      {subtitle && (
        <p style={{ marginTop: "6px", fontSize: "17px" }}>
          {subtitle}
        </p>
      )}

      {institution && (
        <p
          style={{
            color: "#cbd5e1",
            marginTop: "6px",
            fontSize: "16px"
          }}
        >
          {institution}
        </p>
      )}

      {highlight && (
        <p
          style={{
            marginTop: "12px",
            color: "#a78bfa",
            fontWeight: "600",
            fontSize: "16px"
          }}
        >
          {highlight}
        </p>
      )}
    </div>
  );
}