import { Link } from "react-router-dom";

const REPORTS = [
  {
    year: "2025",
    title: "RT Briscoe Group Annual Report 2025",
    type: "Annual Report",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=700&q=80",
  },
  {
    year: "2024",
    title: "RT Briscoe Group Annual Report 2024",
    type: "Annual Report",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80",
  },
  {
    year: "2025",
    title: "Interim Financial Results H1 2025",
    type: "Interim Report",
    img: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=700&q=80",
  },
  {
    year: "2025",
    title: "Sustainability & ESG Report 2025",
    type: "ESG Report",
    img: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=700&q=80",
  },
  {
    year: "2025",
    title: "Corporate Governance Report 2025",
    type: "Governance",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=700&q=80",
  },
  {
    year: "2024",
    title: "Audited Financial Statements 2024",
    type: "Financial Statements",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=700&q=80",
  },
];

const LEADERSHIP = [
  {
    name: "Chairman",
    desc: "Non-Executive Chair of the Board",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Group MD / CEO",
    desc: "Executive Director, Group Operations",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "CFO",
    desc: "Chief Financial Officer",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Board of Directors",
    desc: "Oversight, Governance & Strategy",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Audit Committee",
    desc: "Financial Integrity & Controls",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Risk Committee",
    desc: "Enterprise Risk Management",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80",
  },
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
          padding: "3rem 0",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                label: "Listed Exchange",
                value: "NGX (Nigeria)",
                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80",
              },
              {
                label: "Ticker Symbol",
                value: "RTBRISCOE",
                img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=400&h=400&q=80",
              },
              {
                label: "FY Revenue",
                value: "₦8.4B+",
                img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=400&h=400&q=80",
              },
              {
                label: "Market Cap",
                value: "Est. ₦12B+",
                img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=400&h=400&q=80",
              },
              {
                label: "Incorporated",
                value: "1957",
                img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&h=400&q=80",
              },
              {
                label: "Employees",
                value: "800+",
                img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&h=400&q=80",
              },
            ].map(({ label, value, img }) => (
              <div
                key={label}
                style={{
                  textAlign: "center",
                  padding: "1.75rem 1rem",
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.borderColor = "var(--gold)";
                  e.currentTarget.style.boxShadow =
                    "0 14px 30px rgba(15,30,74,0.12)";
                  const photo = e.currentTarget.querySelector("img");
                  if (photo) photo.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                  const photo = e.currentTarget.querySelector("img");
                  if (photo) photo.style.transform = "scale(1)";
                }}
              >
                <div
                  style={{
                    width: 74,
                    height: 74,
                    borderRadius: "50%",
                    overflow: "hidden",
                    margin: "0 auto 0.9rem",
                    border: "3px solid var(--gold)",
                    boxShadow: "0 4px 14px rgba(15,30,74,0.15)",
                  }}
                >
                  <img
                    src={img}
                    alt={label}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 600,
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
            {REPORTS.map(({ year, title, type, img }) => (
              <div
                key={title}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--gold)";
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 44px rgba(15,30,74,0.14)";
                  const im = e.currentTarget.querySelector("img");
                  if (im) im.style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  const im = e.currentTarget.querySelector("img");
                  if (im) im.style.transform = "scale(1)";
                }}
              >
                {/* Photo header */}
                <div
                  style={{
                    position: "relative",
                    height: 150,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={img}
                    alt={title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(10,18,40,0.55) 0%, rgba(10,18,40,0.1) 60%)",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "0.8rem",
                      left: "0.8rem",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "#fff",
                      background: "var(--navy)",
                      padding: "0.25rem 0.7rem",
                      borderRadius: 100,
                    }}
                  >
                    {type} · {year}
                  </span>
                </div>
                <div style={{ padding: "1.25rem 1.5rem 1.5rem" }}>
                  <p
                    style={{
                      fontWeight: 700,
                      color: "var(--navy)",
                      fontSize: "0.95rem",
                      lineHeight: 1.4,
                      marginBottom: "0.6rem",
                    }}
                  >
                    {title}
                  </p>
                  <button
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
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
            {LEADERSHIP.map(({ name, desc, img }) => (
              <div
                key={name}
                style={{
                  textAlign: "center",
                  padding: "1.75rem",
                  background: "var(--bg-light)",
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 44px rgba(15,30,74,0.14)";
                  const im = e.currentTarget.querySelector("img");
                  if (im) im.style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--bg-light)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  const im = e.currentTarget.querySelector("img");
                  if (im) im.style.transform = "scale(1)";
                }}
              >
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: "50%",
                    overflow: "hidden",
                    margin: "0 auto 1rem",
                    border: "3px solid var(--gold)",
                  }}
                >
                  <img
                    src={img}
                    alt={name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.5s ease",
                    }}
                  />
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
              fontWeight: 600,
              fontSize: "clamp(1.5rem,3vw,2rem)",
              marginBottom: "1rem",
              color: "#fff",
            }}
          >
            Investor & Shareholder Enquiries
          </h2>
          <p style={{ opacity: 0.72, marginBottom: "2rem", color: "#fff" }}>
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
