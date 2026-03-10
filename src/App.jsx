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
        scrollBehavior: "smooth"
      }}
    >
      <Navbar />

      <main>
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
    <section
      id={id}
      style={{
        padding: "100px 0"
      }}
    >
      {children}
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "30px",
        background: "#111827",
        color: "#94a3b8",
        fontSize: "14px"
      }}
    >
      © {new Date().getFullYear()} Tarun Duggempudi. All rights reserved.
    </footer>
  );
}

export default App;