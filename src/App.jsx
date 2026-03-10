import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        backgroundColor: "#0f172a",
        scrollBehavior: "smooth",
        width: "100%",
        overflowX: "hidden"
      }}
    >
      <Navbar />

      <main style={{ width: "100%" }}>
        <Hero />
        <SectionWrapper id="about"><About /></SectionWrapper>
        <SectionWrapper id="education"><Education /></SectionWrapper>
        <SectionWrapper id="skills"><Skills /></SectionWrapper>
        <SectionWrapper id="projects"><Projects /></SectionWrapper>
        <SectionWrapper id="contact"><Contact /></SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}

function SectionWrapper({ children, id }) {
  return (
    <div
      id={id}
      style={{
        padding: "100px 20px",
        width: "100%",
        boxSizing: "border-box"
      }}
    >
      {children}
    </div>
  );
}

function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "30px 20px",
        background: "#111827",
        color: "#94a3b8",
        fontSize: "14px",
        width: "100%"
      }}
    >
      © {new Date().getFullYear()} Tarun Duggempudi. All rights reserved.
    </footer>
  );
}

export default App;