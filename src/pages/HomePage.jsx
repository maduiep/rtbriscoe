import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import NewsSection from "../components/NewsSection";

/* Carefully chosen Unsplash images — industrial/Nigerian business */
const IMGS = {
  about:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
  motors:
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=700&q=80",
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
  },
  {
    img: "mhe",
    to: "/material-handling",
    tag: "Material Handling Equipment",
    title: "Briscoe MHE",
    desc: "Toyota Forklifts, stackers, pallet trucks and warehouse racking systems — delivering productive logistics.",
  },
  {
    img: "elgi",
    to: "/technical-services",
    tag: "ELGi Air Compressors",
    title: "Briscoe Elgi",
    desc: "Authorised ELGi distributor — oil-lubricated, oil-free and portable compressors. 2 million+ installations worldwide.",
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
    desc: "Call us, email or fill in the online enquiry form. Our specialists respond within 24 hours.",
  },
  {
    n: "02",
    title: "Free Consultation",
    desc: "We assess your exact needs and recommend the right product or service — at no charge.",
  },
  {
    n: "03",
    title: "Quote & Delivery",
    desc: "You receive a clear, competitive quotation. On approval, we deliver and install professionally.",
  },
  {
    n: "04",
    title: "After-Sales Support",
    desc: "Ongoing maintenance, genuine spare parts and 24/7 emergency breakdown response.",
  },
];

export default function HomePage() {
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

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,280px),1fr))",
              gap: "1.25rem",
            }}
          >
            {UNITS.map((u) => (
              <Link
                key={u.to}
                to={u.to}
                style={{
                  textDecoration: "none",
                  display: "block",
                  position: "relative",
                  height: 340,
                  borderRadius: 6,
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(15,30,74,0.12)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 48px rgba(15,30,74,0.22)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(15,30,74,0.12)";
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
                  }}
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(10,18,40,0.92) 0%, rgba(10,18,40,0.55) 50%, rgba(10,18,40,0.15) 100%)",
                  }}
                />
                {/* Gold top accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: "var(--gold)",
                  }}
                />
                {/* Content */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "1.5rem",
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
                      marginBottom: "0.35rem",
                    }}
                  >
                    {u.tag}
                  </span>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: "0.5rem",
                      lineHeight: 1.25,
                    }}
                  >
                    {u.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.82rem",
                      color: "rgba(255,255,255,0.72)",
                      lineHeight: 1.6,
                      marginBottom: "1rem",
                    }}
                  >
                    {u.desc}
                  </p>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                    }}
                  >
                    Explore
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━ STATS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <StatsSection />

      {/* ━━━━ QUICK LINKS — Photo cards, centered content ━ */}
      <section style={{ background: "var(--grey-50)", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="sec-tag" style={{ justifyContent: "center" }}>
              Quick Access
            </span>
            <h2
              style={{
                fontSize: "clamp(1.375rem, 2.5vw, 2rem)",
                fontWeight: 600,
                color: "var(--navy)",
                marginTop: "0.5rem",
              }}
            >
              What Would You Like to Do?
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1.25rem",
            }}
          >
            {[
              {
                // Fleet of Toyota vehicles (relevant to Briscoe Motors)
                img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
                label: "Products Catalogue",
                desc: "Browse Toyota vehicles, forklifts, MHE & ELGi compressors",
                to: "/products",
                cta: "Browse Products",
              },
              {
                // Clear shot of credit card and point of service / payment terminal
                img: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=600&q=80",
                label: "Pay Invoice Online",
                desc: "Securely pay for products, services and invoices via Paystack",
                to: "/payment",
                cta: "Make Payment",
              },
              {
                // Close up of hands scheduling using a calendar app/diary
                img: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=600&q=80",
                label: "Book Appointment",
                desc: "Schedule a service, consultation or product demonstration",
                to: "/booking",
                cta: "Book Now",
              },
              {
                // Customer logging in / accessing secure portal on device
                img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80",
                label: "My Account",
                desc: "View your bookings, transactions and download receipts",
                to: "/account",
                cta: "Sign In",
              },
            ].map(({ img, label, desc, to, cta }) => (
              <Link
                key={to}
                to={to}
                style={{
                  position: "relative",
                  height: 240,
                  borderRadius: 10,
                  overflow: "hidden",
                  display: "block",
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(15,30,74,0.12)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 48px rgba(15,30,74,0.22)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(15,30,74,0.12)";
                }}
              >
                {/* Background photo */}
                <img
                  src={img}
                  alt={label}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                {/* Navy gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, rgba(10,18,40,0.88) 0%, rgba(10,18,40,0.65) 60%, rgba(10,18,40,0.45) 100%)",
                  }}
                />
                {/* Gold top bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: "var(--gold)",
                  }}
                />
                {/* Centred content */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "1.75rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: "0.5rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {label}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.82rem",
                      color: "rgba(255,255,255,0.72)",
                      lineHeight: 1.6,
                      marginBottom: "1.25rem",
                      maxWidth: 260,
                    }}
                  >
                    {desc}
                  </p>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.75rem 1.75rem",
                      borderRadius: 6,
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      color: "#ffffff",
                      backdropFilter: "blur(4px)",
                      transition: "background 0.2s",
                    }}
                  >
                    {cta} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,220px),1fr))",
              gap: "1.25rem",
            }}
          >
            {WHY.map(({ n, label, img, desc }) => (
              <div
                key={n}
                style={{
                  background: "#fff",
                  borderRadius: 6,
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(15,30,74,0.06)",
                  transition: "transform 0.25s, box-shadow 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 32px rgba(15,30,74,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 12px rgba(15,30,74,0.06)";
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━ HOW WE WORK ━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="section" style={{ background: "var(--navy)" }}>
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,220px),1fr))",
              gap: "0",
            }}
          >
            {PROCESS.map(({ n, title, desc }, i) => (
              <div
                key={n}
                style={{
                  padding: "2rem 1.5rem",
                  borderRight:
                    i < PROCESS.length - 1
                      ? "1px solid rgba(255,255,255,0.08)"
                      : "none",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    border: "1px solid rgba(201,146,10,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.25rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                    }}
                  >
                    {n}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: "0.6rem",
                    lineHeight: 1.35,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.65)",
                    lineHeight: 1.75,
                  }}
                >
                  {desc}
                </p>
              </div>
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
            Talk to our specialists for a free consultation on your automotive,
            material handling, compressed air or property needs.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/contact" className="btn btn--gold btn--lg">
              Request a Quote
            </Link>
            <Link to="/booking" className="btn btn--outline-white btn--lg">
              Book Appointment
            </Link>
            <Link to="/payment" className="btn btn--outline-white btn--lg">
              Pay Invoice
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
