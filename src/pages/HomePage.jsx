import HeroSection from "../components/HeroSection";
import BusinessUnits from "../components/BusinessUnits";
import StatsSection from "../components/StatsSection";
import NewsSection from "../components/NewsSection";
import { Link } from "react-router-dom";

const PILLARS = [
  {
    icon: "🏭",
    title: "Industrial Growth",
    desc: "Driving manufacturing and industrial output across West Africa with best-in-class equipment.",
  },
  {
    icon: "🔧",
    title: "Technical Excellence",
    desc: "Expert service teams ensuring maximum uptime and performance for your equipment.",
  },
  {
    icon: "♻️",
    title: "Sustainability",
    desc: "Committed to responsible business, environmental stewardship and community investment.",
  },
  {
    icon: "📈",
    title: "Business Growth",
    desc: "Helping our partners grow through reliable supply chains and innovative solutions.",
  },
  {
    icon: "👷",
    title: "Skilled Workforce",
    desc: "Training and employing Nigeria's brightest talent in engineering and commerce.",
  },
  {
    icon: "🤝",
    title: "Partnership First",
    desc: "Long-term relationships built on trust, transparency and mutual success.",
  },
];

const BRANDS = [
  { name: "Manitou", desc: "Telehandlers & Forklifts", color: "#E2231A" },
  { name: "ELGi", desc: "Air Compressors", color: "#003087" },
  { name: "Logitrans", desc: "Ergonomic Handling", color: "#0066A1" },
  { name: "Toyota", desc: "Forklifts & Warehousing", color: "#CC0000" },
  { name: "Hyundai", desc: "Heavy Equipment", color: "#002C5F" },
  { name: "KION", desc: "Warehouse Solutions", color: "#E4002B" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Business Units */}
      <BusinessUnits />

      {/* Pillars of Excellence */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 640,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag">What We Stand For</span>
            <h2 className="sec-title">Our Six Pillars of Excellence</h2>
            <div className="divider divider--center" />
            <p
              className="sec-desc"
              style={{ margin: "0 auto", textAlign: "center" }}
            >
              Everything we do is guided by six core commitments that shape how
              we serve our clients, partners and communities.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))",
              gap: "1.5rem",
            }}
          >
            {PILLARS.map(({ icon, title, desc }) => (
              <div
                key={title}
                style={{
                  padding: "2rem",
                  background: "var(--bg-light)",
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.boxShadow =
                    "0 12px 40px rgba(0,0,0,0.1)";
                  e.currentTarget.style.borderColor = "var(--red)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--bg-light)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>
                  {icon}
                </div>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {title}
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

      {/* Stats */}
      <StatsSection />

      {/* About strip */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <div>
            <span className="sec-tag">Our Story</span>
            <h2 className="sec-title">
              Engineering Nigeria's Progress Since 1957
            </h2>
            <div className="divider" />
            <p className="sec-desc" style={{ marginBottom: "1.5rem" }}>
              R.T. Briscoe Group was established over six decades ago with a
              clear mission: to bring world-class engineering equipment and
              services to Nigeria and the broader West African market.
            </p>
            <p className="sec-desc" style={{ marginBottom: "2rem" }}>
              Today, we operate three business units serving hundreds of clients
              in sectors including construction, agriculture, manufacturing, oil
              & gas, and logistics. We represent globally trusted brands
              including Manitou, ELGi, Logitrans, and more.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link to="/about" className="btn btn--primary">
                Our History →
              </Link>
              <Link to="/contact" className="btn btn--outline">
                Get In Touch
              </Link>
            </div>
          </div>
          <div
            style={{
              background:
                "linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%)",
              borderRadius: 16,
              padding: "2.5rem",
              color: "#fff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -20,
                right: -20,
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.04)",
              }}
            />
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🌍</div>
            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: 600,
                marginBottom: "1rem",
                lineHeight: 1.3,
              }}
            >
              West Africa's Trusted Industrial Partner
            </h3>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              {[
                "Authorised distributor of Manitou, ELGi, Logitrans",
                "ISO-certified service centers nationwide",
                "Dedicated field service teams in all 36 states",
                "Factory-trained engineers and technicians",
                "Genuine spare parts guaranteed",
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    gap: "0.6rem",
                    fontSize: "0.88rem",
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  <span
                    style={{
                      color: "var(--gold)",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Partner Brands */}
      <section
        className="section--sm"
        style={{ background: "#fff", borderBottom: "1px solid var(--border)" }}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <span className="sec-tag">Trusted Brands</span>
            <h2 className="sec-title">Our Principal Partners</h2>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              justifyContent: "center",
            }}
          >
            {BRANDS.map(({ name, desc, color }) => (
              <div
                key={name}
                style={{
                  padding: "1.25rem 2rem",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  background: "#fff",
                  textAlign: "center",
                  minWidth: 160,
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = color;
                  e.currentTarget.style.boxShadow = `0 6px 24px ${color}25`;
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: color,
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    margin: "0 auto 0.6rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {name.slice(0, 2).toUpperCase()}
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    color: "var(--navy)",
                    fontSize: "0.9rem",
                  }}
                >
                  {name}
                </div>
                <div
                  style={{ fontSize: "0.75rem", color: "var(--text-light)" }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <NewsSection />

      {/* CTA Banner */}
      <section
        style={{
          padding: "80px 0",
          background: "linear-gradient(135deg, var(--navy) 0%, #1a3a6b 100%)",
          color: "#fff",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="container" style={{ position: "relative" }}>
          <span
            style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: "1rem",
              display: "block",
            }}
          >
            Ready to Work With Us?
          </span>
          <h2
            style={{
              fontSize: "clamp(1.75rem,4vw,2.75rem)",
              fontWeight: 600,
              marginBottom: "1.25rem",
              lineHeight: 1.2,
            }}
          >
            Get World-Class Equipment & Service Today
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.72)",
              maxWidth: 580,
              margin: "0 auto 2.5rem",
              lineHeight: 1.75,
            }}
          >
            Talk to our experts about your material handling, technical products
            or engineering service needs. We offer free consultations and
            competitive quotes.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="btn btn--primary btn--lg">
              Request a Quote
            </Link>
            <Link to="/contact" className="btn btn--outline-white btn--lg">
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
