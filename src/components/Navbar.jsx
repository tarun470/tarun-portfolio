export default function Navbar() {
  return (
    <nav
      style={{
        padding: "18px 20px", // 🔥 reduced from 60px to 20px
        backdropFilter: "blur(12px)",
        background: "rgba(15, 23, 42, 0.8)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap", // 🔥 important for mobile
        position: "sticky",
        top: "0",
        zIndex: "1000",
        borderBottom: "1px solid rgba(255,255,255,0.05)"
      }}
    >
      {/* Logo / Name */}
      <h2
        style={{
          margin: 0,
          fontSize: "18px",
          fontWeight: "600",
          background: "linear-gradient(to right, #38bdf8, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}
      >
        Tarun Duggempudi
      </h2>

      {/* Navigation Links */}
      <div
        style={{
          display: "flex",
          gap: "18px", // 🔥 reduced gap
          flexWrap: "wrap", // 🔥 prevents overflow
          marginTop: "10px"
        }}
      >
        <NavLink href="#about" text="About" />
        <NavLink href="#education" text="Education" />
        <NavLink href="#skills" text="Skills" />
        <NavLink href="#projects" text="Projects" />
        <NavLink href="#contact" text="Contact" />
      </div>
    </nav>
  );
}

function NavLink({ href, text }) {
  return (
    <a
      href={href}
      style={{
        textDecoration: "none",
        color: "#cbd5e1",
        fontWeight: "500",
        fontSize: "14px", // 🔥 slightly smaller for mobile
        transition: "0.3s"
      }}
      onMouseEnter={(e) => {
        e.target.style.color = "#38bdf8";
      }}
      onMouseLeave={(e) => {
        e.target.style.color = "#cbd5e1";
      }}
    >
      {text}
    </a>
  );
}