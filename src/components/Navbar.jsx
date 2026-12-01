import React, { useEffect, useState } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" }
];

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      setScrollPercent(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isDark = theme === "dark";

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-pill" aria-label="Main navigation">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
          {PROFILE.handle}
        </a>

        <div className={`nav-menu ${menuOpen ? "active" : ""}`} id="navMenu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "active-link" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className={`nav-contact ${activeSection === "contact" ? "active-link" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s Talk <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="nav-actions">
          <button
            id="themeToggle"
            className="theme-toggle"
            type="button"
            onClick={(e) => onToggleTheme(e)}
            aria-label={isDark ? "Switch to light pastel theme" : "Switch to dark theme"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light pastel theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <button
            id="menuBtn"
            className="menu-btn"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="navMenu"
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>

        <div className="scroll-progress" style={{ width: `${scrollPercent}%` }} aria-hidden="true" />
      </nav>
    </header>
  );
}
