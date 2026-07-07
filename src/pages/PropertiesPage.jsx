import { Link } from "react-router-dom";

const DEVELOPMENTS = [
  {
    name: "Aloe Vera Terrace",
    type: "Residential",
    status: "Completed",
    icon: "🏘️",
    desc: "Upscale residential terrace development in Lagos — thoughtfully designed with premium finishes and modern amenities.",
  },
  {
    name: "Heliconia Court",
    type: "Residential",
    status: "Completed",
    icon: "🏠",
    desc: "Luxury residential court development combining elegant architecture with practical living spaces.",
  },
  {
    name: "Mixed-Use Developments",
    type: "Mixed-Use",
    status: "Portfolio",
    icon: "🏢",
    desc: "Briscoe Properties manages a portfolio of mixed-use properties combining retail, commercial and residential spaces.",
  },
  {
    name: "Commercial Properties",
    type: "Commercial",
    status: "Active",
    icon: "🏬",
    desc: "Strategic commercial property assets managed for maximum yield and long-term capital appreciation.",
  },
];

const SERVICES = [
  {
    title: "Property Development",
    icon: "🏗️",
    desc: "End-to-end property development from land acquisition through construction to completion and handover.",
  },
  {
    title: "Property Management",
    icon: "🔑",
    desc: "Professional management of residential and commercial properties — tenant management, maintenance and collections.",
  },
  {
    title: "Facility Management",
    icon: "⚙️",
    desc: "Comprehensive FM services including maintenance, security, cleaning and technical building management.",
  },
  {
    title: "Real Estate Investment Advisory",
    icon: "📊",
    desc: "Market analysis, investment structuring and advisory services for property portfolio growth.",
  },
  {
    title: "Lease & Sales Agency",
    icon: "📋",
    desc: "Residential and commercial property sales and leasing services with experienced property agents.",
  },
  {
    title: "Estate Agency Services",
    icon: "🤝",
    desc: "Full-service estate agency for buyers, sellers, landlords and tenants across Nigeria.",
  },
];

export default function PropertiesPage() {
  return (
    <>
      <div
        className="page-hero"
        style={{
          background:
            "linear-gradient(135deg, #1a1000 0%, #3d2800 55%, #5a3d00 100%)",
        }}
      >
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            ›{" "}
            <Link to="/businesses" style={{ color: "inherit" }}>
              Businesses
            </Link>{" "}
            › Briscoe Properties
          </p>
          <h1 className="page-hero__title">Briscoe Properties</h1>
          <p className="page-hero__desc">
            Top-notch property development, property and facility management
            services across Nigeria. Delivering quality residential, commercial
            and mixed-use developments.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="btn btn--gold">
              View Properties
            </Link>
            <Link to="/contact" className="btn btn--outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Visit briscoeproperties.com banner */}
      <div
        style={{
          background: "var(--gold)",
          color: "#fff",
          padding: "1.25rem 0",
          textAlign: "center",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            gap: "1.5rem",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontWeight: 700 }}>
            🌐 Visit the dedicated Briscoe Properties website:
          </span>
          <a
            href="https://briscoeproperties.com"
            target="_blank"
            rel="noreferrer"
            style={{
              background: "#fff",
              color: "var(--gold)",
              padding: "0.4rem 1.25rem",
              borderRadius: 6,
              fontWeight: 700,
              fontSize: "0.88rem",
            }}
          >
            briscoeproperties.com ↗
          </a>
        </div>
      </div>

      {/* Developments */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag sec-tag--gold">Our Portfolio</span>
            <h2 className="sec-title">Property Developments</h2>
            <div className="divider divider--gold divider--center" />
            <p
              className="sec-desc"
              style={{ textAlign: "center", margin: "0 auto" }}
            >
              Briscoe Properties has developed several upscale residential and
              mixed-use properties across Lagos and other key Nigerian cities.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
              gap: "1.5rem",
            }}
          >
            {DEVELOPMENTS.map(({ name, type, status, icon, desc }) => (
              <div
                key={name}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 40px rgba(201,146,10,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    height: 120,
                    background:
                      "linear-gradient(135deg, #3d2800 0%, var(--gold) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3.5rem",
                  }}
                >
                  {icon}
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      marginBottom: "0.75rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--gold)",
                        background: "rgba(201,146,10,0.1)",
                        padding: "0.2rem 0.6rem",
                        borderRadius: 100,
                      }}
                    >
                      {type}
                    </span>
                    <span
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--green)",
                        background: "rgba(46,125,50,0.1)",
                        padding: "0.2rem 0.6rem",
                        borderRadius: 100,
                      }}
                    >
                      {status}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontWeight: 700,
                      color: "var(--navy)",
                      fontSize: "1.05rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-light)",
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

      {/* Services */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag">Our Expertise</span>
            <h2 className="sec-title">Property Services</h2>
            <div className="divider divider--center" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
              gap: "1.5rem",
            }}
          >
            {SERVICES.map(({ title, icon, desc }) => (
              <div
                key={title}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "1.75rem",
                  border: "1px solid var(--border)",
                  display: "flex",
                  gap: "1.25rem",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.08)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: "1.75rem", flexShrink: 0 }}>{icon}</div>
                <div>
                  <h4
                    style={{
                      fontWeight: 700,
                      color: "var(--navy)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {title}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-light)",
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
            }}
          >
            Interested in a Briscoe Property?
          </h2>
          <p style={{ opacity: 0.72, marginBottom: "2rem" }}>
            Contact our property team or visit briscoeproperties.com for the
            full portfolio.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="btn btn--primary">
              Enquire Now
            </Link>
            <a
              href="https://briscoeproperties.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline-white"
            >
              Visit briscoeproperties.com ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
