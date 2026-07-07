import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import NewsSection from "../components/NewsSection";
const ABOUT_IMG =
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80";
const FACTORY_IMG =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80";
const UNITS = [
  {
    num: "01",
    title: "Briscoe Motors",
    sub: "Authorised Toyota Dealer",
    desc: "The full Toyota range — Hilux, Land Cruiser, Prado, Corolla, Camry, Hiace and more — backed by certified workshop service and genuine OEM parts across Nigeria.",
    to: "/motors",
  },
  {
    num: "02",
    title: "Briscoe MHE",
    sub: "Material Handling Equipment",
    desc: "Toyota Forklift & MHE solutions — forklifts, stackers, pallet trucks and racking systems delivering safe, efficient warehousing and logistics for your operations.",
    to: "/material-handling",
  },
  {
    num: "03",
    title: "Briscoe Elgi",
    sub: "ELGi Air Compressors",
    desc: "Authorised ELGi distributor — 2 million+ installations in 70+ countries. Oil-lubricated, oil-free, and portable compressors with full technical support.",
    to: "/technical-services",
  },
  {
    num: "04",
    title: "Briscoe Properties",
    sub: "Property Development & FM",
    desc: "Top-notch property development and facility management — developers of upscale residential and mixed-use properties including Aloe Vera Terrace and Heliconia Court.",
    to: "/properties",
  },
];
const REASONS = [
  {
    num: "01",
    title: "Industry Expertise",
    desc: "Over 67 years of deep industry knowledge across automotive, industrial equipment, engineering and property sectors in Nigeria and West Africa.",
  },
  {
    num: "02",
    title: "Trusted Global Brands",
    desc: "Authorised distributor for Toyota and ELGi — genuine parts, factory-backed service and full manufacturer warranty on every product.",
  },
  {
    num: "03",
    title: "Customer First",
    desc: "400,000+ customers served. Competitive rates, superior quality and technology-driven service systems that put you in control.",
  },
  {
    num: "04",
    title: "Nationwide Coverage",
    desc: "Service centres and field engineers across all 36 states — rapid response, preventive maintenance and 24/7 emergency breakdown support.",
  },
];
const PROCESS = [
  {
    num: "01",
    title: "Enquiry & Consultation",
    desc: "Submit an enquiry or call our team. Our specialists understand your needs and recommend the right product or service.",
  },
  {
    num: "02",
    title: "Quotation & Proposal",
    desc: "We provide a detailed, competitive quotation tailored to your specification, timeline and budget.",
  },
  {
    num: "03",
    title: "Delivery & Installation",
    desc: "Products are delivered and professionally installed by our certified engineers with full handover and training.",
  },
  {
    num: "04",
    title: "After-Sales Support",
    desc: "Ongoing preventive maintenance, spare parts supply and emergency breakdown response to keep you running.",
  },
];
function SectionHeader({ tag, title, desc, light = false }) {
  return (
    <div
      style={{
        maxWidth: 560,
        textAlign: "left",
        marginBottom: "3rem",
      }}
    >
      {" "}
      <span
        className={`sec-tag${light ? " sec-tag--white" : ""}`}
          style={{}}
      >
        {tag}
      </span>{" "}
      <h2
        style={{
          fontSize: "clamp(1.5rem, 3vw, 2.125rem)",
          fontWeight: 600,
          lineHeight: 1.2,
          color: light ? "#fff" : "var(--navy)",
          letterSpacing: "-0.015em",
          margin: "0 0 " + (desc ? "1rem" : "0"),
        }}
      >
        {title}
      </h2>{" "}
      {desc && (
        <p
          style={{
            fontSize: "1rem",
            color: light ? "rgba(255,255,255,0.68)" : "var(--text-mid)",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          {desc}
        </p>
      )}{" "}
    </div>
  );
}
export default function HomePage() {
  return (
    <>
      {" "}
      {/* ── HERO ─────────────────────────────────────────── */}{" "}
      <HeroSection />{" "}
      {/* ── TRUST BAR ────────────────────────────────────── */}{" "}
      <div style={{ background: "var(--navy)" }}>
        {" "}
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2.5rem",
            padding: "0.875rem 2rem",
            flexWrap: "wrap",
          }}
        >
          {" "}
          {[
            "Authorised Toyota Dealer",
            "Authorised ELGi Distributor",
            "67+ Years of Excellence",
            "400,000+ Customers Served",
          ].map((t, i) => (
            <span
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.72rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.55)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {" "}
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "var(--gold)",
                  display: "block",
                  flexShrink: 0,
                }}
              />{" "}
              {t}{" "}
            </span>
          ))}{" "}
        </div>{" "}
      </div>{" "}
      {/* ── ABOUT — Split layout ──────────────────────────── */}{" "}
      <section className="section" style={{ background: "#fff" }}>
        {" "}
        <div className="container">
          {" "}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              gap: "4rem",
              alignItems: "center",
            }}
          >
            {" "}
            <div style={{ position: "relative" }}>
              {" "}
              <img
                src={ABOUT_IMG}
                alt="RT Briscoe leadership team"
                style={{
                  width: "100%",
                  height: 460,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
              />{" "}
              <div
                style={{
                  position: "absolute",
                  bottom: -20,
                  right: -16,
                  background: "var(--navy)",
                  color: "#fff",
                  borderRadius: 8,
                  padding: "1.25rem 1.75rem",
                  boxShadow: "0 12px 32px rgba(15,30,74,0.25)",
                  zIndex: 1,
                }}
              >
                {" "}
                <div
                  style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}
                >
                  67
                  <span style={{ color: "var(--gold)", fontSize: "1.25rem" }}>
                    +
                  </span>
                </div>{" "}
                <div
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.55)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginTop: 4,
                  }}
                >
                  Years of Excellence
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div style={{ paddingBottom: 20 }}>
              {" "}
              <SectionHeader
                tag="About RT Briscoe"
                title="Nigeria's Most Trusted Industrial Group Since 1957"
              />{" "}
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--text-mid)",
                  lineHeight: 1.8,
                  marginBottom: "1.75rem",
                }}
              >
                {" "}
                R.T. Briscoe Nigeria Plc is a leading diversified conglomerate
                with four independently managed business units — serving Nigeria
                and West Africa with world-class automotive, material handling,
                compressed air and property solutions for over 67 years.{" "}
              </p>{" "}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.6rem",
                  marginBottom: "2rem",
                }}
              >
                {" "}
                {[
                  "Toyota franchise dealer",
                  "Authorised ELGi distributor",
                  "ISO-certified workshops",
                  "Genuine OEM spare parts",
                  "400,000+ customers",
                  "Nationwide service network",
                ].map((f) => (
                  <div
                    key={f}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.85rem",
                      color: "var(--text-mid)",
                      fontWeight: 500,
                    }}
                  >
                    {" "}
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        background: "rgba(201,146,10,0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {" "}
                      <svg width="9" height="9" viewBox="0 0 12 12">
                        <polyline
                          points="2 6 5 9 10 3"
                          fill="none"
                          stroke="var(--gold)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>{" "}
                    </span>{" "}
                    {f}{" "}
                  </div>
                ))}{" "}
              </div>{" "}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                {" "}
                <Link to="/about" className="btn btn--primary">
                  Our Story →
                </Link>{" "}
                <Link to="/contact" className="btn btn--outline">
                  Contact Us
                </Link>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* ── BUSINESSES — Conxora numbered list ───────────── */}{" "}
      <section className="section" style={{ background: "var(--grey-50)" }}>
        {" "}
        <div className="container">
          {" "}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 560px), 1fr))",
              gap: "3.5rem",
              alignItems: "flex-start",
            }}
          >
            {" "}
            <div>
              {" "}
              <SectionHeader
                tag="Our Businesses"
                title="Four Independently Managed Business Units"
                desc="Each unit operates under the RT Briscoe Group umbrella with dedicated teams, branded infrastructure and full-service capabilities."
              />{" "}
              <Link to="/businesses" className="btn btn--primary">
                View All Businesses →
              </Link>{" "}
            </div>{" "}
            <div>
              {" "}
              {UNITS.map(({ num, title, sub, desc, to }, i) => (
                <div
                  key={num}
                  style={{
                    padding: "1.5rem 0",
                    borderBottom: "1px solid var(--grey-200)",
                    display: "grid",
                    gridTemplateColumns: "40px 1fr 40px",
                    gap: "1rem",
                    alignItems: "flex-start",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#fff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  {" "}
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                      letterSpacing: "0.08em",
                      paddingTop: 3,
                    }}
                  >
                    {num}
                  </span>{" "}
                  <div>
                    {" "}
                    <p
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        color: "var(--grey-400)",
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {sub}
                    </p>{" "}
                    <h3
                      style={{
                        fontSize: "1.0625rem",
                        fontWeight: 600,
                        color: "var(--navy)",
                        marginBottom: "0.5rem",
                        lineHeight: 1.3,
                      }}
                    >
                      {title}
                    </h3>{" "}
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-light)",
                        lineHeight: 1.75,
                      }}
                    >
                      {desc}
                    </p>{" "}
                  </div>{" "}
                  <Link
                    to={to}
                    aria-label={`Explore ${title}`}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "1px solid var(--grey-200)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--navy)",
                      flexShrink: 0,
                      transition: "all 0.2s",
                      marginTop: 2,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--navy)";
                      e.currentTarget.style.color = "#fff";
                      e.currentTarget.style.borderColor = "var(--navy)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--navy)";
                      e.currentTarget.style.borderColor = "var(--grey-200)";
                    }}
                  >
                    {" "}
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>{" "}
                  </Link>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* ── STATS ─────────────────────────────────────────── */}{" "}
      <StatsSection />{" "}
      {/* ── WHY CHOOSE US — 4 cards ──────────────────────── */}{" "}
      <section className="section" style={{ background: "#fff" }}>
        {" "}
        <div className="container">
          {" "}
          <SectionHeader
            tag="Why Choose Us"
            title="Four Reasons Nigeria Trusts RT Briscoe"
          />{" "}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: "1.5rem",
            }}
          >
            {" "}
            {REASONS.map(({ num, title, desc }) => (
              <div
                key={num}
                style={{
                  padding: "2rem",
                  background: "var(--grey-50)",
                  borderRadius: 8,
                  borderTop: "3px solid var(--navy)",
                  transition: "transform 0.25s, box-shadow 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 32px rgba(15,30,74,0.09)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {" "}
                <span
                  style={{
                    display: "block",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    color: "var(--gold)",
                    letterSpacing: "0.12em",
                    marginBottom: "0.85rem",
                  }}
                >
                  {num}
                </span>{" "}
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                    marginBottom: "0.6rem",
                    lineHeight: 1.3,
                  }}
                >
                  {title}
                </h3>{" "}
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-light)",
                    lineHeight: 1.75,
                  }}
                >
                  {desc}
                </p>{" "}
              </div>
            ))}{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* ── HOW WE WORK — Numbered process ───────────────── */}{" "}
      <section className="section" style={{ background: "var(--navy)" }}>
        {" "}
        <div className="container">
          {" "}
          <SectionHeader
            tag="How We Work"
            title="A Clear Four-Step Process"
            desc="From first enquiry to long-term support — a seamless, end-to-end customer experience."
            light
          />{" "}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: "0",
            }}
          >
            {" "}
            {PROCESS.map(({ num, title, desc }, i) => (
              <div
                key={num}
                style={{
                  padding: "2rem 1.75rem",
                  borderRight:
                    i < PROCESS.length - 1
                      ? "1px solid rgba(255,255,255,0.07)"
                      : "none",
                }}
              >
                {" "}
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    border: "1px solid rgba(201,146,10,0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.25rem",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {num}
                  </span>{" "}
                </div>{" "}
                <h3
                  style={{
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: "0.6rem",
                    lineHeight: 1.35,
                  }}
                >
                  {title}
                </h3>{" "}
                <p
                  style={{
                    fontSize: "0.83rem",
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.75,
                  }}
                >
                  {desc}
                </p>{" "}
              </div>
            ))}{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* ── COMMITMENT — Split with image overlay ────────── */}{" "}
      <section style={{ background: "#fff" }}>
        {" "}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
          }}
        >
          {" "}
          <div
            style={{ position: "relative", minHeight: 420, overflow: "hidden" }}
          >
            {" "}
            <img
              src={FACTORY_IMG}
              alt="Industrial operations"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                minHeight: 420,
              }}
            />{" "}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(15,30,74,0.88) 0%, rgba(15,30,74,0.4) 100%)",
              }}
            />{" "}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "2.5rem",
              }}
            >
              {" "}
              <p
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  color: "#fff",
                  lineHeight: 1.45,
                  maxWidth: 340,
                }}
              >
                {" "}
                "We go the extra mile to ensure every customer is satisfied with
                the service rendered."{" "}
              </p>{" "}
              <p
                style={{
                  fontSize: "0.72rem",
                  color: "rgba(255,255,255,0.5)",
                  marginTop: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                RT Briscoe Group — Core Promise
              </p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            style={{
              padding: "4rem 3rem",
              background: "var(--grey-50)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {" "}
            <SectionHeader
              tag="Our Commitment"
              title="Experienced. Reliable. Customer-First."
              desc="For over six decades, RT Briscoe has been the partner of choice for businesses that demand quality and value."
            />{" "}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {" "}
              {[
                {
                  l: "Experienced Customer Service",
                  d: "Dedicated teams trained to solve your problems fast and professionally.",
                },
                {
                  l: "Superior Quality Products",
                  d: "Genuine OEM parts and equipment from globally trusted manufacturers.",
                },
                {
                  l: "Competitive & Transparent Rates",
                  d: "Fair, clearly communicated pricing with no hidden costs.",
                },
                {
                  l: "Technology-Enabled Service Systems",
                  d: "Digital booking, customer portal and real-time service tracking.",
                },
              ].map(({ l, d }) => (
                <div
                  key={l}
                  style={{
                    display: "flex",
                    gap: "1rem",
                    paddingBottom: "1rem",
                    borderBottom: "1px solid var(--grey-200)",
                  }}
                >
                  {" "}
                  <div
                    style={{
                      width: 3,
                      background: "var(--gold)",
                      borderRadius: 2,
                      flexShrink: 0,
                      alignSelf: "stretch",
                      minHeight: 32,
                    }}
                  />{" "}
                  <div>
                    {" "}
                    <p
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: "var(--navy)",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {l}
                    </p>{" "}
                    <p
                      style={{
                        fontSize: "0.82rem",
                        color: "var(--text-light)",
                        lineHeight: 1.65,
                      }}
                    >
                      {d}
                    </p>{" "}
                  </div>{" "}
                </div>
              ))}{" "}
            </div>{" "}
            <div style={{ marginTop: "2rem" }}>
              {" "}
              <Link to="/contact" className="btn btn--primary">
                Book a Free Consultation →
              </Link>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* ── NEWS ──────────────────────────────────────────── */}{" "}
      <NewsSection />{" "}
      {/* ── CTA BAND ─────────────────────────────────────── */}{" "}
      <section
        style={{
          padding: "5rem 0",
          background:
            "linear-gradient(150deg, var(--navy-dark) 0%, var(--navy) 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {" "}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />{" "}
        <div
          className="container"
          style={{ position: "relative" }}
        >
          {" "}
          <span
            className="sec-tag sec-tag--white"
          >
            Ready to Start?
          </span>{" "}
          <h2
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              fontWeight: 600,
              color: "#fff",
              margin: "0 0 1.25rem",
              letterSpacing: "-0.01em",
            }}
          >
            {" "}
            Get World-Class Equipment & Service Today{" "}
          </h2>{" "}
          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.65)",
              maxWidth: 520,
              margin: "0 0 2.5rem",
              lineHeight: 1.75,
            }}
          >
            {" "}
            Talk to our specialists for a free consultation on your automotive,
            material handling, compressed air or property needs.{" "}
          </p>{" "}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "flex-start",
              flexWrap: "wrap",
            }}
          >
            {" "}
            <Link to="/contact" className="btn btn--gold btn--lg">
              Request a Quote
            </Link>{" "}
            <Link to="/contact" className="btn btn--outline-white btn--lg">
              Book Appointment
            </Link>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
    </>
  );
}
