import { Link } from "react-router-dom";

const MODELS = [
  {
    name: "Toyota Hilux",
    icon: "🛻",
    cat: "Pickups",
    desc: "The legendary double-cab pickup — built tough for Nigeria's roads. Available in 4WD and 2WD variants.",
  },
  {
    name: "Toyota Land Cruiser",
    icon: "🚙",
    cat: "SUVs",
    desc: "World's most capable SUV. Unmatched off-road performance and premium comfort for executives and explorers.",
  },
  {
    name: "Toyota Prado",
    icon: "🚗",
    cat: "SUVs",
    desc: "Premium mid-size SUV combining luxury interior with genuine 4x4 capability. Corporate fleet favourite.",
  },
  {
    name: "Toyota Corolla",
    icon: "🚘",
    cat: "Sedans",
    desc: "Nigeria's best-selling sedan — dependable, fuel-efficient and packed with modern safety features.",
  },
  {
    name: "Toyota Camry",
    icon: "🚗",
    cat: "Sedans",
    desc: "The executive sedan of choice. Refined comfort, hybrid-ready technology and outstanding fuel economy.",
  },
  {
    name: "Toyota Hiace Bus",
    icon: "🚌",
    cat: "Buses",
    desc: "15-18 seater mini-bus widely used across Nigeria for corporate and commercial passenger transport.",
  },
  {
    name: "Toyota Dyna Truck",
    icon: "🚛",
    cat: "Light Trucks",
    desc: "Reliable light-duty truck for goods delivery, distribution and commercial fleet operations.",
  },
  {
    name: "Toyota RAV4",
    icon: "🚙",
    cat: "CUVs",
    desc: "Stylish crossover utility vehicle with hybrid technology, perfect for urban professionals.",
  },
];

const SERVICES = [
  {
    title: "New Vehicle Sales",
    icon: "🛒",
    desc: "Full range of Toyota vehicles — from sedans and SUVs to pickups, buses and light trucks.",
  },
  {
    title: "Pre-Owned Vehicles (CPO)",
    icon: "🔍",
    desc: "Certified pre-owned Toyota vehicles — inspected, serviced and backed by Briscoe warranty.",
  },
  {
    title: "Workshop & Servicing",
    icon: "🔧",
    desc: "State-of-the-art service workshops staffed by Toyota-certified engineers across our locations.",
  },
  {
    title: "Genuine Spare Parts",
    icon: "⚙️",
    desc: "Genuine Toyota OEM spare parts available across all Briscoe Motors service centres.",
  },
  {
    title: "Vehicle Financing",
    icon: "💳",
    desc: "Flexible vehicle financing options to suit individual buyers and corporate fleet purchasers.",
  },
  {
    title: "Fleet Management",
    icon: "📊",
    desc: "Complete fleet solutions for government, corporate and NGO clients — procurement to maintenance.",
  },
];

const CATEGORIES = [
  "Sedans",
  "SUVs",
  "CUVs",
  "Pickups",
  "Buses",
  "Light Trucks",
];

export default function MotorsPage() {
  return (
    <>
      <div
        className="page-hero"
        style={{
          background:
            "linear-gradient(135deg, #0f1e4a 0%, #1F3172 55%, #2d4b9e 100%)",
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
            › Briscoe Motors
          </p>
          <h1 className="page-hero__title">Briscoe Motors</h1>
          <p className="page-hero__desc">
            Authorised Toyota dealer in Nigeria. Supplying the complete range of
            Toyota vehicles — sedans, SUVs, CUVs, pickups, buses and light
            trucks — backed by world-class after-sales service.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="btn btn--white">
              Request a Quote
            </Link>
            <Link to="/contact" className="btn btn--outline-white">
              Book a Test Drive
            </Link>
          </div>
        </div>
      </div>

      {/* Toyota Banner */}
      <div
        style={{
          background: "#CC0000",
          color: "#fff",
          padding: "1.5rem 0",
          borderBottom: "4px solid #8B0000",
        }}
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
          <div style={{ fontSize: "2.5rem" }}>🏆</div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <strong
              style={{
                fontSize: "1.1rem",
                display: "block",
                marginBottom: "0.2rem",
              }}
            >
              Authorised Toyota Dealer — Nigeria
            </strong>
            <p style={{ opacity: 0.85, fontSize: "0.9rem" }}>
              Briscoe Motors is an official Toyota franchise dealer, offering
              the complete product range with genuine parts, certified service
              and Toyota warranty.
            </p>
          </div>
          <a
            href="https://www.toyota.com.ng"
            target="_blank"
            rel="noreferrer"
            className="btn btn--white btn--sm"
          >
            Toyota Nigeria ↗
          </a>
        </div>
      </div>

      {/* Category Filter */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid var(--border)",
          padding: "1rem 0",
        }}
      >
        <div
          className="container"
          style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
        >
          <button
            style={{
              padding: "0.35rem 0.9rem",
              borderRadius: 100,
              fontSize: "0.78rem",
              fontWeight: 600,
              background: "var(--navy)",
              color: "#fff",
              border: "1px solid var(--navy)",
              cursor: "pointer",
            }}
          >
            All Models
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              style={{
                padding: "0.35rem 0.9rem",
                borderRadius: 100,
                fontSize: "0.78rem",
                fontWeight: 600,
                background: "transparent",
                color: "var(--text-mid)",
                border: "1px solid var(--border)",
                cursor: "pointer",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Vehicle Models */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag">Toyota Vehicle Range</span>
            <h2 className="sec-title">Our Vehicle Models</h2>
            <div className="divider divider--center" />
            <p
              className="sec-desc"
              style={{ textAlign: "center", margin: "0 auto" }}
            >
              Choose from Nigeria's widest Toyota vehicle range — all available
              new or as certified pre-owned, with full warranty and after-sales
              support.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {MODELS.map(({ name, icon, cat, desc }) => (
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
                    "0 16px 40px rgba(31,49,114,0.12)";
                  e.currentTarget.style.borderColor = "var(--navy)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <div
                  style={{
                    height: 120,
                    background:
                      "linear-gradient(135deg, #0f1e4a 0%, #1F3172 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3.5rem",
                  }}
                >
                  {icon}
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "#CC0000",
                      background: "rgba(204,0,0,0.08)",
                      padding: "0.2rem 0.6rem",
                      borderRadius: 100,
                    }}
                  >
                    {cat}
                  </span>
                  <h3
                    style={{
                      fontWeight: 700,
                      color: "var(--navy)",
                      fontSize: "1.05rem",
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
                  <Link
                    to="/contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      marginTop: "1rem",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--navy)",
                    }}
                  >
                    Request Info →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag">After-Sales Excellence</span>
            <h2 className="sec-title">Complete Motor Services</h2>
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
                  background: "var(--bg-light)",
                  borderRadius: 12,
                  padding: "1.75rem",
                  display: "flex",
                  gap: "1.25rem",
                  border: "1px solid var(--border)",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(31,49,114,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--bg-light)";
                  e.currentTarget.style.boxShadow = "none";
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

      {/* Workshop Locations */}
      <section
        className="section--sm"
        style={{ background: "var(--navy)", color: "#fff" }}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="sec-tag sec-tag--white">Our Workshops</span>
            <h2 className="sec-title sec-title--white">
              Service Centre Locations
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                city: "Lagos (Head Office)",
                addr: "18 Fatai Atere Way, Matori, Oshodi, Lagos",
              },
              {
                city: "Victoria Island, Lagos",
                addr: "Plot 1648 Adeola Hopewell St, Victoria Island",
              },
              {
                city: "Port Harcourt",
                addr: "Trans Amadi Industrial Layout, Port Harcourt",
              },
              { city: "Abuja", addr: "Central Business District, Abuja FCT" },
            ].map(({ city, addr }) => (
              <div
                key={city}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 10,
                  padding: "1.25rem",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <h4
                  style={{
                    fontWeight: 700,
                    marginBottom: "0.4rem",
                    fontSize: "0.95rem",
                  }}
                >
                  📍 {city}
                </h4>
                <p
                  style={{
                    fontSize: "0.83rem",
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  {addr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          padding: "72px 0",
          background: "#CC0000",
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
            Ready to Drive a Toyota?
          </h2>
          <p style={{ opacity: 0.9, marginBottom: "2rem" }}>
            Book a test drive or request a quote from Briscoe Motors today.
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
              Book a Test Drive
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
