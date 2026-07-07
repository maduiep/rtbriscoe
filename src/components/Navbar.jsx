import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const NAV = [
  { to: "/about", label: "About Us" },
  { to: "/businesses", label: "Our Businesses" },
  { to: "/material-handling", label: "Material Handling" },
  { to: "/technical-services", label: "Technical Services" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/news", label: "News & Media" },
  { to: "/investors", label: "Investors" },
];

const s = {
  topbar: {
    background: "#050e1a",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    fontSize: "0.75rem",
    color: "rgba(255,255,255,0.55)",
    padding: "0.45rem 0",
  },
  topbarInner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1rem",
  },
  topbarLinks: { display: "flex", alignItems: "center", gap: "1.25rem" },
  topbarLink: { color: "rgba(255,255,255,0.55)", fontSize: "0.75rem" },

  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    transition: "all 0.3s ease",
  },
  navInner: {
    display: "flex",
    alignItems: "center",
    gap: "0",
    padding: "0",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    textDecoration: "none",
    flexShrink: 0,
    marginRight: "auto",
  },
  logoMark: {
    width: 40,
    height: 40,
    background: "var(--red)",
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
    fontSize: "0.9rem",
    color: "#fff",
    letterSpacing: "-0.02em",
    flexShrink: 0,
  },
  logoText: { lineHeight: 1.15 },
  logoStrong: {
    display: "block",
    fontWeight: 800,
    fontSize: "0.95rem",
    color: "#fff",
  },
  logoSmall: {
    display: "block",
    fontSize: "0.65rem",
    color: "rgba(255,255,255,0.5)",
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },

  links: {
    display: "flex",
    alignItems: "center",
    gap: "0.15rem",
    listStyle: "none",
  },

  cta: { marginLeft: "1.25rem", flexShrink: 0 },

  ham: {
    display: "none",
    flexDirection: "column",
    gap: 5,
    padding: "0.5rem",
    cursor: "pointer",
    background: "none",
    border: "none",
  },
  hamLine: {
    width: 22,
    height: 2,
    background: "#fff",
    borderRadius: 2,
    display: "block",
    transition: "all 0.25s",
  },

  mobileMenu: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "#0A1628",
    zIndex: 999,
    display: "flex",
    flexDirection: "column",
    padding: "5rem 2rem 2rem",
    transform: "translateX(100%)",
    transition: "transform 0.35s cubic-bezier(0.77,0,0.175,1)",
    overflowY: "auto",
  },
  mobileMenuOpen: { transform: "translateX(0)" },
  mobileLink: {
    display: "block",
    padding: "0.9rem 0",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    color: "#fff",
    fontWeight: 600,
    fontSize: "1.1rem",
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navStyle = {
    ...s.nav,
    paddingTop: scrolled ? 0 : "2.2rem" /* top-bar height offset */,
    background: scrolled ? "rgba(10,22,40,0.97)" : "transparent",
    backdropFilter: scrolled ? "blur(12px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
    boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
  };

  return (
    <>
      {/* Top bar */}
      <div
        style={{
          ...s.topbar,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1001,
        }}
      >
        <div className="container" style={s.topbarInner}>
          <span>📍 RT Briscoe Group — Lagos, Nigeria</span>
          <div style={s.topbarLinks}>
            <a href="tel:+23414480815" style={s.topbarLink}>
              +234 1 448 0815
            </a>
            <span style={{ opacity: 0.3 }}>|</span>
            <a href="mailto:info@rtbriscoe.com" style={s.topbarLink}>
              info@rtbriscoe.com
            </a>
            <span style={{ opacity: 0.3 }}>|</span>
            <Link to="/investors" style={s.topbarLink}>
              Investor Relations
            </Link>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header style={navStyle}>
        <div
          className="container"
          style={{
            ...s.navInner,
            display: "flex",
            alignItems: "center",
            padding: "0.85rem 2rem",
          }}
        >
          <Link to="/" style={s.logo}>
            <div style={s.logoMark}>RTB</div>
            <div style={s.logoText}>
              <strong style={s.logoStrong}>R.T. Briscoe</strong>
              <small style={s.logoSmall}>Group Nigeria</small>
            </div>
          </Link>

          <ul style={s.links} className="nav-desktop-links">
            {NAV.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  style={({ isActive }) => ({
                    display: "block",
                    padding: "0.5rem 0.7rem",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: isActive ? "var(--gold)" : "rgba(255,255,255,0.85)",
                    borderRadius: 4,
                    borderBottom: isActive
                      ? "2px solid var(--gold)"
                      : "2px solid transparent",
                    transition: "all 0.2s",
                  })}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div style={s.cta} className="nav-desktop-cta">
            <Link to="/contact" className="btn btn--primary btn--sm">
              Contact Us
            </Link>
          </div>

          <button
            style={{ ...s.ham, display: "flex", marginLeft: "auto" }}
            className="nav-ham"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span style={s.hamLine} />
            <span style={s.hamLine} />
            <span style={s.hamLine} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div style={{ ...s.mobileMenu, ...(menuOpen ? s.mobileMenuOpen : {}) }}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            color: "#fff",
            fontSize: "1.5rem",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
        <Link to="/" style={{ ...s.logo, marginBottom: "2rem" }}>
          <div style={s.logoMark}>RTB</div>
          <div style={s.logoText}>
            <strong style={s.logoStrong}>R.T. Briscoe</strong>
            <small style={s.logoSmall}>Group Nigeria</small>
          </div>
        </Link>
        {NAV.map(({ to, label }) => (
          <Link key={to} to={to} style={s.mobileLink}>
            {label}
          </Link>
        ))}
        <div style={{ marginTop: "2rem" }}>
          <Link to="/contact" className="btn btn--primary">
            Contact Us
          </Link>
        </div>
      </div>

      <style>{`
        @media (min-width: 1025px) {
          .nav-ham { display: none !important; }
        }
        @media (max-width: 1024px) {
          .nav-desktop-links { display: none !important; }
          .nav-desktop-cta   { display: none !important; }
        }
      `}</style>
    </>
  );
}
