import { Link } from "react-router-dom";

const NEWS = [
  {
    tag: "Press Release",
    date: "June 28, 2026",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
    title:
      "RT Briscoe Group Expands Material Handling Fleet with New Manitou Range",
    desc: "The group announces the introduction of the latest Manitou telehandler series to the Nigerian market, enhancing construction and agricultural productivity.",
  },
  {
    tag: "Corporate News",
    date: "June 15, 2026",
    img: "https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=600&q=80",
    title:
      "Briscoe Technical Partners with ELGi for Extended Service Network in West Africa",
    desc: "A new partnership agreement with ELGi Equipments Limited strengthens our air compressor service and support capabilities across the West African sub-region.",
  },
  {
    tag: "Sustainability",
    date: "May 30, 2026",
    img: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=600&q=80",
    title:
      "RT Briscoe Launches Green Operations Initiative Across All Business Units",
    desc: "The group unveils its 2026â€“2030 sustainability roadmap, committing to reduced carbon emissions, local community investment and responsible supply chains.",
  },
  {
    tag: "Events",
    date: "May 10, 2026",
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80",
    title:
      "Briscoe Material Handling Showcases at Lagos International Trade Fair 2026",
    desc: "Our material handling team demonstrated the latest warehouse automation and forklift solutions to hundreds of industry professionals at the annual Lagos trade event.",
  },
];

export default function NewsSection() {
  return (
    <section className="section" style={{ background: "#fff" }}>
      <div className="container">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <span className="sec-tag">Latest News</span>
            <h2 className="sec-title">News & Press Releases</h2>
            <div className="divider" />
          </div>
          <Link to="/news" className="btn btn--outline">
            View All News
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%,260px),1fr))",
            gap: "1.5rem",
          }}
        >
          {NEWS.slice(0, 2).map(({ tag, date, img, title, desc }) => (
            <article
              key={title}
              style={{
                background: "#fff",
                borderRadius: 8,
                overflow: "hidden",
                border: "1px solid var(--grey-200)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                display: "flex",
                flexDirection: "column",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 36px rgba(15,30,74,0.1)";
                e.currentTarget.style.borderColor = "var(--grey-300)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "var(--grey-200)";
              }}
            >
              {/* Photo */}
              <div
                style={{
                  position: "relative",
                  height: 180,
                  overflow: "hidden",
                }}
              >
                <img
                  src={img}
                  alt={title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = "scale(1.04)")
                  }
                  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                />
                <div style={{ position: "absolute", top: 12, left: 12 }}>
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--gold)",
                      background: "rgba(10,18,40,0.75)",
                      backdropFilter: "blur(4px)",
                      padding: "0.25rem 0.6rem",
                      borderRadius: 100,
                    }}
                  >
                    {tag}
                  </span>
                </div>
              </div>

              <div
                style={{
                  padding: "1.25rem",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <p
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--grey-400)",
                    marginBottom: "0.5rem",
                    fontWeight: 500,
                  }}
                >
                  {date}
                </p>
                <h3
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                    marginBottom: "0.6rem",
                    lineHeight: 1.4,
                    flex: 1,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-light)",
                    lineHeight: 1.65,
                    marginBottom: "1rem",
                  }}
                >
                  {desc}
                </p>
                <Link
                  to="/news"
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    textDecoration: "none",
                  }}
                >
                  Read More
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
