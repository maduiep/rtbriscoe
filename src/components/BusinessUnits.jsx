import { Link } from "react-router-dom";

const UNITS = [
  {
    id: "group",
    tag: "Corporate",
    title: "R.T. Briscoe Group",
    desc: "The holding group overseeing all business units — focused on governance, strategy, investment and corporate responsibility across Nigeria and West Africa.",
    to: "/",
    color: "#CC1A1A",
    icon: "🏢",
    items: [
      "Corporate Governance",
      "Strategic Investments",
      "Sustainability",
      "Investor Relations",
    ],
    bg: "linear-gradient(135deg, #0A1628, #1A3A6B)",
  },
  {
    id: "material",
    tag: "Equipment & Solutions",
    title: "Briscoe Material Handling",
    desc: "Supplying and servicing world-class material handling equipment — forklifts, telehandlers, pallet trucks and warehouse solutions from globally trusted brands.",
    to: "/material-handling",
    color: "#1E72BE",
    icon: "🏗️",
    items: [
      "Forklifts & Telehandlers",
      "Pallet Trucks & Stackers",
      "Warehouse Systems",
      "After-Sales Service",
    ],
    bg: "linear-gradient(135deg, #0d2040, #1A4480)",
  },
  {
    id: "technical",
    tag: "Products & Engineering",
    title: "Briscoe Technical Products",
    desc: "Distributing premium technical products including ELGi air compressors, industrial tools and providing expert engineering services and technical support.",
    to: "/technical-services",
    color: "#C9920A",
    icon: "⚙️",
    items: [
      "Air Compressors (ELGi)",
      "Industrial Equipment",
      "Technical Support",
      "Maintenance Contracts",
    ],
    bg: "linear-gradient(135deg, #151008, #3d2800)",
  },
];

export default function BusinessUnits() {
  return (
    <section className="section" style={{ background: "#f7f8fa" }}>
      <div className="container">
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 680,
            margin: "0 auto 3.5rem",
          }}
        >
          <span className="sec-tag">Our Businesses</span>
          <h2 className="sec-title">Three Businesses. One Group Vision.</h2>
          <div className="divider divider--center" />
          <p
            className="sec-desc"
            style={{ margin: "0 auto", textAlign: "center", maxWidth: 560 }}
          >
            R.T. Briscoe Group operates three independently managed but
            strategically aligned businesses serving industrial, commercial and
            corporate markets across Nigeria.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
          }}
        >
          {UNITS.map((unit) => (
            <div
              key={unit.id}
              style={{
                background: unit.bg,
                borderRadius: 16,
                overflow: "hidden",
                color: "#fff",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.35s ease, box-shadow 0.35s ease",
                boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 24px 64px rgba(0,0,0,0.28)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.15)";
              }}
            >
              {/* Top accent line */}
              <div style={{ height: 4, background: unit.color }} />

              <div
                style={{
                  padding: "2rem",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    fontSize: "2rem",
                    marginBottom: "1rem",
                    display: "block",
                  }}
                >
                  {unit.icon}
                </span>

                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: unit.color,
                    marginBottom: "0.5rem",
                  }}
                >
                  {unit.tag}
                </span>

                <h3
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 800,
                    color: "#fff",
                    marginBottom: "0.85rem",
                    lineHeight: 1.25,
                  }}
                >
                  {unit.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,0.68)",
                    lineHeight: 1.75,
                    marginBottom: "1.5rem",
                  }}
                >
                  {unit.desc}
                </p>

                <ul
                  style={{
                    marginBottom: "2rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                  }}
                >
                  {unit.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontSize: "0.82rem",
                        color: "rgba(255,255,255,0.7)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <span style={{ color: unit.color, fontWeight: 700 }}>
                        ›
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: "auto" }}>
                  <Link
                    to={unit.to}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.7rem 1.5rem",
                      background: unit.color,
                      color: "#fff",
                      borderRadius: 6,
                      fontWeight: 700,
                      fontSize: "0.82rem",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.opacity = "0.85")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link to="/businesses" className="btn btn--outline btn--lg">
            View All Businesses
          </Link>
        </div>
      </div>
    </section>
  );
}
