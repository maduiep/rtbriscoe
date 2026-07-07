import { Link } from "react-router-dom";

/* All four cards use the same navy dark — gold accent system */
const UNITS = [
  {
    id: "motors",
    tag: "Toyota Franchise Dealer",
    title: "Briscoe Motors",
    desc: "Authorised Toyota dealer in Nigeria — sedans, SUVs, CUVs, pickups, buses and light trucks, backed by Toyota-certified workshop and after-sales service.",
    to: "/motors",
    icon: "🚗",
    items: [
      "Toyota Hilux, Land Cruiser, Prado",
      "Corolla, Camry, RAV4",
      "Hiace Buses & Dyna Trucks",
      "Workshop & Certified Service",
    ],
  },
  {
    id: "material",
    tag: "Equipment & Solutions",
    title: "Briscoe MHE",
    desc: "Toyota Forklift & MHE solutions — stackers, electric forklifts, order pickers, pallet trucks and racking systems for productive, safe warehousing.",
    to: "/material-handling",
    icon: "🏗️",
    items: [
      "Toyota Forklifts & Stackers",
      "Electric & LPG Forklifts",
      "Pallet Trucks & Order Pickers",
      "Racking & Warehouse Systems",
    ],
  },
  {
    id: "elgi",
    tag: "Air Compressors & Technical",
    title: "Briscoe Elgi",
    desc: "Authorised ELGi distributor — a leading air compressor manufacturer with 2 million+ users in 70+ countries, with full installation and maintenance support.",
    to: "/technical-services",
    icon: "⚙️",
    items: [
      "ELGi Oil-Lubricated Compressors",
      "ELGi Oil-Free Compressors",
      "Portable Compressors",
      "Installation & Maintenance",
    ],
  },
  {
    id: "properties",
    tag: "Property Development & FM",
    title: "Briscoe Properties",
    desc: "Top-notch property development and facility management — developers of upscale residential and mixed-use properties across Nigeria.",
    to: "/properties",
    icon: "🏢",
    items: [
      "Residential Development",
      "Mixed-Use Properties",
      "Facility Management",
      "Property & Estate Agency",
    ],
  },
];

/* Consistent card — same navy background, gold accent for all */
function UnitCard({ unit }) {
  return (
    <div
      style={{
        background:
          "linear-gradient(150deg, var(--navy-dark) 0%, var(--navy) 100%)",
        borderRadius: 16,
        overflow: "hidden",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(255,255,255,0.06)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 20px 48px rgba(15,30,74,0.35)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Gold top stripe */}
      <div style={{ height: 3, background: "var(--gold)" }} />

      <div
        style={{
          padding: "1.75rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>
          {unit.icon}
        </div>

        <span
          style={{
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: "0.4rem",
            display: "block",
          }}
        >
          {unit.tag}
        </span>

        <h3
          style={{
            fontSize: "1.125rem",
            fontWeight: 600,
            marginBottom: "0.75rem",
            lineHeight: 1.3,
          }}
        >
          {unit.title}
        </h3>

        <p
          style={{
            fontSize: "0.88rem",
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.75,
            marginBottom: "1.5rem",
          }}
        >
          {unit.desc}
        </p>

        <ul
          style={{
            marginBottom: "1.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.35rem",
          }}
        >
          {unit.items.map((item) => (
            <li
              key={item}
              style={{
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.6)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span style={{ color: "var(--gold)", fontSize: "0.7rem" }}>
                ▶
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div style={{ marginTop: "auto" }}>
          <Link to={unit.to} className="btn btn--gold btn--sm">
            Explore →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function BusinessUnits() {
  return (
    <section className="section" style={{ background: "var(--grey-50)" }}>
      <div className="container">
        <div
          style={{
            textAlign: "center",
            maxWidth: 640,
            margin: "0 auto 3.5rem",
          }}
        >
          <span className="sec-tag">Our Businesses</span>
          <h2 className="sec-title">Four Businesses. One Trusted Group.</h2>
          <div className="divider divider--center" />
          <p
            className="sec-desc"
            style={{ margin: "0 auto", textAlign: "center", maxWidth: 560 }}
          >
            R.T. Briscoe Group operates four independently managed business
            units serving automotive, industrial, technical and property markets
            across Nigeria.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {UNITS.map((unit) => (
            <UnitCard key={unit.id} unit={unit} />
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
