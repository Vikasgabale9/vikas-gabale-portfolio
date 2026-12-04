import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { links, navItems } from "../data";
import { EASE_TECH } from "../motion/variants";

export function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const headerRef = useRef(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveSection("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -56% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    const onScrollTop = () => {
      if (window.scrollY < 160) setActiveSection("");
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", onScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container nav-wrap">
        <a className="wordmark" href="#top" aria-label="Vikas Gabale home">
          VIKAS<span>GABALE</span>
          <b> / SOFTWARE DEVELOPER</b>
        </a>

        <div className="nav-controls">
          <nav className="nav-links desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={isActive ? "is-active" : undefined}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      className="nav-active-bar"
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.28, ease: EASE_TECH }}
                    />
                  )}
                </a>
              );
            })}
            <a href={links.resume} download className="nav-resume">
              Resume <ArrowUpRight size={14} />
            </a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${
              theme === "light" ? "dark blueprint" : "cool light"
            } theme`}
            title={`Switch to ${
              theme === "light" ? "Dark Blueprint" : "Cool Light"
            } theme`}
          >
            {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
            <span>{theme === "light" ? "DARK" : "LIGHT"}</span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EASE_TECH }}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "is-active" : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{item.index}</span>
                {item.label}
              </a>
            ))}
            <a
              href={links.resume}
              download
              className="nav-resume"
              onClick={() => setOpen(false)}
            >
              Download Resume <ArrowUpRight size={14} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
