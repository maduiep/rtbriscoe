import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    tag: "Engineering Progress for Africa",
    title: "Powering Nigeria's Industrial Growth Since 1957",
    desc: "R.T. Briscoe Group is a leading Nigerian conglomerate delivering world-class material handling equipment, technical products and engineering services across West Africa.",
    cta1: { label: "Explore Our Businesses", to: "/businesses" },
    cta2: { label: "Contact Us", to: "/contact" },
    bg: "linear-gradient(135deg, #050e1a 0%, #0d2040 45%, #0a3060 100%)",
    accent: "#CC1A1A",
  },
  {
    tag: "Material Handling Excellence",
    title: "Best-in-Class Lifting & Handling Solutions",
    desc: "From forklifts and telehandlers to pallet trucks and warehouse systems — Briscoe Material Handling delivers productivity and safety to your operations.",
    cta1: { label: "View Equipment", to: "/material-handling" },
    cta2: { label: "Request a Quote", to: "/contact" },
    bg: "linear-gradient(135deg, #071428 0%, #0f2a50 45%, #1A3A6B 100%)",
    accent: "#1E72BE",
  },
  {
    tag: "Technical Products & Services",
    title: "Precision Engineering. Reliable Service.",
    desc: "Briscoe Technical Products provides ELGi air compressors, industrial equipment and expert after-sales technical support across Nigeria and West Africa.",
    cta1: { label: "Our Services", to: "/technical-services" },
    cta2: { label: "Book a Service", to: "/contact" },
    bg: "linear-gradient(135deg, #0a1020 0%, #1a2540 45%, #243050 100%)",
    accent: "#C9920A",
  },
];

const STATS = [
  { num: "60+", label: "Years of Excellence" },
  { num: "3", label: "Business Units" },
  { num: "500+", label: "Clients Served" },
  { num: "36", label: "States Covered" },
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
      style={{
        position: "relative",
        minHeight: "100vh",
        background: slide.bg,
        transition: "background 1s ease",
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

      {/* Red accent bar left */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "20%",
          bottom: "20%",
          width: 4,
          background: slide.accent,
          borderRadius: "0 2px 2px 0",
          transition: "background 1s ease",
        }}
      />

      {/* Content */}
      <div
        className="container"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingTop: "120px",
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
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: slide.accent,
              transition: "color 1s ease",
            }}
          >
            ◆ {slide.tag}
          </span>

          <h1
            style={{
              fontSize: "clamp(2.25rem, 5.5vw, 4rem)",
              fontWeight: 900,
              lineHeight: 1.08,
              color: "#fff",
              marginBottom: "1.5rem",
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
                  i === active ? slide.accent : "rgba(255,255,255,0.25)",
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
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "1rem",
            padding: "1.5rem 2rem",
          }}
        >
          {STATS.map(({ num, label }) => (
            <div
              key={label}
              style={{
                textAlign: "center",
                borderRight: "1px solid rgba(255,255,255,0.08)",
                padding: "0.25rem 0",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(1.6rem,3vw,2.25rem)",
                  fontWeight: 900,
                  color: "#fff",
                  lineHeight: 1,
                }}
              >
                {num}
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.5)",
                  marginTop: "0.3rem",
                  letterSpacing: "0.06em",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .hero-stats { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
}
