import { Link } from "react-router-dom";

const PRODUCTS = [
  {
    name: "Manitou Telehandlers",
    icon: "🏗️",
    desc: "Fixed and rotating telescopic handlers for construction, agriculture and industry.",
    brand: "Manitou",
  },
  {
    name: "Counterbalance Forklifts",
    icon: "🔱",
    desc: "Electric, LPG and diesel forklifts for warehouses, docks and industrial floors.",
    brand: "Toyota / Manitou",
  },
  {
    name: "Pallet Trucks & Stackers",
    icon: "📦",
    desc: "Manual and electric pallet movers for efficient warehouse operations.",
    brand: "Logitrans",
  },
  {
    name: "Reach Trucks",
    icon: "📐",
    desc: "High-lift reach trucks for narrow-aisle and high-bay warehousing.",
    brand: "Manitou / KION",
  },
  {
    name: "Warehouse Systems",
    icon: "🏭",
    desc: "Complete racking, shelving and automated warehouse management solutions.",
    brand: "Multiple",
  },
  {
    name: "Aerial Work Platforms",
    icon: "🦺",
    desc: "Mobile elevating work platforms for safe working at height.",
    brand: "Manitou",
  },
];

const SERVICES = [
  {
    title: "Equipment Sales & Sourcing",
    icon: "🛒",
    desc: "We supply new and certified pre-owned material handling equipment from leading global brands.",
  },
  {
    title: "Installation & Commissioning",
    icon: "🔧",
    desc: "Full installation, setup and operator training for all supplied equipment.",
  },
  {
    title: "Preventive Maintenance",
    icon: "📋",
    desc: "Scheduled maintenance plans to maximise uptime and extend equipment life.",
  },
  {
    title: "Emergency Breakdown Service",
    icon: "🚨",
    desc: "24/7 breakdown response with factory-trained engineers across Nigeria.",
  },
  {
    title: "Spare Parts Supply",
    icon: "⚙️",
    desc: "Genuine OEM spare parts for all brands we distribute and service.",
  },
  {
    title: "Fleet Management",
    icon: "📊",
    desc: "Comprehensive fleet tracking, reporting and management solutions.",
  },
];

export default function MaterialHandlingPage() {
  return (
    <>
      <div
        className="page-hero"
        style={{
          background:
            "linear-gradient(135deg, #061828 0%, #1A4480 60%, #2460a0 100%)",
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
            › Material Handling
          </p>
          <h1 className="page-hero__title">
            Briscoe Material Handling Equipment
          </h1>
          <p className="page-hero__desc">
            Nigeria's trusted supplier of world-class material handling
            equipment. From forklifts and telehandlers to full warehouse systems
            — we deliver productivity, safety and reliability.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="btn btn--primary">
              Request a Quote
            </Link>
            <Link to="/contact" className="btn btn--outline-white">
              Book Service Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag sec-tag--blue">Our Equipment Range</span>
            <h2 className="sec-title">Material Handling Products</h2>
            <div className="divider divider--blue divider--center" />
            <p
              className="sec-desc"
              style={{ textAlign: "center", margin: "0 auto" }}
            >
              We supply and service a comprehensive range of industrial material
              handling equipment from globally trusted brands.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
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
                  e.currentTarget.style.borderColor = "#1E72BE";
                  e.currentTarget.style.boxShadow =
                    "0 8px 32px rgba(30,114,190,0.12)";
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
                    color: "#1E72BE",
                    background: "rgba(30,114,190,0.1)",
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
            <span className="sec-tag">After-Sales Support</span>
            <h2 className="sec-title">Complete Service & Support</h2>
            <div className="divider divider--center" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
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
                }}
              >
                <div style={{ fontSize: "1.75rem", flexShrink: 0 }}>{icon}</div>
                <div>
                  <h4
                    style={{
                      fontWeight: 700,
                      color: "var(--navy)",
                      marginBottom: "0.4rem",
                      fontSize: "1rem",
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

      {/* Manitou Feature */}
      <section
        className="section"
        style={{ background: "var(--navy)", color: "#fff" }}
      >
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
            gap: "3rem",
            alignItems: "center",
          }}
        >
          <div>
            <span className="sec-tag sec-tag--white">Featured Principal</span>
            <h2
              style={{
                fontSize: "clamp(1.75rem,3vw,2.5rem)",
                fontWeight: 600,
                color: "#fff",
                marginBottom: "0.85rem",
              }}
            >
              Authorised Manitou Dealer in Nigeria
            </h2>
            <div className="divider divider--white" />
            <p
              style={{
                fontSize: "1rem",
                color: "rgba(255,255,255,0.72)",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
              }}
            >
              Manitou Group is the world leader in material handling, recognised
              for over 60 years of innovation. As their authorised Nigerian
              dealer, Briscoe Material Handling provides the full Manitou
              product range with factory-backed support.
            </p>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                marginBottom: "2rem",
              }}
            >
              {[
                "Full Manitou product catalogue",
                "Factory-trained service engineers",
                "Genuine Manitou spare parts",
                "Manitou extended warranty options",
              ].map((i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,0.72)",
                  }}
                >
                  <span style={{ color: "#1E72BE", fontWeight: 700 }}>✓</span>{" "}
                  {i}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn--white">
              Request a Manitou Quote
            </Link>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: 16,
              padding: "3rem",
              border: "1px solid rgba(255,255,255,0.08)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "5rem", marginBottom: "1.5rem" }}>🏗️</div>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              Manitou Range Available
            </h3>
            {[
              "Fixed Telehandlers",
              "Rotating Telehandlers",
              "Articulated Loaders",
              "Mast Forklifts",
              "Mobile Elevating Work Platforms",
            ].map((p) => (
              <div
                key={p}
                style={{
                  padding: "0.6rem 0",
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                  fontSize: "0.9rem",
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "72px 0",
          background: "#1E72BE",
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
            Need Material Handling Equipment or Service?
          </h2>
          <p style={{ opacity: 0.85, marginBottom: "2rem" }}>
            Get a free consultation and equipment recommendation from our
            specialists.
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
              Request a Quote
            </Link>
            <Link to="/contact" className="btn btn--outline-white">
              Book a Service Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
