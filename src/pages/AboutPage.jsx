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
              icon: "🎯",
              title: "Our Mission",
              color: "var(--red)",
              text: "To deliver world-class industrial equipment, technical products and engineering services that enable our clients to grow, compete and succeed across Nigeria and West Africa.",
            },
            {
              icon: "🔭",
              title: "Our Vision",
              color: "var(--blue)",
              text: "To be West Africa's most trusted engineering group — known for reliability, innovation, and the exceptional quality of our products, services and people.",
            },
            {
              icon: "⚖️",
              title: "Our Values",
              color: "var(--gold)",
              text: "Integrity. Excellence. Partnership. Innovation. Safety. Every decision we make is guided by these five core values that have defined R.T. Briscoe Group since 1957.",
            },
          ].map(({ icon, title, color, text }) => (
            <div
              key={title}
              style={{
                padding: "2.5rem",
                borderRadius: 14,
                border: "1px solid var(--border)",
                borderTop: `4px solid ${color}`,
                background: "#fff",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>
                {icon}
              </div>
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
                  color: "var(--text-mid)",
                  lineHeight: 1.8,
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* History Timeline */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 3rem",
            }}
          >
            <span className="sec-tag">Our History</span>
            <h2 className="sec-title">A Legacy Built Over Decades</h2>
            <div className="divider divider--center" />
          </div>
          <div
            style={{ maxWidth: 760, margin: "0 auto", position: "relative" }}
          >
            {/* Centre line */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                bottom: 0,
                width: 2,
                background: "var(--border)",
                transform: "translateX(-50%)",
              }}
            />
            {MILESTONES.map(({ year, text }, i) => (
              <div
                key={year}
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    i % 2 === 0 ? "1fr 40px 1fr" : "1fr 40px 1fr",
                  gap: "1rem",
                  marginBottom: "2rem",
                  alignItems: "center",
                }}
              >
                {i % 2 === 0 ? (
                  <>
                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          background: "#fff",
                          border: "1px solid var(--border)",
                          borderRadius: 10,
                          padding: "1rem 1.25rem",
                          display: "inline-block",
                          textAlign: "left",
                          maxWidth: 280,
                        }}
                      >
                        <p
                          style={{
                            fontSize: "0.88rem",
                            color: "var(--text-mid)",
                            lineHeight: 1.65,
                          }}
                        >
                          {text}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          background: "var(--navy)",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 600,
                          fontSize: "0.72rem",
                          zIndex: 1,
                          flexShrink: 0,
                        }}
                      >
                        {year}
                      </div>
                    </div>
                    <div />
                  </>
                ) : (
                  <>
                    <div />
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          background: "var(--red)",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 600,
                          fontSize: "0.72rem",
                          zIndex: 1,
                          flexShrink: 0,
                        }}
                      >
                        {year}
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          background: "#fff",
                          border: "1px solid var(--border)",
                          borderRadius: 10,
                          padding: "1rem 1.25rem",
                          display: "inline-block",
                          maxWidth: 280,
                        }}
                      >
                        <p
                          style={{
                            fontSize: "0.88rem",
                            color: "var(--text-mid)",
                            lineHeight: 1.65,
                          }}
                        >
                          {text}
                        </p>
                      </div>
                    </div>
                  </>
                )}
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
