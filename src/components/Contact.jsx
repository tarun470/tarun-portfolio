export default function Contact() {
  return (
    <section
      style={{
        padding: "100px 20px",
        backgroundColor: "#0f172a",
        color: "white",
        textAlign: "center"
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "20px",
          background: "linear-gradient(to right, #38bdf8, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        Get In Touch
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "50px",
          fontSize: "18px"
        }}
      >
        I'm open to internships, collaborations, and exciting opportunities.
        Feel free to reach out.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}
      >
        <ContactCard
          title="Email"
          value="tiruchowdary143@gmail.com"
          link="mailto:tiruchowdary143@gmail.com?subject=Opportunity%20Discussion"
        />

        <ContactCard
          title="LinkedIn"
          value="Connect on LinkedIn"
          link="https://www.linkedin.com/in/tarun-duggempudi-7439a22a8"
        />

        <ContactCard
          title="GitHub"
          value="View Projects"
          link="https://github.com/tarun470"
        />
      </div>
    </section>
  );
}

function ContactCard({ title, value, link }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        textDecoration: "none",
        color: "white",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        padding: "35px",
        borderRadius: "20px",
        width: "260px",
        transition: "all 0.3s ease",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        border: "1px solid rgba(255,255,255,0.05)"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px)";
        e.currentTarget.style.boxShadow =
          "0 15px 35px rgba(56,189,248,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 10px 25px rgba(0,0,0,0.3)";
      }}
    >
      <h3
        style={{
          fontSize: "22px",
          marginBottom: "12px",
          color: "#38bdf8",
          fontWeight: "600"
        }}
      >
        {title}
      </h3>

      <p style={{ color: "#cbd5e1", fontSize: "16px" }}>
        {value}
      </p>
    </a>
  );
}