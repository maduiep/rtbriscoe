import { Link } from "react-router-dom";

const BUSINESSES = [
  {
    id: "group",
    title: "R.T. Briscoe Group",
    subtitle: "Corporate Holding Group",
    desc: "The parent company overseeing strategy, governance, investments and corporate responsibility across all RT Briscoe business units.",
    to: "/",
    icon: "🏢",
    color: "#CC1A1A",
    bg: "linear-gradient(135deg, #0A1628, #1A3A6B)",
    features: [
      "Corporate Strategy & Governance",
      "Investor Relations",
      "Sustainability & CSR",
      "Group Financial Management",
      "Talent & HR Strategy",
      "Legal & Compliance",
    ],
    sectors: ["All Sectors"],
  },
  {
    id: "material",
    title: "Briscoe Material Handling Equipment",
    subtitle: "Equipment Distribution & Service",
    desc: "Nigeria's leading supplier of material handling equipment — from forklifts and telehandlers to pallet trucks, stackers and complete warehouse systems.",
    to: "/material-handling",
    icon: "🏗️",
    color: "#1E72BE",
    bg: "linear-gradient(135deg, #061828, #1A4480)",
    features: [
      "Forklifts & Counterbalance Trucks",
      "Telescopic Handlers (Manitou)",
      "Pallet Trucks & Stackers",
      "Warehouse Automation",
      "Fleet Management",
      "Preventive Maintenance",
    ],
    sectors: [
      "Construction",
      "Agriculture",
      "Logistics",
      "Manufacturing",
      "Oil & Gas",
    ],
  },
  {
    id: "technical",
    title: "Briscoe Technical Products & Services",
    subtitle: "Industrial Equipment & Engineering",
    desc: "Supplying premium technical products including ELGi air compressors, industrial tools and providing expert engineering support, maintenance contracts and after-sales service.",
    to: "/technical-services",
    icon: "⚙️",
    color: "#C9920A",
    bg: "linear-gradient(135deg, #1a1000, #3d2a00)",
    features: [
      "ELGi Air Compressors (Authorised Distributor)",
      "Industrial Tools & Equipment",
      "Technical Consulting",
      "Installation & Commissioning",
      "Maintenance Contracts",
      "Spare Parts Supply",
    ],
    sectors: [
      "Manufacturing",
      "Oil & Gas",
      "Healthcare",
      "Automotive",
      "Food & Beverage",
    ],
  },
];

export default function BusinessesPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            › Our Businesses
          </p>
          <h1 className="page-hero__title">Our Businesses</h1>
          <p className="page-hero__desc">
            Three independently managed, brand-consistent business units
            delivering industrial equipment, technical services and corporate
            leadership across Nigeria.
          </p>
        </div>
      </div>

      {BUSINESSES.map(
        (
          { id, title, subtitle, desc, to, icon, color, bg, features, sectors },
          i,
        ) => (
          <section
            key={id}
            className="section"
            style={{ background: i % 2 === 0 ? "#fff" : "var(--bg-light)" }}
          >
            <div className="container">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: i % 2 === 0 ? "1fr 1fr" : "1fr 1fr",
                  gap: "4rem",
                  alignItems: "center",
                }}
              >
                {/* Text side */}
                <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      color,
                      background: `${color}15`,
                      padding: "0.28rem 0.75rem",
                      borderRadius: 100,
                      marginBottom: "0.75rem",
                    }}
                  >
                    {subtitle}
                  </span>
                  <h2
                    style={{
                      fontSize: "clamp(1.5rem,3vw,2.25rem)",
                      fontWeight: 600,
                      color: "var(--navy)",
                      marginBottom: "1rem",
                      lineHeight: 1.2,
                    }}
                  >
                    {title}
                  </h2>
                  <div
                    style={{
                      width: 52,
                      height: 4,
                      background: color,
                      borderRadius: 2,
                      marginBottom: "1.5rem",
                    }}
                  />
                  <p
                    style={{
                      fontSize: "1rem",
                      color: "var(--text-mid)",
                      lineHeight: 1.8,
                      marginBottom: "1.75rem",
                    }}
                  >
                    {desc}
                  </p>

                  <div style={{ marginBottom: "1.5rem" }}>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: "var(--text-light)",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Key Capabilities
                    </p>
                    <ul
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.4rem",
                      }}
                    >
                      {features.map((f) => (
                        <li
                          key={f}
                          style={{
                            display: "flex",
                            gap: "0.5rem",
                            fontSize: "0.88rem",
                            color: "var(--text-mid)",
                            alignItems: "flex-start",
                          }}
                        >
                          <span
                            style={{
                              color,
                              fontWeight: 700,
                              flexShrink: 0,
                              marginTop: "0.1rem",
                            }}
                          >
                            ›
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "0.4rem",
                      flexWrap: "wrap",
                      marginBottom: "2rem",
                    }}
                  >
                    {sectors.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          padding: "0.28rem 0.75rem",
                          borderRadius: 100,
                          background: `${color}10`,
                          color,
                          border: `1px solid ${color}30`,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={to}
                    className="btn btn--primary"
                    style={{ background: color, borderColor: color }}
                  >
                    Explore {title} →
                  </Link>
                </div>

                {/* Visual side */}
                <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                  <div
                    style={{
                      background: bg,
                      borderRadius: 16,
                      padding: "3rem",
                      color: "#fff",
                      minHeight: 340,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      boxShadow: `0 20px 60px ${color}30`,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: -30,
                        right: -30,
                        width: 120,
                        height: 120,
                        borderRadius: "50%",
                        background: `${color}20`,
                      }}
                    />
                    <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>
                      {icon}
                    </div>
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: 600,
                        marginBottom: "1rem",
                        lineHeight: 1.25,
                      }}
                    >
                      {title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "rgba(255,255,255,0.65)",
                        lineHeight: 1.7,
                      }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ),
      )}

      {/* CTA */}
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
              fontSize: "clamp(1.5rem,3vw,2.25rem)",
              fontWeight: 600,
              marginBottom: "1rem",
              color: "#fff",
            }}
          >
            Find the Right Business Unit for Your Needs
          </h2>
          <p
            style={{
              opacity: 0.7,
              marginBottom: "2rem",
              fontSize: "1rem",
              color: "#fff",
            }}
          >
            Not sure where to start? Our team will guide you to the right
            solution.
          </p>
          <Link to="/contact" className="btn btn--primary btn--lg">
            Talk to Our Team
          </Link>
        </div>
      </section>
    </>
  );
}
