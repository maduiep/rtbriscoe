import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
    tag: "Established 1957 · Lagos, Nigeria",
    title: "Engineering Nigeria's Future Since 1957",
    desc: "Four world-class business units — Automotive, Material Handling, Air Compression and Property — trusted by 400,000+ customers across Nigeria and West Africa.",
    cta1: { label: "Explore Our Businesses", to: "/businesses" },
    cta2: { label: "Contact Us", to: "/contact" },
  },
  {
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&q=80",
    tag: "Briscoe MHE — Material Handling Equipment",
    title: "Raising Productivity Across Every Sector",
    desc: "Toyota Forklift and MHE solutions — forklifts, stackers, pallet trucks and racking systems delivering safe, productive warehousing and logistics.",
    cta1: { label: "View Equipment", to: "/material-handling" },
    cta2: { label: "Request a Quote", to: "/contact" },
  },
  {
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80",
    tag: "Briscoe Motors — Authorised Toyota Dealer",
    title: "Your Authorised Toyota Dealer in Nigeria",
    desc: "The full Toyota range — Hilux, Land Cruiser, Prado, Corolla, Camry, Hiace and more — backed by certified workshop service and genuine OEM parts.",
    cta1: { label: "View Vehicles", to: "/motors" },
    cta2: { label: "Book a Test Drive", to: "/contact" },
  },
  {
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1920&q=80",
    tag: "Briscoe Elgi — ELGi Air Compressors",
    title: "Precision Compressed Air. Trusted by Industry.",
    desc: "Authorised ELGi distributor — over 2 million installations across 70+ countries. Oil-lubricated, oil-free and portable compressors with full technical support.",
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
      aria-label="RT Briscoe Group Hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "var(--navy-dark)",
      }}
    >
      {/* Background photo crossfade */}
      {SLIDES.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${s.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: i === active ? 1 : 0,
            transition: "opacity 1.2s ease",
            zIndex: 0,
          }}
        />
      ))}

      {/* Dark gradient — strong left for text legibility, fades out to the right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(100deg, rgba(10,18,40,0.95) 0%, rgba(10,18,40,0.82) 38%, rgba(10,18,40,0.5) 60%, rgba(10,18,40,0.15) 100%)",
        }}
      />

      {/* Gold left accent */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "18%",
          bottom: "18%",
          width: 4,
          background: "var(--gold)",
          zIndex: 2,
          borderRadius: "0 3px 3px 0",
        }}
      />

      {/* Content — same left padding as navbar so text aligns with logo */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
          paddingTop: "calc(68px + 3.5rem)",
          paddingBottom: "4rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          zIndex: 3,
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: 520, width: "100%" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              marginBottom: "1.25rem",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--gold-light)",
            }}
          >
            <span
              style={{
                width: 20,
                height: 2,
                background: "var(--gold)",
                display: "block",
                borderRadius: 1,
              }}
            />
            {slide.tag}
          </span>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 600,
              lineHeight: 1.15,
              color: "#fff",
              marginBottom: "1.25rem",
              letterSpacing: "-0.02em",
            }}
          >
            {slide.title}
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 1.5vw, 1.1rem)",
              color: "rgba(255,255,255,0.78)",
              lineHeight: 1.8,
              marginBottom: "2.25rem",
              maxWidth: 560,
            }}
          >
            {slide.desc}
          </p>

          <div style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap" }}>
            <Link to={slide.cta1.to} className="btn btn--white btn--lg">
              {slide.cta1.label} &rarr;
            </Link>
            <Link to={slide.cta2.to} className="btn btn--outline-white btn--lg">
              {slide.cta2.label}
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              marginTop: "2.5rem",
              alignItems: "center",
            }}
          >
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: i === active ? 28 : 7,
                  height: 4,
                  borderRadius: 2,
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  background:
                    i === active ? "var(--gold)" : "rgba(255,255,255,0.3)",
                  transition: "all 0.35s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          background: "rgba(10,18,40,0.85)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            paddingLeft: "1.5rem",
            paddingRight: "1.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            padding: "1.25rem 1.5rem",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          {STATS.map(({ num, label }) => (
            <div
              key={label}
              style={{
                textAlign: "center",
                borderRight: "1px solid rgba(255,255,255,0.07)",
                padding: "0.4rem 0.5rem",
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
                  fontSize: "0.68rem",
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
    </section>
  );
}
