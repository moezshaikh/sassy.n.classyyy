import "../style/navbar.css";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" }, // ✅ page route
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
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
        <NavLink to="/" className="navbar__logo">
          <span className="navbar__logo-text">
            Sassy <span className="navbar__logo-amp">&amp;</span> Classyyy
          </span>
       </NavLink>

        {/* ── Desktop links ── */}
        <ul className="navbar__links" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
            <NavLink
  to={href}
  className={({ isActive }) =>
    `navbar__link${isActive ? " navbar__link--active" : ""}`
  }
>
  {label}
  <span className="navbar__link-underline" aria-hidden="true" />
</NavLink>
            </li>
          ))}
        </ul>

        {/* ── Right cluster ── */}
        <div className="navbar__actions">
        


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
              <NavLink
  to={href}
  className={({ isActive }) =>
    `navbar__drawer-link${isActive ? " navbar__drawer-link--active" : ""}`
  }
  onClick={() => setMenuOpen(false)}
>
  {label}
</NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}