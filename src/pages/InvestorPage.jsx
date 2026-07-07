import { Link } from "react-router-dom";

const REPORTS = [
  {
    year: "2025",
    title: "RT Briscoe Group Annual Report 2025",
    type: "Annual Report",
    icon: "📊",
  },
  {
    year: "2024",
    title: "RT Briscoe Group Annual Report 2024",
    type: "Annual Report",
    icon: "📊",
  },
  {
    year: "2025",
    title: "Interim Financial Results H1 2025",
    type: "Interim Report",
    icon: "📈",
  },
  {
    year: "2025",
    title: "Sustainability & ESG Report 2025",
    type: "ESG Report",
    icon: "🌱",
  },
  {
    year: "2025",
    title: "Corporate Governance Report 2025",
    type: "Governance",
    icon: "⚖️",
  },
  {
    year: "2024",
    title: "Audited Financial Statements 2024",
    type: "Financial Statements",
    icon: "📋",
  },
];

const LEADERSHIP = [
  { name: "Chairman", desc: "Non-Executive Chair of the Board" },
  { name: "Group MD / CEO", desc: "Executive Director, Group Operations" },
  { name: "CFO", desc: "Chief Financial Officer" },
  { name: "Board of Directors", desc: "Oversight, Governance & Strategy" },
  { name: "Audit Committee", desc: "Financial Integrity & Controls" },
  { name: "Risk Committee", desc: "Enterprise Risk Management" },
];

export default function InvestorPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            › Investor Relations
          </p>
          <h1 className="page-hero__title">Investor Relations</h1>
          <p className="page-hero__desc">
            Financial reports, governance documents, corporate disclosures and
            shareholder information for R.T. Briscoe Group Nigeria Limited.
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <section
        style={{
          background: "#fff",
          padding: "2.5rem 0",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
              gap: "0",
            }}
          >
            {[
              { label: "Listed Exchange", value: "NGX (Nigeria)", icon: "🏦" },
              { label: "Ticker Symbol", value: "RTBRISCOE", icon: "📊" },
              { label: "FY Revenue", value: "₦8.4B+", icon: "💰" },
              { label: "Market Cap", value: "Est. ₦12B+", icon: "📈" },
              { label: "Incorporated", value: "1957", icon: "📅" },
              { label: "Employees", value: "800+", icon: "👷" },
            ].map(({ label, value, icon }, i) => (
              <div
                key={label}
                style={{
                  textAlign: "center",
                  padding: "1.5rem 1rem",
                  borderRight: "1px solid var(--border)",
                }}
              >
                <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
                  {icon}
                </div>
                <div
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 800,
                    color: "var(--navy)",
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-light)",
                    marginTop: "0.25rem",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div className="container">
          <div style={{ marginBottom: "2.5rem" }}>
            <span className="sec-tag">Reports & Filings</span>
            <h2 className="sec-title">Financial Reports & Presentations</h2>
            <div className="divider" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "1.25rem",
            }}
          >
            {REPORTS.map(({ year, title, type, icon }) => (
              <div
                key={title}
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  padding: "1.5rem",
                  border: "1px solid var(--border)",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "flex-start",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--red)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(204,26,26,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span style={{ fontSize: "2rem", flexShrink: 0 }}>{icon}</span>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--red)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {type} · {year}
                  </p>
                  <p
                    style={{
                      fontWeight: 700,
                      color: "var(--navy)",
                      fontSize: "0.92rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {title}
                  </p>
                  <button
                    style={{
                      marginTop: "0.6rem",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "var(--red)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    ↓ Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag">Governance</span>
            <h2 className="sec-title">Corporate Governance Framework</h2>
            <div className="divider divider--center" />
            <p
              className="sec-desc"
              style={{ textAlign: "center", margin: "0 auto" }}
            >
              RT Briscoe Group upholds the highest standards of corporate
              governance, financial transparency and shareholder accountability.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: "1.25rem",
            }}
          >
            {LEADERSHIP.map(({ name, desc }) => (
              <div
                key={name}
                style={{
                  textAlign: "center",
                  padding: "1.75rem",
                  background: "var(--bg-light)",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--bg-light)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "var(--navy)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 0.75rem",
                    fontSize: "1.25rem",
                  }}
                >
                  🏛️
                </div>
                <h4
                  style={{
                    fontWeight: 700,
                    color: "var(--navy)",
                    fontSize: "0.95rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  {name}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact IR */}
      <section
        style={{
          padding: "72px 0",
          background: "var(--navy)",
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
            Investor & Shareholder Enquiries
          </h2>
          <p style={{ opacity: 0.72, marginBottom: "2rem" }}>
            For investor relations, share information, financial queries or
            analyst briefings, contact our IR team.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="mailto:investors@rtbriscoe.com"
              className="btn btn--primary"
            >
              investors@rtbriscoe.com
            </a>
            <Link to="/contact" className="btn btn--outline-white">
              Request IR Meeting
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
