import { Link } from "react-router-dom";

const PILLARS = [
  {
    icon: "🌱",
    color: "#2E7D32",
    title: "Environmental Responsibility",
    desc: "We are committed to reducing our carbon footprint, optimising energy use across our operations and ensuring responsible disposal of waste and materials.",
  },
  {
    icon: "👥",
    color: "#1E72BE",
    title: "Community Investment",
    desc: "Through education grants, vocational training, healthcare support and infrastructure investments, we uplift the communities where we operate.",
  },
  {
    icon: "🏭",
    color: "#CC1A1A",
    title: "Local Manufacturing & Supply",
    desc: "We prioritise local procurement, Nigerian vendors and homegrown talent — driving economic growth and reducing import dependency.",
  },
  {
    icon: "🎓",
    color: "#C9920A",
    title: "Talent & Skills Development",
    desc: "Investing in our people through training, certification and career development programmes that build Nigeria's industrial workforce.",
  },
  {
    icon: "⚖️",
    color: "#9C27B0",
    title: "Ethical Business Conduct",
    desc: "We operate with transparency, accountability and integrity across all governance, financial and supplier relationships.",
  },
  {
    icon: "🔋",
    color: "#00838F",
    title: "Clean Energy Transition",
    desc: "Supporting the shift to cleaner energy through electric equipment, energy-efficient compressors and green logistics planning.",
  },
];

const GOALS = [
  { target: "30%", label: "Emission Reduction by 2030", pct: 30 },
  { target: "100%", label: "Renewable Office Energy by 2028", pct: 48 },
  { target: "500", label: "Annual Apprenticeships by 2027", pct: 62 },
  { target: "₦1B", label: "Community Investment 2026–2030", pct: 18 },
];

export default function SustainabilityPage() {
  return (
    <>
      <div
        className="page-hero"
        style={{
          background:
            "linear-gradient(135deg, #0a1f10 0%, #1a3a20 50%, #2e5e38 100%)",
        }}
      >
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            › Sustainability
          </p>
          <h1 className="page-hero__title">
            Sustainability & Corporate Responsibility
          </h1>
          <p className="page-hero__desc">
            R.T. Briscoe Group is committed to responsible, sustainable business
            — balancing commercial growth with environmental stewardship and
            community development.
          </p>
        </div>
      </div>

      {/* Intro */}
      <section className="section" style={{ background: "#fff" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "3rem",
            alignItems: "center",
          }}
        >
          <div>
            <span className="sec-tag sec-tag--blue">Our Commitment</span>
            <h2 className="sec-title">
              Building a Better Business for a Better Nigeria
            </h2>
            <div className="divider divider--blue" />
            <p className="sec-desc" style={{ marginBottom: "1.5rem" }}>
              We believe that commercial success and social responsibility are
              not mutually exclusive. Since 1957, R.T. Briscoe Group has been a
              positive force for development in Nigeria — creating employment,
              supporting communities and operating with integrity.
            </p>
            <p className="sec-desc">
              Our six sustainability pillars guide every investment decision,
              operational policy and stakeholder engagement across the group.
            </p>
          </div>
          <div
            style={{
              background: "linear-gradient(135deg, #0a1f10, #2e5e38)",
              borderRadius: 16,
              padding: "2.5rem",
              color: "#fff",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🌍</div>
            <h3
              style={{
                fontWeight: 800,
                fontSize: "1.3rem",
                marginBottom: "1rem",
              }}
            >
              UN SDG Alignment
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.72)",
                lineHeight: 1.75,
                marginBottom: "1.25rem",
              }}
            >
              Our sustainability framework is aligned with the United Nations
              Sustainable Development Goals — in particular SDG 8 (Decent Work),
              SDG 9 (Industry & Innovation), SDG 11 (Sustainable Cities) and SDG
              13 (Climate Action).
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {["SDG 8", "SDG 9", "SDG 11", "SDG 12", "SDG 13"].map((g) => (
                <span
                  key={g}
                  style={{
                    padding: "0.25rem 0.6rem",
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: 4,
                    fontSize: "0.78rem",
                    fontWeight: 700,
                  }}
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6 Pillars */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag">Our Framework</span>
            <h2 className="sec-title">Six Pillars of Sustainability</h2>
            <div className="divider divider--center" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "1.5rem",
            }}
          >
            {PILLARS.map(({ icon, color, title, desc }) => (
              <div
                key={title}
                style={{
                  background: "#fff",
                  padding: "2rem",
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  borderTop: `4px solid ${color}`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 16px 40px ${color}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>
                  {icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: "0.6rem",
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-light)",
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

      {/* Progress Targets */}
      <section
        className="section"
        style={{ background: "var(--navy)", color: "#fff" }}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="sec-tag sec-tag--white">2030 Targets</span>
            <h2 className="sec-title sec-title--white">
              Our Sustainability Goals
            </h2>
            <div className="divider divider--white divider--center" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "1.5rem",
            }}
          >
            {GOALS.map(({ target, label, pct }) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 12,
                  padding: "1.75rem",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(1.8rem,3vw,2.5rem)",
                    fontWeight: 900,
                    color: "#fff",
                    marginBottom: "0.25rem",
                  }}
                >
                  {target}
                </div>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.65)",
                    marginBottom: "1.25rem",
                  }}
                >
                  {label}
                </p>
                <div
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: 4,
                    height: 6,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      background: "var(--gold)",
                      borderRadius: 4,
                      transition: "width 1s ease",
                    }}
                  />
                </div>
                <p
                  style={{
                    fontSize: "0.72rem",
                    color: "rgba(255,255,255,0.4)",
                    marginTop: "0.4rem",
                  }}
                >
                  {pct}% achieved
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          padding: "72px 0",
          background: "#2E7D32",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2
            style={{
              fontWeight: 800,
              fontSize: "clamp(1.5rem,3vw,2rem)",
              marginBottom: "1rem",
            }}
          >
            Download Our Sustainability Report
          </h2>
          <p style={{ opacity: 0.85, marginBottom: "2rem" }}>
            Read the full RT Briscoe Group Sustainability & ESG Report 2025.
          </p>
          <button className="btn btn--white">↓ Download Report (PDF)</button>
        </div>
      </section>
    </>
  );
}
