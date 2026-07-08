import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import NewsSection from "../components/NewsSection";
import { IMG } from "../constants/images";
import { fadeUp, stagger, viewport } from "../utils/motion";

/* Carefully chosen Unsplash images — industrial/Nigerian business */
const IMGS = {
  about: IMG.aboutTeam,
  cta: IMG.ctaTeam,
  motors: IMG.heroMotors,
  mhe: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=80",
  elgi: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80",
  properties:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
  factory:
    "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80",
};

const UNITS = [
  {
    img: "motors",
    to: "/motors",
    tag: "Toyota Franchise Dealer",
    title: "Briscoe Motors",
    desc: "Authorised Toyota dealer. Hilux, Land Cruiser, Prado, Camry, Hiace and more — with certified workshop service.",
    partner: "Toyota",
  },
  {
    img: "mhe",
    external: "https://www.manitou.com/en-NG",
    tag: "Material Handling Equipment",
    title: "Briscoe MHE",
    desc: "Toyota Forklifts, stackers, pallet trucks and warehouse racking systems — delivering productive logistics.",
    partner: "Manitou & Logitrans",
    partnerUrl2: "https://logitrans.com/",
  },
  {
    img: "elgi",
    external: "https://www.elgi.com/in/",
    tag: "ELGi Air Compressors",
    title: "Briscoe Elgi",
    desc: "Authorised ELGi distributor — oil-lubricated, oil-free and portable compressors. 2 million+ installations worldwide.",
    partner: "ELGi Equipments",
  },
  {
    img: "properties",
    to: "/properties",
    tag: "Property Development & FM",
    title: "Briscoe Properties",
    desc: "Premium residential and mixed-use property development and full facility management services.",
  },
];

const WHY = [
  {
    n: "67+",
    label: "Years in Business",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    desc: "Established 1957 — one of Nigeria's oldest and most trusted industrial groups.",
  },
  {
    n: "400K+",
    label: "Customers Served",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    desc: "Customer-first philosophy across all four business units since inception.",
  },
  {
    n: "250+",
    label: "Specialist Employees",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    desc: "Factory-trained engineers, certified technicians and dedicated service teams.",
  },
  {
    n: "4",
    label: "Business Units",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80",
    desc: "Motors · Material Handling · Air Compressors · Property — all under one group.",
  },
];

const PROCESS = [
  {
    n: "01",
    title: "Get in Touch",
    img: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
    alt: "Customer speaking with a support specialist",
    cue: "A real specialist responds",
    eta: "Within 24 hours",
    desc: "Call us, email or fill in the online enquiry form. Our specialists respond within 24 hours.",
  },
  {
    n: "02",
    title: "Free Consultation",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    alt: "Consultant and client in a planning meeting",
    cue: "We listen before we recommend",
    eta: "No-cost assessment",
    desc: "We assess your exact needs and recommend the right product or service — at no charge.",
  },
  {
    n: "03",
    title: "Quote & Delivery",
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80",
    alt: "Team coordinating delivery logistics",
    cue: "Clear pricing, clear timeline",
    eta: "Fast coordinated delivery",
    desc: "You receive a clear, competitive quotation. On approval, we deliver and install professionally.",
  },
  {
    n: "04",
    title: "After-Sales Support",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
    alt: "Engineer carrying out technical support",
    cue: "People you can call anytime",
    eta: "24/7 emergency support",
    desc: "Ongoing maintenance, genuine spare parts and 24/7 emergency breakdown response.",
  },
];

const MotionLink = motion(Link);
const MotionDiv = motion.div;

export default function HomePage() {
  const [activeUnit, setActiveUnit] = useState(null);

  return (
    <>
      {/* ━━━━ HERO ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <HeroSection />

      {/* ━━━━ TRUST BAR ━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div style={{ background: "var(--navy-dark)", padding: "0.9rem 0" }}>
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2.5rem",
            flexWrap: "wrap",
          }}
        >
          {[
            "🏅 Authorised Toyota Dealer — Nigeria",
            "⚙️ Authorised ELGi Distributor",
            "🏆 67+ Years of Excellence",
            "👥 400,000+ Customers",
          ].map((t, i) => (
            <span
              key={i}
              style={{
                fontSize: "0.78rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.6)",
                letterSpacing: "0.06em",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ━━━━ ABOUT SPLIT ━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,440px),1fr))",
              gap: "4rem",
              alignItems: "center",
            }}
          >
            {/* Image */}
            <div style={{ position: "relative" }}>
              <img
                src={IMGS.about}
                alt="RT Briscoe team"
                style={{
                  width: "100%",
                  height: 460,
                  objectFit: "cover",
                  borderRadius: 4,
                  display: "block",
                }}
              />
              {/* Floating gold card */}
              <div
                style={{
                  position: "absolute",
                  bottom: -20,
                  right: -16,
                  zIndex: 1,
                  background: "var(--navy)",
                  color: "#fff",
                  padding: "1.25rem 1.75rem",
                  boxShadow: "0 12px 40px rgba(15,30,74,0.3)",
                  minWidth: 164,
                }}
              >
                <div
                  style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}
                >
                  1957
                </div>
                <div
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    color: "var(--gold)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginTop: "0.25rem",
                  }}
                >
                  Year Founded
                </div>
              </div>
              {/* Gold accent bar */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: -8,
                  width: 4,
                  height: "60%",
                  background: "var(--gold)",
                }}
              />
            </div>

            {/* Content */}
            <div>
              <span className="sec-tag">About RT Briscoe</span>
              <h2
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.125rem)",
                  fontWeight: 600,
                  color: "var(--navy)",
                  lineHeight: 1.2,
                  letterSpacing: "-0.015em",
                  margin: "0.75rem 0 1.25rem",
                }}
              >
                Nigeria's Most Trusted Industrial Group Since 1957
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--grey-600)",
                  lineHeight: 1.8,
                  marginBottom: "1.25rem",
                }}
              >
                R.T. Briscoe Nigeria Plc is a publicly-listed diversified
                conglomerate with four independently managed business units. We
                have been bringing world-class automotive, material handling,
                compressed air and property solutions to Nigeria and West Africa
                for over 67 years.
              </p>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--grey-600)",
                  lineHeight: 1.8,
                  marginBottom: "2rem",
                }}
              >
                As authorised distributor for Toyota and ELGi, we offer genuine
                products, factory-backed service and Nigeria's widest network of
                trained engineers and technicians.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.5rem",
                  marginBottom: "2rem",
                }}
              >
                {[
                  "Authorised Toyota Dealer",
                  "Authorised ELGi Distributor",
                  "ISO-certified workshops",
                  "Genuine OEM spare parts",
                  "Nationwide field engineers",
                  "400,000+ customers served",
                ].map((f) => (
                  <div
                    key={f}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.85rem",
                      color: "var(--grey-700)",
                      fontWeight: 500,
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <circle
                        cx="8"
                        cy="8"
                        r="7"
                        fill="rgba(201,146,10,0.15)"
                      />
                      <polyline
                        points="5 8 7 10 11 6"
                        fill="none"
                        stroke="var(--gold)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/about" className="btn btn--primary">
                  Our Story →
                </Link>
                <Link to="/contact" className="btn btn--outline">
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━ BUSINESS UNITS — 2×2 image card grid ━━ */}
      <section className="section" style={{ background: "var(--grey-50)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "2.5rem",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div>
              <span className="sec-tag">Our Businesses</span>
              <h2
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.125rem)",
                  fontWeight: 600,
                  color: "var(--navy)",
                  margin: "0.75rem 0 0",
                  lineHeight: 1.2,
                }}
              >
                Four Business Units. One Trusted Group.
              </h2>
            </div>
            <Link to="/businesses" className="btn btn--outline btn--sm">
              View All →
            </Link>
          </div>

          <MotionDiv
            className="units-expander"
            style={{
              display: "flex",
              gap: "0.75rem",
              height: 520,
            }}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {UNITS.map((u, i) => {
              const CardWrapper = u.external ? motion.a : MotionLink;
              const linkProps = u.external
                ? {
                    href: u.external,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : { to: u.to };
              const isActive = activeUnit === i;
              const isIdle = activeUnit === null;

              return (
                <CardWrapper
                  key={u.to || u.external}
                  {...linkProps}
                  variants={fadeUp}
                  onMouseEnter={() => setActiveUnit(i)}
                  onMouseLeave={() => setActiveUnit(null)}
                  style={{
                    textDecoration: "none",
                    position: "relative",
                    borderRadius: 10,
                    overflow: "hidden",
                    flex: isActive ? 3.2 : 1,
                    transition: "flex 0.75s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: isActive
                      ? "0 20px 56px rgba(15,30,74,0.3)"
                      : "0 4px 20px rgba(15,30,74,0.12)",
                    minWidth: 0,
                  }}
                >
                  {/* Photo */}
                  <img
                    src={IMGS[u.img]}
                    alt={u.title}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition:
                        "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), filter 0.5s ease",
                      transform: isActive ? "scale(1.06)" : "scale(1)",
                      filter:
                        isActive || isIdle
                          ? "grayscale(0) brightness(1)"
                          : "grayscale(0.6) brightness(0.75)",
                    }}
                  />
                  {/* Gradient overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: isActive
                        ? "linear-gradient(to top, rgba(6,12,28,0.95) 0%, rgba(8,15,34,0.45) 55%, rgba(8,15,34,0.15) 100%)"
                        : "linear-gradient(to top, rgba(6,12,28,0.92) 0%, rgba(8,15,34,0.6) 55%, rgba(8,15,34,0.3) 100%)",
                      transition: "background 0.5s ease",
                    }}
                  />
                  {/* Gold top accent */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      height: 3,
                      width: isActive ? "100%" : "0%",
                      background: "var(--gold)",
                      transition: "width 0.6s ease",
                    }}
                  />

                  {/* Collapsed label — horizontal, readable */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1.5rem",
                      left: "1.25rem",
                      right: "1.25rem",
                      opacity: isActive ? 0 : 1,
                      transition: "opacity 0.3s ease",
                      pointerEvents: "none",
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        color: "#fff",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        textShadow: "0 2px 12px rgba(0,0,0,0.8)",
                        lineHeight: 1.3,
                      }}
                    >
                      {u.title}
                    </span>
                    <span
                      style={{
                        display: "block",
                        marginTop: "0.35rem",
                        width: 34,
                        height: 3,
                        background: "var(--gold)",
                        borderRadius: 2,
                      }}
                    />
                  </div>

                  {/* Expanded content */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "1.75rem",
                      opacity: isActive ? 1 : 0,
                      transform: isActive
                        ? "translateY(0)"
                        : "translateY(24px)",
                      transition:
                        "opacity 0.45s ease 0.2s, transform 0.45s ease 0.2s",
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                        color: "var(--gold)",
                        display: "block",
                        marginBottom: "0.4rem",
                        textShadow: "0 2px 8px rgba(0,0,0,0.55)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {u.tag}
                    </span>
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: 600,
                        color: "#fff",
                        marginBottom: "0.6rem",
                        lineHeight: 1.2,
                        textShadow: "0 2px 10px rgba(0,0,0,0.55)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {u.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "rgba(255,255,255,0.9)",
                        lineHeight: 1.65,
                        marginBottom: "1.1rem",
                        maxWidth: 420,
                        textShadow: "0 1px 8px rgba(0,0,0,0.5)",
                      }}
                    >
                      {u.desc}
                    </p>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        color: "var(--gold)",
                        textShadow: "0 2px 8px rgba(0,0,0,0.55)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {u.external ? "Visit Partner Site" : "Explore"}
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                    {u.partner && (
                      <div
                        style={{
                          marginTop: "0.75rem",
                          paddingTop: "0.75rem",
                          borderTop: "1px solid rgba(255,255,255,0.15)",
                          fontSize: "0.7rem",
                          color: "rgba(255,255,255,0.6)",
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Partner: {u.partner}
                      </div>
                    )}
                  </div>
                </CardWrapper>
              );
            })}
          </MotionDiv>

          {/* Responsive fallback for the expander */}
          <style>{`
            @media (max-width: 768px) {
              .units-expander {
                flex-direction: column;
                height: auto !important;
              }
              .units-expander > a {
                flex: none !important;
                height: 220px;
              }
            }
          `}</style>
        </div>
      </section>

      {/* ━━━━ STATS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <StatsSection />

      {/* ━━━━ WHY CHOOSE BRISCOE ━━━━━━━━━━━━━━━━━━ */}
      <section className="section" style={{ background: "var(--grey-50)" }}>
        <div className="container">
          <span className="sec-tag">Why Choose Us</span>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.125rem)",
              fontWeight: 600,
              color: "var(--navy)",
              margin: "0.75rem 0 2.5rem",
              lineHeight: 1.2,
            }}
          >
            Four Reasons Nigeria Trusts RT Briscoe
          </h2>
          <MotionDiv
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,220px),1fr))",
              gap: "1.25rem",
            }}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {WHY.map(({ n, label, img, desc }) => (
              <MotionDiv
                key={n}
                variants={fadeUp}
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 32px rgba(15,30,74,0.12)",
                }}
                style={{
                  background: "#fff",
                  borderRadius: 6,
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(15,30,74,0.06)",
                }}
              >
                {/* Photo header */}
                <div
                  style={{
                    position: "relative",
                    height: 140,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={img}
                    alt={label}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(10,18,40,0.7) 0%, rgba(10,18,40,0.2) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: "0.875rem",
                      left: "1rem",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "clamp(1.5rem,2.5vw,1.875rem)",
                        fontWeight: 700,
                        color: "#fff",
                        lineHeight: 1,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {n}
                    </div>
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 3,
                      background: "var(--navy)",
                    }}
                  />
                </div>
                {/* Card body */}
                <div style={{ padding: "1.25rem 1rem" }}>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--gold)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {label}
                  </div>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--grey-600)",
                      lineHeight: 1.7,
                    }}
                  >
                    {desc}
                  </p>
                </div>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </section>

      {/* ━━━━ HOW WE WORK ━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        className="section"
        style={{
          background:
            "linear-gradient(180deg, var(--navy) 0%, var(--navy-dark) 100%)",
        }}
      >
        <div className="container">
          <span className="sec-tag sec-tag--white">How We Work</span>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2.125rem)",
              fontWeight: 600,
              color: "#fff",
              margin: "0.75rem 0 2.5rem",
              lineHeight: 1.2,
            }}
          >
            A Simple Four-Step Process
          </h2>
          <p
            style={{
              fontSize: "clamp(1rem, 1.3vw, 1.08rem)",
              color: "rgba(255,255,255,0.82)",
              lineHeight: 1.85,
              margin: "0 0 2rem",
              maxWidth: 760,
            }}
          >
            From first contact to ongoing support, every step is handled by real
            people with clear communication and practical timelines.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,255px),1fr))",
              gap: "1.35rem",
            }}
          >
            {PROCESS.map(({ n, title, desc, img, alt, cue, eta }, i) => (
              <MotionDiv
                key={n}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                whileHover={{
                  y: -8,
                  borderColor: "rgba(201,146,10,0.7)",
                  boxShadow: "0 22px 46px rgba(6,12,28,0.36)",
                }}
                style={{
                  background:
                    "linear-gradient(180deg, #ffffff 0%, #f5f8ff 100%)",
                  border: "1px solid rgba(255,255,255,0.28)",
                  borderRadius: 12,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: 390,
                  boxShadow: "0 14px 32px rgba(6,12,28,0.28)",
                }}
              >
                <div style={{ height: 3, background: "var(--gold)" }} />
                <div
                  style={{
                    position: "relative",
                    height: 180,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={img}
                    alt={alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(8,16,36,0.52), rgba(8,16,36,0.12))",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 14,
                      top: 14,
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      border: "1px solid rgba(10,18,40,0.1)",
                      background: "rgba(255,255,255,0.92)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        color: "var(--navy-dark)",
                      }}
                    >
                      {n}
                    </span>
                  </div>
                </div>

                <div style={{ padding: "1.1rem 1rem 1.2rem", flex: 1 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "0.2rem 0.55rem",
                      borderRadius: 999,
                      background: "rgba(201,146,10,0.18)",
                      color: "var(--navy-dark)",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {eta}
                  </div>
                  <h3
                    style={{
                      fontSize: "clamp(1.08rem, 1.7vw, 1.2rem)",
                      fontWeight: 700,
                      color: "var(--navy-dark)",
                      marginBottom: "0.5rem",
                      lineHeight: 1.32,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--gold-dark)",
                      fontWeight: 600,
                      marginBottom: "0.6rem",
                      lineHeight: 1.55,
                    }}
                  >
                    {cue}
                  </p>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--grey-700)",
                      lineHeight: 1.78,
                      margin: 0,
                    }}
                  >
                    {desc}
                  </p>

                  <div
                    style={{
                      marginTop: "0.95rem",
                      paddingTop: "0.8rem",
                      borderTop: "1px solid rgba(15,30,74,0.12)",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      color: "var(--navy)",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Step {n} of 04
                  </div>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━ SPLIT SECTION — Factory image + commitments ━ */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,480px),1fr))",
        }}
      >
        {/* Left Full Width Background Image container */}
        <div
          style={{ position: "relative", minHeight: 480, overflow: "hidden" }}
        >
          <img
            src={IMGS.factory}
            alt="Industrial operations"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(10,18,40,0.85) 20%, rgba(10,18,40,0.4) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "4rem 1.5rem",
            }}
          >
            <div
              style={{
                maxWidth: 640,
                marginLeft: "auto",
                marginRight: "0",
                width: "100%",
                paddingLeft: "1.5rem",
              }}
            >
              <blockquote
                style={{
                  borderLeft: "3px solid var(--gold)",
                  paddingLeft: "1.25rem",
                  margin: 0,
                }}
              >
                <p
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#fff",
                    lineHeight: 1.5,
                    maxWidth: 420,
                  }}
                >
                  "We go the extra mile to ensure every customer is satisfied
                  with the service rendered."
                </p>
                <footer
                  style={{
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.6)",
                    marginTop: "0.85rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  R.T. Briscoe Nigeria Plc — Core Promise
                </footer>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Right Full Width Background container */}
        <div
          style={{
            background: "var(--grey-50)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "4rem 1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: 640,
              marginLeft: "0",
              marginRight: "auto",
              paddingLeft: "1.5rem",
              paddingRight: "1.5rem",
              width: "100%",
            }}
          >
            <span className="sec-tag">Our Commitment</span>
            <h2
              style={{
                fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)",
                fontWeight: 600,
                color: "var(--navy)",
                margin: "0.75rem 0 1.25rem",
                lineHeight: 1.25,
              }}
            >
              Experienced. Reliable. Customer-First.
            </h2>
            <p
              style={{
                fontSize: "0.975rem",
                color: "var(--grey-600)",
                lineHeight: 1.8,
                marginBottom: "1.75rem",
              }}
            >
              For over six decades RT Briscoe has been the partner of choice for
              businesses that demand quality, reliability and competitive value.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.875rem",
                marginBottom: "2rem",
              }}
            >
              {[
                {
                  l: "Experienced Customer Service",
                  d: "Dedicated teams trained to resolve issues fast.",
                },
                {
                  l: "Genuine OEM Quality Products",
                  d: "Manufacturer-backed quality guaranteed.",
                },
                {
                  l: "Competitive & Transparent Rates",
                  d: "Fair pricing — no hidden fees.",
                },
                {
                  l: "Technology-Enabled Service Systems",
                  d: "Digital booking, tracking and customer portal.",
                },
              ].map(({ l, d }) => (
                <div key={l} style={{ display: "flex", gap: "0.875rem" }}>
                  <div
                    style={{
                      width: 3,
                      background: "var(--gold)",
                      borderRadius: 2,
                      flexShrink: 0,
                      alignSelf: "stretch",
                      minHeight: 28,
                    }}
                  />
                  <div>
                    <p
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: "var(--navy)",
                        marginBottom: "0.15rem",
                      }}
                    >
                      {l}
                    </p>
                    <p style={{ fontSize: "0.8rem", color: "var(--grey-500)" }}>
                      {d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "1rem" }}>
              <Link to="/contact" className="btn btn--primary">
                Book a Free Consultation →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━ NEWS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <NewsSection />

      {/* ━━━━ CTA BAND ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        style={{
          padding: "5rem 0",
          background:
            "linear-gradient(150deg, var(--navy-dark) 0%, var(--navy) 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container" style={{ position: "relative" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              alignItems: "center",
              gap: "2rem",
            }}
          >
            <div>
              <span className="sec-tag sec-tag--white">Ready to Start?</span>
              <h2
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                  fontWeight: 600,
                  color: "#fff",
                  margin: "0.75rem 0 1.25rem",
                  letterSpacing: "-0.01em",
                  maxWidth: 560,
                }}
              >
                Get World-Class Equipment & Service Today
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  color: "rgba(255,255,255,0.65)",
                  maxWidth: 500,
                  lineHeight: 1.75,
                  marginBottom: "2.5rem",
                }}
              >
                Talk to our specialists for a free consultation on your
                automotive, material handling, compressed air or property needs.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn--gold btn--lg">
                  Request a Quote
                </Link>
                <Link to="/booking" className="btn btn--outline-white btn--lg">
                  Book Appointment
                </Link>
              </div>
            </div>
            <div
              style={{
                width: "100%",
                minHeight: "400px",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
              }}
            >
              <img
                src={IMGS.cta}
                alt="Team discussion"
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: "400px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
