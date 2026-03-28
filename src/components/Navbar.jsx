import "../style/navbar.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Featured", href: "/#featured" },
  { label: "Products", href: "/products" }, // ✅ page route
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const [active, setActive]       = useState("Home");
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  /* Scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close mobile menu on resize */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <nav className="navbar__inner">

        {/* ── Logo ── */}
        <a href="#home" className="navbar__logo" onClick={() => setActive("Home")}>
          <span className="navbar__logo-text">
            Sassy <span className="navbar__logo-amp">&amp;</span> Classyyy
          </span>
        </a>

        {/* ── Desktop links ── */}
        <ul className="navbar__links" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className={`navbar__link${active === label ? " navbar__link--active" : ""}`}
                onClick={() => setActive(label)}
              >
                {label}
                <span className="navbar__link-underline" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {/* ── Right cluster ── */}
        <div className="navbar__actions">
          {/* Search icon */}
          <button className="navbar__icon-btn" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <circle cx="6.5" cy="6.5" r="4.5" />
              <line x1="10.5" y1="10.5" x2="14" y2="14" />
            </svg>
          </button>


          {/* Hamburger — mobile only */}
          <button
            className={`navbar__burger${menuOpen ? " navbar__burger--open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ── */}
      <div className={`navbar__drawer${menuOpen ? " navbar__drawer--open" : ""}`} aria-hidden={!menuOpen}>
        <ul className="navbar__drawer-links" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className={`navbar__drawer-link${active === label ? " navbar__drawer-link--active" : ""}`}
                onClick={() => { setActive(label); setMenuOpen(false); }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}