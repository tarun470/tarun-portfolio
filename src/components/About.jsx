export default function About() {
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
          marginBottom: "30px",
          background: "linear-gradient(to right, #38bdf8, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        About Me
      </h2>

      <p
        style={{
          maxWidth: "820px",
          margin: "0 auto",
          fontSize: "18px",
          lineHeight: "1.9",
          color: "#cbd5e1"
        }}
      >
        I am a passionate Computer Science undergraduate focused on solving
        challenging problems and building impactful software systems.
        I have solved
        <strong style={{ color: "#38bdf8" }}> 450+ problems on LeetCode</strong>,
        which has strengthened my analytical thinking, algorithmic knowledge,
        and ability to write optimized, efficient code.
        <br /><br />
        I specialize in developing full-stack and real-time applications using
        modern technologies. My projects reflect hands-on experience in
        building scalable systems, implementing clean architecture,
        and delivering practical solutions to real-world problems.
        <br /><br />
        I continuously work on improving my problem-solving depth,
        system design understanding, and engineering mindset.
      </p>

      {/* Stats Section */}
      <div
        style={{
          marginTop: "70px",
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}
      >
        <div style={cardStyle}>
          <h3 style={numberStyle}>450+</h3>
          <p>LeetCode Problems Solved</p>
        </div>

        <div style={cardStyle}>
          <h3 style={numberStyle}>Full-Stack</h3>
          <p>Application Development</p>
        </div>

        <div style={cardStyle}>
          <h3 style={numberStyle}>Real-Time</h3>
          <p>System Implementation</p>
        </div>
      </div>
    </section>
  );
}

const cardStyle = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
  padding: "30px 45px",
  borderRadius: "20px",
  width: "230px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
  transition: "0.3s"
};

const numberStyle = {
  fontSize: "34px",
  color: "#38bdf8",
  marginBottom: "10px",
  fontWeight: "600"
};