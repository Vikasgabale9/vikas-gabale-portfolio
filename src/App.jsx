import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Freelance } from "./components/Freelance";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProblemSolving } from "./components/ProblemSolving";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import "./styles.css";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem("vg-theme");
      return saved === "dark" || saved === "light" ? saved : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "light" ? "#EFF3F8" : "#0E161F");
    }
    try {
      window.localStorage.setItem("vg-theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" data-theme={theme}>
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <ProblemSolving />
          <Projects />
          <Freelance />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
