import { Link } from "react-router-dom";
import IMG from "../constants/images";

const LEADERS = [
  {
    name: "Bukola Onajide",
    role: "Chief Executive Officer",
    initial: "BO",
    bio: "Drives group strategy across the Motors, Material Handling, Technical Services and Properties divisions.",
  },
  {
    name: "Jubril Shittu",
    role: "Chief Financial Officer",
    initial: "JS",
    bio: "Oversees group finance, investor relations and the pioneering RT Briscoe Savings & Investment Fund.",
  },
];

const MILESTONES = [
  {
    year: "1957",
    text: "Incorporated in Lagos on 9th March 1957 as a private limited liability company.",
  },
  {
    year: "1961",
    text: "Became a wholly owned subsidiary of the East Asiatic Company (EAC) of Copenhagen, Denmark.",
  },
  {
    year: "1974",
    text: "Listed on the Nigerian Stock Exchange — today trading as NGX: RTBRISCOE.",
  },
  {
    year: "2002",
    text: "EAC divested its shareholding to Nigerian investors, making Briscoe a proudly Nigerian-owned company.",
  },
  {
    year: "2024",
    text: "Launched Nigeria's first RT Briscoe Savings & Investment Fund and began a CNG/LPG vehicle conversion programme.",
  },
  {
    year: "2025",
    text: "Celebrated 68 years of legacy, excellence, innovation and resilience in Nigerian industry.",
  },
  {
    year: "2026",
    text: "Modernised digital platform launched — online booking, payments and customer portal.",
  },
];

const STATS = [
  { value: "69+", label: "Years in Business" },
  { value: "4", label: "Business Divisions" },
  { value: "1974", label: "Listed on the NGX" },
  { value: "190+", label: "Employees Nationwide" },
];

const PARTNERS = ["Toyota Motors", "Manitou Group", "ELGi Equipments"];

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
          <h1 className="page-hero__title">About R.T. Briscoe (Nigeria) Plc</h1>
          <p className="page-hero__desc">
            Incorporated in Lagos in 1957 and listed on the Nigerian Exchange
            since 1974 — nearly seven decades of automotive, industrial and
            property excellence across Nigeria.
          </p>
        </div>
      </div>

      {/* Our Story — human-centred split section */}
      <section className="section" style={{ background: "#fff" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            gap: "3rem",
            alignItems: "center",
          }}
        >
          <div>
            <span className="sec-tag">Our Story</span>
            <h2 className="sec-title">
              From Lagos, 1957 — Built by People, Powered by Partnership
            </h2>
            <div className="divider" />
            <p
              style={{
                fontSize: "0.95rem",
                color: "var(--grey-600)",
                lineHeight: 1.9,
                marginBottom: "1.25rem",
              }}
            >
              R.T. Briscoe (Nigeria) Plc was incorporated on 9th March 1957 as a
              private limited liability company, becoming a wholly owned
              subsidiary of the East Asiatic Company (EAC) of Copenhagen,
              Denmark in 1961. We listed on the Nigerian Stock Exchange in 1974,
              and in 2002 EAC divested its shareholding to Nigerian investors —
              making Briscoe a proudly Nigerian-owned enterprise.
            </p>
            <p
              style={{
                fontSize: "0.95rem",
                color: "var(--grey-600)",
                lineHeight: 1.9,
                marginBottom: "1.5rem",
              }}
            >
              Today we are an authorised distributor of world-leading brands —
              Toyota Motors, Manitou forklifts and ELGi industrial compressors —
              operating across four divisions: Motor Vehicles, Material
              Handling, Technical Services and Property Development, all
              supported by nationwide after-sales, logistics and facility
              management from our headquarters at 18 Fatai Atere Way, Lagos.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {PARTNERS.map((p) => (
                <span
                  key={p}
                  style={{
                    padding: "0.45rem 1rem",
                    borderRadius: 999,
                    border: "1px solid var(--border)",
                    background: "var(--bg-light)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <img
              src={IMG.aboutTeam}
              alt="The RT Briscoe team"
              style={{
                width: "100%",
                borderRadius: 16,
                objectFit: "cover",
                aspectRatio: "4/3",
                boxShadow: "0 20px 50px rgba(15,30,74,0.18)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-1.25rem",
                left: "1.5rem",
                background: "var(--navy)",
                color: "#fff",
                borderRadius: 12,
                padding: "1rem 1.5rem",
                boxShadow: "0 10px 30px rgba(15,30,74,0.3)",
              }}
            >
              <strong style={{ fontSize: "1.4rem", color: "var(--gold)" }}>
                Since 1957
              </strong>
              <div style={{ fontSize: "0.8rem", opacity: 0.85 }}>
                NGX: RTBRISCOE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section
        style={{ background: "var(--navy)", padding: "3rem 0", color: "#fff" }}
      >
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
            gap: "2rem",
            textAlign: "center",
          }}
        >
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <div
                style={{
                  fontSize: "2.25rem",
                  fontWeight: 800,
                  color: "var(--gold)",
                }}
              >
                {value}
              </div>
              <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ background: "#fff" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2.5rem",
          }}
        >
          {[
            {
              icon: IMG.officeTeam,
              title: "Our Mission",
              color: "var(--navy)",
              text: "To sell and service world-class motor vehicles, industrial equipment and technical products — from Toyota vehicles to Manitou forklifts and ELGi compressors — enabling businesses across Nigeria to grow, compete and succeed.",
            },
            {
              icon: IMG.teamMeeting,
              title: "Our Vision",
              color: "var(--gold)",
              text: "To remain Nigeria's most trusted diversified engineering group — known for reliability, innovation and the exceptional quality of our products, after-sales service and people.",
            },
            {
              icon: IMG.teamHandshake,
              title: "Our Values",
              color: "var(--navy)",
              text: "Integrity. Excellence. Partnership. Innovation. Safety. Every decision we make is guided by these five core values that have defined R.T. Briscoe since 1957.",
            },
          ].map(({ icon, title, color, text }, i) => (
            <div
              key={title}
              style={{
                borderRadius: 16,
                border: "1px solid var(--border)",
                borderLeft: `4px solid ${color}`,
                background: "#fff",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(15,30,74,0.06)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                alignItems: "stretch",
              }}
            >
              {/* Text — alternates sides */}
              <div
                style={{
                  padding: "3rem clamp(2rem, 4vw, 3.5rem)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "1rem",
                  order: i % 2 === 0 ? 1 : 2,
                }}
              >
                <h3
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--navy)",
                    margin: 0,
                  }}
                >
                  {title}
                </h3>
                <div
                  style={{
                    width: 42,
                    height: 3,
                    background: color,
                    borderRadius: 2,
                  }}
                />
                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--grey-600)",
                    lineHeight: 1.9,
                    margin: 0,
                    maxWidth: 560,
                  }}
                >
                  {text}
                </p>
              </div>

              {/* Image — alternates sides */}
              <div
                style={{
                  height: "clamp(240px, 26vw, 320px)",
                  overflow: "hidden",
                  order: i % 2 === 0 ? 2 : 1,
                }}
              >
                <img
                  src={icon}
                  alt={title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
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
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "2rem",
              maxWidth: 760,
              margin: "0 auto",
            }}
          >
            {LEADERS.map(({ name, role, initial, bio }) => (
              <div
                key={name}
                style={{
                  textAlign: "center",
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  padding: "2.25rem 1.75rem",
                  boxShadow: "0 4px 20px rgba(15,30,74,0.05)",
                }}
              >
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
                    border: "3px solid var(--gold)",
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
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--gold)",
                    fontWeight: 600,
                    marginBottom: "0.75rem",
                  }}
                >
                  {role}
                </p>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--grey-600)",
                    lineHeight: 1.7,
                  }}
                >
                  {bio}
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
              color: "#fff",
            }}
          >
            Partner with RT Briscoe Today
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,0.85)",
              marginBottom: "2rem",
            }}
          >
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
            <Link to="/contact" className="btn btn--gold btn--lg">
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
