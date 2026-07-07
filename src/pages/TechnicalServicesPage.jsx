import { Link } from "react-router-dom";

const PRODUCTS = [
  {
    name: "ELGi Oil-Lubricated Compressors",
    icon: "⚙️",
    desc: "Cost-effective, long-lasting compressed air solutions for light to heavy-duty industrial applications.",
    brand: "ELGi",
  },
  {
    name: "ELGi Oil-Free Compressors",
    icon: "💨",
    desc: "High-reliability oil-free air for pharmaceutical, food & beverage, electronics and other critical industries.",
    brand: "ELGi",
  },
  {
    name: "ELGi Portable Compressors",
    icon: "🔋",
    desc: "Robust trolley and skid compressors for remote and rugged construction, mining and utilities environments.",
    brand: "ELGi",
  },
  {
    name: "Industrial Power Tools",
    icon: "🔩",
    desc: "Professional-grade pneumatic and electric tools for manufacturing, maintenance and production lines.",
    brand: "Multiple",
  },
  {
    name: "Air Treatment Systems",
    icon: "🌬️",
    desc: "Dryers, filters and condensate management for clean, dry compressed air in all conditions.",
    brand: "ELGi / Partner",
  },
  {
    name: "Generator & Power Solutions",
    icon: "⚡",
    desc: "Reliable industrial generator sets and power solutions for uninterrupted operations.",
    brand: "Partner Brands",
  },
];

const SERVICES = [
  { title: "Installation & Commissioning", icon: "🔧" },
  { title: "Scheduled Preventive Maintenance", icon: "📋" },
  { title: "Emergency Breakdown Response", icon: "🚨" },
  { title: "Genuine ELGi Spare Parts", icon: "⚙️" },
  { title: "Energy Audits & Optimisation", icon: "📈" },
  { title: "Operator Training Programmes", icon: "🎓" },
  { title: "Maintenance Contracts (AMC)", icon: "📄" },
  { title: "Remote Monitoring & Diagnostics", icon: "📡" },
];

const SECTORS = [
  { name: "Manufacturing", icon: "🏭" },
  { name: "Oil & Gas", icon: "🛢️" },
  { name: "Healthcare", icon: "🏥" },
  { name: "Automotive", icon: "🚗" },
  { name: "Food & Beverage", icon: "🍾" },
  { name: "Construction", icon: "🏗️" },
  { name: "Textiles", icon: "🧵" },
  { name: "Electronics", icon: "💡" },
];

export default function TechnicalServicesPage() {
  return (
    <>
      <div
        className="page-hero"
        style={{
          background:
            "linear-gradient(135deg, #1a1000 0%, #3d2a00 50%, #5a3d00 100%)",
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
            › Technical Services
          </p>
          <h1 className="page-hero__title">
            Briscoe Technical Products & Services
          </h1>
          <p className="page-hero__desc">
            Authorised ELGi distributor for Nigeria. Supplying premium air
            compressors, industrial equipment and providing expert technical
            service and support.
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
              Request a Quote
            </Link>
            <Link to="/contact" className="btn btn--outline-white">
              Book a Service
            </Link>
          </div>
        </div>
      </div>

      {/* ELGi Feature Banner */}
      <section
        style={{ background: "#003087", color: "#fff", padding: "3rem 0" }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            gap: "2rem",
            alignItems: "center",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: "3rem" }}>⚙️</div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <strong
              style={{
                fontSize: "1.1rem",
                display: "block",
                marginBottom: "0.25rem",
              }}
            >
              Authorised ELGi Distributor — Nigeria
            </strong>
            <p style={{ opacity: 0.75, fontSize: "0.9rem" }}>
              Briscoe Technical Products is the official authorised distributor
              of ELGi Equipments Limited — India's leading air compressor
              manufacturer — for the Nigerian market.
            </p>
          </div>
          <a
            href="https://www.elgi.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn--white btn--sm"
          >
            Visit ELGi Website ↗
          </a>
        </div>
      </section>

      {/* Products */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 620,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag sec-tag--gold">Product Catalogue</span>
            <h2 className="sec-title">Technical Products & Equipment</h2>
            <div className="divider divider--gold divider--center" />
            <p
              className="sec-desc"
              style={{ textAlign: "center", margin: "0 auto" }}
            >
              From oil-lubricated to oil-free compressors, portable units and
              complete air treatment systems — we supply what your business
              needs.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))",
              gap: "1.5rem",
            }}
          >
            {PRODUCTS.map(({ name, icon, desc, brand }) => (
              <div
                key={name}
                style={{
                  padding: "2rem",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  background: "#fff",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--gold)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 32px rgba(201,146,10,0.12)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                  {icon}
                </div>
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
                  {brand}
                </span>
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "var(--navy)",
                    margin: "0.75rem 0 0.5rem",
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
            <span className="sec-tag">Service Excellence</span>
            <h2 className="sec-title">Technical Support Services</h2>
            <div className="divider divider--center" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
              gap: "1.25rem",
            }}
          >
            {SERVICES.map(({ title, icon }) => (
              <div
                key={title}
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  padding: "1.5rem",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                  border: "1px solid var(--border)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--gold)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>
                  {icon}
                </span>
                <span
                  style={{
                    fontWeight: 600,
                    color: "var(--navy)",
                    fontSize: "0.9rem",
                  }}
                >
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section
        className="section--sm"
        style={{ background: "var(--navy)", color: "#fff" }}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="sec-tag sec-tag--white">Industries We Serve</span>
            <h2 className="sec-title sec-title--white">Sectors & Markets</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
              gap: "1rem",
            }}
          >
            {SECTORS.map(({ name, icon }) => (
              <div
                key={name}
                style={{
                  textAlign: "center",
                  padding: "1.5rem 1rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 10,
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(201,146,10,0.15)";
                  e.currentTarget.style.borderColor = "rgba(201,146,10,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                  {icon}
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  {name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "72px 0",
          background: "var(--gold)",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: "clamp(1.5rem,3vw,2rem)",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            Need an Air Compressor or Technical Service?
          </h2>
          <p style={{ opacity: 0.9, marginBottom: "2rem" }}>
            Our ELGi-certified engineers are ready to help. Free consultation
            available.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="btn btn--white">
              Get a Quote
            </Link>
            <Link to="/contact" className="btn btn--outline-white">
              Book a Service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
