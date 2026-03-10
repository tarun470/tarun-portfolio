export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "40px 20px"
      }}
    >
      {/* Name */}
      <h1
        style={{
          fontSize: "64px",
          marginBottom: "15px",
          background: "linear-gradient(to right, #38bdf8, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        Tarun Duggempudi
      </h1>

      {/* Role */}
      <p style={{ fontSize: "22px", color: "#cbd5e1", marginBottom: "15px" }}>
        B.Tech CSE | Aspiring Software Engineer
      </p>

      {/* Highlight Line */}
      <p style={{ fontSize: "18px", marginBottom: "40px", color: "#94a3b8" }}>
        450+ LeetCode Problems • Full-Stack Development • Real-Time Applications
      </p>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <HeroButton
          link="https://www.linkedin.com/in/tarun-duggempudi-7439a22a8"
          text="LinkedIn"
          primary
        />
        <HeroButton
          link="https://leetcode.com/u/TARUN_CHOWDARY/"
          text="LeetCode"
        />
        <HeroButton
          link="https://github.com/tarun470"
          text="GitHub"
        />
        <HeroButton
          link="/Tarun_Resume.pdf"
          text="Download Resume"
        />
      </div>
    </section>
  );
}

function HeroButton({ link, text, primary }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      <button
        style={{
          padding: "12px 28px",
          borderRadius: "30px",
          border: primary ? "none" : "2px solid #38bdf8",
          background: primary ? "#38bdf8" : "transparent",
          color: "white",
          cursor: "pointer",
          fontWeight: "600",
          transition: "0.3s"
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "scale(1.08)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "scale(1)")
        }
      >
        {text}
      </button>
    </a>
  );
}