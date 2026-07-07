import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

/* ── Unsplash hero images — full-bleed with overlay ─────────────────── */
const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85",
    tag: "Established 1957 · Lagos, Nigeria",
    title: "Engineering Nigeria's Future",
    subtitle: "Since 1957",
    desc: "Four world-class business units — Automotive, Material Handling, Air Compression and Property — trusted by 400,000+ customers across Nigeria and West Africa.",
    cta1: { label: "Explore Our Businesses", to: "/businesses" },
    cta2: { label: "Contact Us", to: "/contact" },
  },
  {
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&q=85",
    tag: "Briscoe MHE — Material Handling Equipment",
    title: "Raising Productivity",
    subtitle: "Across Every Sector",
    desc: "Toyota Forklift and MHE solutions — forklifts, stackers, pallet trucks, order pickers and racking systems delivering safe, productive warehousing and logistics.",
    cta1: { label: "View Equipment", to: "/material-handling" },
    cta2: { label: "Request a Quote", to: "/contact" },
  },
  {
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=85",
    tag: "Briscoe Motors — Authorised Toyota Dealer",
    title: "Drive Excellence",
    subtitle: "With Toyota",
    desc: "Nigeria's authorised Toyota dealer. Hilux, Land Cruiser, Prado, Corolla, Camry, Hiace and more — backed by certified workshop service and genuine OEM parts.",
    cta1: { label: "View Vehicles", to: "/motors" },
    cta2: { label: "Book a Test Drive", to: "/contact" },
  },
  {
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1920&q=85",
    tag: "Briscoe Elgi — ELGi Air Compressors",
    title: "Precision Compressed Air",
    subtitle: "Trusted by Industry",
    desc: "Authorised ELGi distributor — 2 million+ installations across 70+ countries. Oil-lubricated, oil-free, and portable compressors with full technical support.",
    cta1: { label: "View Products", to: "/technical-services" },
    cta2: { label: "Book a Service", to: "/contact" },
  },
];

const STATS = [
  { num: "67+", label: "Years in Business" },
  { num: "4", label: "Business Units" },
  { num: "400K+", label: "Customers Served" },
  { num: "250+", label: "Employees" },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % SLIDES.length),
      6000,
    );
    return () => clearInterval(id);
  }, []);

  const slide = SLIDES[active];

  return (
    <section
      aria-label="Hero — R.T. Briscoe Group"
      style={{
        position: "relative",
        minHeight: "100vh",
        background:
          "linear-gradient(150deg, var(--navy-dark) 0%, var(--navy) 55%, var(--navy-light) 100%)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Background pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.04,
          backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Diagonal accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "45%",
          height: "100%",
          background: `linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.02) 100%)`,
          borderLeft: `1px solid rgba(255,255,255,0.05)`,
        }}
      />

      {/* Gold left accent bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "20%",
          bottom: "20%",
          width: 3,
          background: "var(--gold)",
          borderRadius: "0 2px 2px 0",
        }}
      />

      {/* Content — 68px top padding for fixed navbar */}
      <div
        className="container"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingTop: "calc(68px + 4rem)",
          paddingBottom: "80px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ maxWidth: 720 }}>
          <span
            style={{
              display: "inline-block",
              marginBottom: "1rem",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--gold-light)",
            }}
          >
            ◆ {slide.tag}
          </span>

          <h1
            style={{
              fontSize: "clamp(1.75rem, 5vw, 3rem)" /* 48px = 3rem max */,
              fontWeight: 600 /* semibold */,
              lineHeight: 1.12,
              color: "#fff",
              marginBottom: "1.25rem",
              letterSpacing: "-0.02em",
            }}
          >
            {slide.title}
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.75,
              marginBottom: "2.5rem",
              maxWidth: 600,
            }}
          >
            {slide.desc}
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link to={slide.cta1.to} className="btn btn--primary btn--lg">
              {slide.cta1.label} →
            </Link>
            <Link to={slide.cta2.to} className="btn btn--outline-white btn--lg">
              {slide.cta2.label}
            </Link>
          </div>
        </div>

        {/* Slide indicators */}
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "3rem" }}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? 28 : 8,
                height: 4,
                borderRadius: 2,
                border: "none",
                cursor: "pointer",
                background:
                  i === active ? "var(--gold)" : "rgba(255,255,255,0.25)",
                transition: "all 0.4s ease",
              }}
            />
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          background: "rgba(0,0,0,0.35)",
          backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
            padding: "1.25rem 2rem",
          }}
        >
          {STATS.map(({ num, label }) => (
            <div
              key={label}
              style={{
                textAlign: "center",
                borderRight: "1px solid rgba(255,255,255,0.08)",
                padding: "0.5rem 0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(1.25rem, 2.5vw, 1.875rem)",
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1,
                  letterSpacing: "-0.01em",
                }}
              >
                {num}
              </div>
              <div
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.5)",
                  marginTop: "0.25rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hero-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
