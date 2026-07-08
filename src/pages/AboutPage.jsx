import { Link } from "react-router-dom";

const LEADERS = [
  {
    name: "Engr. Adebayo Oluwole",
    role: "Group Managing Director",
    initial: "AO",
  },
  {
    name: "Mrs. Ngozi Adeyemi",
    role: "Executive Director, Finance",
    initial: "NA",
  },
  {
    name: "Engr. Emeka Okonkwo",
    role: "Director, Material Handling",
    initial: "EO",
  },
  {
    name: "Dr. Femi Adekunle",
    role: "Director, Technical Services",
    initial: "FA",
  },
];

const MILESTONES = [
  { year: "1957", text: "R.T. Briscoe incorporated in Lagos, Nigeria." },
  {
    year: "1965",
    text: "Awarded first major material handling distribution contract.",
  },
  { year: "1978", text: "Expanded operations to Port Harcourt and Kano." },
  {
    year: "1992",
    text: "Became authorised distributor for Manitou Group in Nigeria.",
  },
  {
    year: "2005",
    text: "Established Briscoe Technical Products as a standalone business unit.",
  },
  {
    year: "2012",
    text: "Partnered with ELGi Equipments for air compressor distribution.",
  },
  {
    year: "2018",
    text: "Opened new service centres across six additional states.",
  },
  {
    year: "2024",
    text: "Launched digital service booking and customer portal.",
  },
  {
    year: "2026",
    text: "Modernised website and launched eCommerce transaction platform.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            › About Us
          </p>
          <h1 className="page-hero__title">About R.T. Briscoe Group</h1>
          <p className="page-hero__desc">
            Over six decades of engineering excellence, trusted partnerships and
            industrial progress across Nigeria and West Africa.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="section" style={{ background: "#fff" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "2rem",
          }}
        >
          {[
            {
              icon: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=120&q=80",
              title: "Our Mission",
              color: "var(--navy)",
              text: "To deliver world-class industrial equipment, technical products and engineering services that enable our clients to grow, compete and succeed across Nigeria and West Africa.",
            },
            {
              icon: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=120&q=80",
              title: "Our Vision",
              color: "var(--gold)",
              text: "To be West Africa's most trusted engineering group — known for reliability, innovation, and the exceptional quality of our products, services and people.",
            },
            {
              icon: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=120&q=80",
              title: "Our Values",
              color: "var(--navy)",
              text: "Integrity. Excellence. Partnership. Innovation. Safety. Every decision we make is guided by these five core values that have defined R.T. Briscoe Group since 1957.",
            },
          ].map(({ icon, title, color, text }) => (
            <div
              key={title}
              style={{
                borderRadius: 14,
                border: "1px solid var(--border)",
                borderTop: `4px solid ${color}`,
                background: "#fff",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(15,30,74,0.06)",
              }}
            >
              {/* Contextual image header replacing the emoji */}
              <div style={{ height: 160, overflow: "hidden" }}>
                <img
                  src={icon}
                  alt={title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "2rem" }}>
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                    marginBottom: "0.85rem",
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--grey-600)",
                    lineHeight: 1.8,
                  }}
                >
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* History Timeline - Grid Layout */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3.5rem",
            }}
          >
            <span className="sec-tag" style={{ justifyContent: "center" }}>
              Our History
            </span>
            <h2 className="sec-title" style={{ textAlign: "center" }}>
              A Legacy Built Over Decades
            </h2>
            <div className="divider divider--center" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "2rem",
            }}
          >
            {MILESTONES.map(({ year, text }, i) => (
              <div
                key={year}
                style={{
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: "2rem",
                  position: "relative",
                  boxShadow: "0 4px 20px rgba(15,30,74,0.04)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 32px rgba(15,30,74,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(15,30,74,0.04)";
                }}
              >
                {/* Year Accent Mark */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: "var(--navy)",
                  }}
                />

                <h3
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    color: "var(--gold)",
                    opacity: 0.8,
                    marginBottom: "1rem",
                    lineHeight: 1,
                  }}
                >
                  {year}
                </h3>

                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--grey-600)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="sec-tag">Our People</span>
            <h2 className="sec-title">Group Leadership Team</h2>
            <div className="divider divider--center" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "2rem",
              maxWidth: 900,
              margin: "0 auto",
            }}
          >
            {LEADERS.map(({ name, role, initial }) => (
              <div key={name} style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%)",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: "1.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem",
                  }}
                >
                  {initial}
                </div>
                <h4
                  style={{
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {name}
                </h4>
                <p style={{ fontSize: "0.85rem", color: "var(--text-light)" }}>
                  {role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "72px 0",
          background: "var(--navy)",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: "clamp(1.5rem,3vw,2.25rem)",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            Partner with RT Briscoe Today
          </h2>
          <p style={{ fontSize: "1rem", opacity: 0.72, marginBottom: "2rem" }}>
            Contact our team for product enquiries, service bookings or business
            partnership discussions.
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
              Get In Touch
            </Link>
            <Link to="/businesses" className="btn btn--outline-white btn--lg">
              View Our Businesses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
