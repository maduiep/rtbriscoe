import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logoImg from "../assets/briscoe-logo.png";

/* ─── Briscoe Logo — uses the actual brand PNG ───────── */
function BriscoeLogo({ transparent = false }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: transparent ? "rgba(255,255,255,0.95)" : "#fff",
        borderRadius: 8,
        padding: "4px 10px",
        boxShadow: transparent ? "0 2px 12px rgba(0,0,0,0.15)" : "none",
        transition: "background 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <img
        src={logoImg}
        alt="R.T. Briscoe Group"
        height="36"
        width="auto"
        style={{
          display: "block",
          height: 36,
          width: "auto",
          objectFit: "contain",
        }}
      />
    </div>
  );
}

/* ─── Business units for mega dropdown ──────────────── */
const BUSINESSES = [
  {
    to: "/motors",
    icon: "🚗",
    label: "Briscoe Motors",
    sub: "Toyota franchise dealer",
  },
  {
    external: "https://www.manitou.com/en-NG",
    icon: "🏗️",
    label: "Briscoe MHE",
    sub: "Material handling equipment",
  },
  {
    external: "https://www.elgi.com/in/",
    icon: "⚙️",
    label: "Briscoe Elgi",
    sub: "ELGi air compressors",
  },
  {
    to: "/properties",
    icon: "🏢",
    label: "Briscoe Properties",
    sub: "Property development & FM",
  },
];

/* ─── Products for dropdown ──────────────────────────── */
const PRODUCTS = [
  {
    to: "/motors",
    icon: "🚙",
    label: "Toyota Vehicles",
    sub: "Cars, SUVs, Trucks & Buses",
  },
  {
    to: "/material-handling",
    icon: "🏗️",
    label: "Forklifts & MHE",
    sub: "Manitou & Logitrans",
  },
  {
    to: "/technical-services",
    icon: "🔧",
    label: "Air Compressors",
    sub: "ELGi industrial equipment",
  },
  {
    to: "/properties",
    icon: "🏘️",
    label: "Properties",
    sub: "Residential & Commercial",
  },
];

const PRIMARY_NAV = [
  { to: "/about", label: "About" },
  { to: "businesses-dropdown", label: "Businesses", dropdown: "businesses" },
  { to: "products-dropdown", label: "Products", dropdown: "products" },
  { to: "/news", label: "News" },
  { to: "/investors", label: "Investors" },
];

/* ─── Chevron icon ───────────────────────────────────── */
function ChevronDown({ open }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transition: "transform 0.2s",
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        display: "block",
      }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBizOpen, setMobileBizOpen] = useState(false);
  const { pathname } = useLocation();
  const dropRefs = useRef({});
  const closeTimer = useRef(null);

  /* Hover helpers — open instantly, close with a small delay */
  const openDrop = (d) => {
    clearTimeout(closeTimer.current);
    setDropOpen(d);
  };
  const scheduleCloseDrop = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDropOpen(null), 180);
  };

  /* Scroll listener */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* Close on route change */
  useEffect(() => {
    setMobileOpen(false);
    setDropOpen(null);
  }, [pathname]);

  /* Close dropdown on outside click */
  useEffect(() => {
    const fn = (e) => {
      const insideAny = Object.values(dropRefs.current).some(
        (el) => el && el.contains(e.target),
      );
      if (!insideAny) setDropOpen(null);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isHomePage = pathname === "/";
  const transparent = isHomePage && !scrolled;

  /* ── Shared text colour ── */
  const textColor = transparent ? "rgba(255,255,255,0.9)" : "#1e293b";
  const textHover = transparent ? "#fff" : "#1F3172";
  const borderClr = transparent ? "rgba(255,255,255,0.15)" : "#e2e8f0";

  return (
    <>
      {/* ═══════════════════ MAIN NAV ═══════════════════ */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: transparent ? "transparent" : "#fff",
          backdropFilter: transparent ? "none" : "blur(20px)",
          borderBottom: `1px solid ${transparent ? "transparent" : borderClr}`,
          boxShadow:
            scrolled && !transparent ? "0 1px 12px rgba(0,0,0,0.07)" : "none",
          transition:
            "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            height: 68,
            gap: "2rem",
          }}
        >
          {/* ── Logo ── */}
          <Link
            to="/"
            aria-label="R.T. Briscoe Group — home"
            style={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              textDecoration: "none",
              marginRight: "0.5rem",
            }}
          >
            <BriscoeLogo transparent={transparent} />
          </Link>

          {/* ── Desktop Nav ── */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
              flex: 1,
            }}
            className="nav-desktop"
          >
            {PRIMARY_NAV.map(({ to, label, dropdown }) =>
              dropdown ? (
                /* Dropdown trigger (Businesses or Products) */
                <div
                  key={dropdown}
                  ref={(el) => (dropRefs.current[dropdown] = el)}
                  style={{ position: "relative" }}
                  onMouseEnter={() => openDrop(dropdown)}
                  onMouseLeave={scheduleCloseDrop}
                >
                  <button
                    onClick={() =>
                      setDropOpen(dropOpen === dropdown ? null : dropdown)
                    }
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "0.45rem 0.75rem",
                      background: "none",
                      border: "none",
                      fontSize: "0.9rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      color:
                        dropOpen === dropdown
                          ? transparent
                            ? "#fff"
                            : "#1F3172"
                          : textColor,
                      borderRadius: 8,
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = textHover)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color =
                        dropOpen === dropdown
                          ? transparent
                            ? "#fff"
                            : "#1F3172"
                          : textColor)
                    }
                  >
                    {label}
                    <ChevronDown open={dropOpen === dropdown} />
                  </button>

                  {/* ── Mega Dropdown ── */}
                  {dropOpen === dropdown && (
                    <div
                      style={{
                        position: "absolute",
                        top: "calc(100% + 12px)",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 440,
                        background: "#fff",
                        borderRadius: 16,
                        border: "1px solid #e2e8f0",
                        boxShadow:
                          "0 16px 48px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)",
                        padding: "1rem",
                        animation: "dropIn 0.18s ease",
                      }}
                    >
                      {/* Arrow */}
                      <div
                        style={{
                          position: "absolute",
                          top: -8,
                          left: "50%",
                          width: 14,
                          height: 14,
                          background: "#fff",
                          border: "1px solid #e2e8f0",
                          borderRight: "none",
                          borderBottom: "none",
                          transform: "translateX(-50%) rotate(45deg)",
                        }}
                      />

                      <p
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.12em",
                          color: "#94a3b8",
                          padding: "0.25rem 0.5rem 0.75rem",
                        }}
                      >
                        {dropdown === "businesses"
                          ? "Our Business Units"
                          : "Our Products"}
                      </p>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "0.5rem",
                        }}
                      >
                        {(dropdown === "businesses"
                          ? BUSINESSES
                          : PRODUCTS
                        ).map(
                          ({ to: bTo, external, icon, label: bLabel, sub }) => {
                            const isExternal = Boolean(external);
                            const ItemTag = isExternal ? "a" : Link;
                            const itemProps = isExternal
                              ? {
                                  href: external,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                }
                              : { to: bTo };

                            return (
                              <ItemTag
                                key={bLabel}
                                {...itemProps}
                                onClick={() => setDropOpen(null)}
                                style={{
                                  display: "flex",
                                  gap: "0.75rem",
                                  alignItems: "flex-start",
                                  padding: "0.875rem",
                                  borderRadius: 10,
                                  background: "#f8fafc",
                                  border: "1px solid transparent",
                                  textDecoration: "none",
                                  transition: "all 0.15s ease",
                                  cursor: "pointer",
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = "#eff6ff";
                                  e.currentTarget.style.borderColor = "#bfdbfe";
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = "#f8fafc";
                                  e.currentTarget.style.borderColor =
                                    "transparent";
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: "1.4rem",
                                    lineHeight: 1,
                                    flexShrink: 0,
                                    marginTop: 1,
                                  }}
                                >
                                  {icon}
                                </span>
                                <div>
                                  <div
                                    style={{
                                      fontSize: "0.875rem",
                                      fontWeight: 600,
                                      color: "#0f172a",
                                      marginBottom: 2,
                                    }}
                                  >
                                    {bLabel}
                                    {isExternal && (
                                      <span
                                        style={{
                                          fontSize: "0.7rem",
                                          marginLeft: 4,
                                          color: "#94a3b8",
                                        }}
                                      >
                                        ↗
                                      </span>
                                    )}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.75rem",
                                      color: "#64748b",
                                      lineHeight: 1.4,
                                    }}
                                  >
                                    {sub}
                                  </div>
                                </div>
                              </ItemTag>
                            );
                          },
                        )}
                      </div>

                      <div
                        style={{
                          borderTop: "1px solid #f1f5f9",
                          marginTop: "0.75rem",
                          paddingTop: "0.75rem",
                        }}
                      >
                        <Link
                          to={
                            dropdown === "businesses"
                              ? "/businesses"
                              : "/products"
                          }
                          onClick={() => setDropOpen(null)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "0.6rem 0.75rem",
                            borderRadius: 8,
                            fontSize: "0.85rem",
                            fontWeight: 600,
                            color: "#1F3172",
                            textDecoration: "none",
                            transition: "background 0.15s",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#f0f4ff")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "transparent")
                          }
                        >
                          <span>
                            {dropdown === "businesses"
                              ? "View all businesses"
                              : "View all products"}
                          </span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={to}
                  to={to}
                  style={({ isActive }) => ({
                    display: "block",
                    padding: "0.4rem 0.9rem",
                    fontSize: "0.9rem",
                    fontWeight: isActive ? 600 : 500,
                    color: isActive
                      ? transparent
                        ? "#C9920A"
                        : "#fff"
                      : textColor,
                    textDecoration: "none",
                    borderRadius: 20,
                    background: isActive
                      ? transparent
                        ? "rgba(201,146,10,0.18)"
                        : "#1F3172"
                      : "transparent",
                    border:
                      isActive && transparent
                        ? "1px solid rgba(201,146,10,0.4)"
                        : "1px solid transparent",
                    transition: "all 0.2s ease",
                    letterSpacing: isActive ? "0.01em" : 0,
                  })}
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.getAttribute("aria-current")) {
                      e.currentTarget.style.color = textHover;
                      e.currentTarget.style.background = transparent
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(31,49,114,0.06)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    /* NavLink re-applies active style on re-render */
                  }}
                >
                  {label}
                </NavLink>
              ),
            )}
          </nav>

          {/* ── Desktop CTA ── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              flexShrink: 0,
            }}
            className="nav-desktop-cta"
          >
            <Link
              to="/booking"
              style={{
                fontSize: "0.82rem",
                fontWeight: 600,
                color: transparent ? "rgba(255,255,255,0.75)" : "#64748b",
                textDecoration: "none",
                padding: "0.4rem 0.6rem",
                borderRadius: 6,
                whiteSpace: "nowrap",
              }}
            >
              Book Service
            </Link>
            <Link
              to="/payment"
              style={{
                fontSize: "0.82rem",
                fontWeight: 600,
                color: transparent ? "rgba(255,255,255,0.75)" : "#64748b",
                textDecoration: "none",
                padding: "0.4rem 0.6rem",
                borderRadius: 6,
                whiteSpace: "nowrap",
              }}
            >
              Pay Invoice
            </Link>
            <Link
              to="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.5rem 1.1rem",
                borderRadius: 8,
                background: "#1F3172",
                color: "#fff",
                fontSize: "0.85rem",
                fontWeight: 600,
                textDecoration: "none",
                transition: "background 0.2s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#162861")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#1F3172")
              }
            >
              Contact Us
            </Link>
          </div>

          {/* ── Hamburger — marginLeft:auto pushes it to far right ── */}
          <button
            className="nav-ham"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            style={{
              display: "none",
              flexDirection: "column",
              gap: 5,
              padding: "8px",
              background: "none",
              border: "none",
              cursor: "pointer",
              marginLeft: "auto",
              borderRadius: 8,
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = transparent
                ? "rgba(255,255,255,0.12)"
                : "#f1f5f9")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            {mobileOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke={transparent ? "#fff" : "#1e293b"}
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke={transparent ? "#fff" : "#1e293b"}
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* ═══════════════════ MOBILE DRAWER ═══════════════ */}
      {/* Backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 998,
          background: "rgba(0,0,0,0.4)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "all" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Drawer panel */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(340px, 90vw)",
          zIndex: 999,
          background: "#fff",
          boxShadow: "-8px 0 32px rgba(0,0,0,0.15)",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
        }}
      >
        {/* Drawer header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1.25rem 1.5rem",
            borderBottom: "1px solid #f1f5f9",
          }}
        >
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <BriscoeLogo />
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.25rem",
              color: "#64748b",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Drawer links */}
        <nav style={{ flex: 1, padding: "0.75rem" }}>
          {[
            { to: "/about", label: "About Us" },
            { to: "/news", label: "News & Media" },
            { to: "/sustainability", label: "Sustainability" },
            { to: "/investors", label: "Investors" },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              style={{
                display: "block",
                padding: "0.8rem 1rem",
                color: "#1e293b",
                fontWeight: 500,
                fontSize: "0.95rem",
                textDecoration: "none",
                borderRadius: 8,
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#f8fafc")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              {label}
            </Link>
          ))}

          {/* Mobile businesses accordion */}
          <div>
            <button
              onClick={() => setMobileBizOpen((o) => !o)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                padding: "0.8rem 1rem",
                background: mobileBizOpen ? "#f0f4ff" : "none",
                border: "none",
                borderRadius: 8,
                color: mobileBizOpen ? "#1F3172" : "#1e293b",
                fontWeight: 600,
                fontSize: "0.95rem",
                cursor: "pointer",
              }}
            >
              Our Businesses
              <ChevronDown open={mobileBizOpen} />
            </button>
            {mobileBizOpen && (
              <div style={{ paddingLeft: "0.75rem", paddingBottom: "0.5rem" }}>
                {BUSINESSES.map(({ to, icon, label }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.7rem 1rem",
                      color: "#374151",
                      fontWeight: 500,
                      fontSize: "0.9rem",
                      textDecoration: "none",
                      borderRadius: 8,
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#f8fafc")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <span style={{ fontSize: "1.1rem" }}>{icon}</span>
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Drawer footer */}
        <div
          style={{
            padding: "1rem 1.5rem",
            borderTop: "1px solid #f1f5f9",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <a
            href="tel:+2348093936657"
            style={{
              fontSize: "0.85rem",
              color: "#475569",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#64748b">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
            </svg>
            +234 809 393 6657
          </a>
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0.75rem",
              background: "#1F3172",
              color: "#fff",
              borderRadius: 10,
              fontWeight: 600,
              fontSize: "0.9rem",
              textDecoration: "none",
            }}
          >
            Contact Us →
          </Link>
        </div>
      </div>

      {/* ─── Dropdown animation ─────────────────────────── */}
      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @media (min-width: 1025px) {
          .nav-ham { display: none !important; }
        }
        @media (max-width: 1024px) {
          .nav-desktop       { display: none !important; }
          .nav-desktop-cta   { display: none !important; }
          .nav-ham           { display: flex !important; }
        }
      `}</style>
    </>
  );
}
