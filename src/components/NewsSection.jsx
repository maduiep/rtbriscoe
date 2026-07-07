import { Link } from "react-router-dom";

const NEWS = [
  {
    tag: "Press Release",
    date: "June 28, 2026",
    title:
      "RT Briscoe Group Expands Material Handling Fleet with New Manitou Range",
    desc: "The group announces the introduction of the latest Manitou telehandler series to the Nigerian market, enhancing construction and agricultural productivity.",
    color: "#1E72BE",
  },
  {
    tag: "Corporate News",
    date: "June 15, 2026",
    title:
      "Briscoe Technical Partners with ELGi for Extended Service Network in West Africa",
    desc: "A new partnership agreement with ELGi Equipments Limited strengthens our air compressor service and support capabilities across the West African sub-region.",
    color: "#CC1A1A",
  },
  {
    tag: "Sustainability",
    date: "May 30, 2026",
    title:
      "RT Briscoe Launches Green Operations Initiative Across All Business Units",
    desc: "The group unveils its 2026–2030 sustainability roadmap, committing to reduced carbon emissions, local community investment and responsible supply chains.",
    color: "#2E7D32",
  },
  {
    tag: "Events",
    date: "May 10, 2026",
    title:
      "Briscoe Material Handling Showcases at Lagos International Trade Fair 2026",
    desc: "Our material handling team demonstrated the latest warehouse automation and forklift solutions to hundreds of industry professionals at the annual Lagos trade event.",
    color: "#C9920A",
  },
];

function gradientFor(color) {
  return `linear-gradient(135deg, ${color}22 0%, ${color}44 100%)`;
}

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
            View All News →
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {NEWS.map(({ tag, date, title, desc, color }) => (
            <article
              key={title}
              style={{
                background: "#fff",
                border: "1px solid var(--border)",
                borderRadius: 12,
                overflow: "hidden",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                display: "flex",
                flexDirection: "column",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 16px 48px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Colour header strip */}
              <div
                style={{
                  height: 120,
                  background: gradientFor(color),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: `${color}33`,
                    border: `2px solid ${color}55`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                  }}
                >
                  {tag === "Press Release"
                    ? "📰"
                    : tag === "Corporate News"
                      ? "🏢"
                      : tag === "Sustainability"
                        ? "🌱"
                        : "🎪"}
                </div>
              </div>

              <div
                style={{
                  padding: "1.5rem",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color,
                      background: `${color}15`,
                      padding: "0.2rem 0.6rem",
                      borderRadius: 100,
                    }}
                  >
                    {tag}
                  </span>
                  <span
                    style={{ fontSize: "0.75rem", color: "var(--text-light)" }}
                  >
                    {date}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: "0.6rem",
                    lineHeight: 1.35,
                    flex: 1,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-light)",
                    lineHeight: 1.7,
                    marginBottom: "1.25rem",
                  }}
                >
                  {desc}
                </p>
                <Link
                  to="/news"
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
