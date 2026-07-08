import { Link } from "react-router-dom";

const NEWS_ITEMS = [
  {
    tag: "Press Release",
    date: "Jun 28, 2026",
    color: "#1E72BE",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=80",
    title:
      "RT Briscoe Group Expands Material Handling Fleet with New Manitou Range",
    desc: "The group announces the introduction of the latest Manitou telehandler series to the Nigerian market, enhancing construction and agricultural productivity across the nation.",
  },
  {
    tag: "Corporate",
    date: "Jun 15, 2026",
    color: "#CC1A1A",
    img: "https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=700&q=80",
    title:
      "Briscoe Technical Partners with ELGi for Extended Service Network in West Africa",
    desc: "A new partnership agreement with ELGi Equipments Limited strengthens air compressor service and support capabilities across the West African sub-region.",
  },
  {
    tag: "Sustainability",
    date: "May 30, 2026",
    color: "#2E7D32",
    img: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=700&q=80",
    title:
      "RT Briscoe Launches Green Operations Initiative Across All Business Units",
    desc: "The group unveils its 2026–2030 sustainability roadmap, committing to reduced carbon emissions, community investment and responsible supply chains.",
  },
  {
    tag: "Events",
    date: "May 10, 2026",
    color: "#C9920A",
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=700&q=80",
    title:
      "Briscoe Material Handling Showcases at Lagos International Trade Fair 2026",
    desc: "Our material handling team demonstrated the latest warehouse automation and forklift solutions to hundreds of industry professionals at the annual Lagos trade event.",
  },
  {
    tag: "Awards",
    date: "Apr 22, 2026",
    color: "#9C27B0",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=700&q=80",
    title:
      "R.T. Briscoe Group Recognised as Best Industrial Distributor in Nigeria 2026",
    desc: "The group received the prestigious Industrial Distributor of the Year Award at the Nigerian Industrial Excellence Awards ceremony in Abuja.",
  },
  {
    tag: "Press Release",
    date: "Apr 5, 2026",
    color: "#1E72BE",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80",
    title:
      "New Service Centre Opened in Port Harcourt to Serve South-South Region",
    desc: "The opening of our Port Harcourt service centre strengthens our presence in the South-South region, providing faster response times for clients in the Niger Delta.",
  },
  {
    tag: "Corporate",
    date: "Mar 18, 2026",
    color: "#CC1A1A",
    img: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=700&q=80",
    title:
      "RT Briscoe Group Celebrates 69th Anniversary with Community Investment Drive",
    desc: "In celebration of 69 years in business, the group launched a ₦50 million community investment initiative supporting education, healthcare and vocational training.",
  },
  {
    tag: "Technology",
    date: "Feb 28, 2026",
    color: "#0097A7",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=700&q=80",
    title:
      "Briscoe Material Handling Launches Digital Booking Portal for After-Sales Service",
    desc: "Customers can now book service appointments, track equipment servicing progress and download service reports through our new customer portal.",
  },
];

const MEDIA = [
  {
    type: "Annual Report",
    title: "RT Briscoe Group Annual Report 2025",
    date: "March 2026",
    icon: "📊",
  },
  {
    type: "Brochure",
    title: "Material Handling Equipment Catalogue 2026",
    date: "January 2026",
    icon: "📂",
  },
  {
    type: "Press Kit",
    title: "Corporate Press Kit & Brand Guidelines",
    date: "December 2025",
    icon: "📰",
  },
];

export default function NewsPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            › News & Media
          </p>
          <h1 className="page-hero__title">News & Media Centre</h1>
          <p className="page-hero__desc">
            The latest press releases, corporate news, events and sustainability
            updates from R.T. Briscoe Group and its business units.
          </p>
        </div>
      </div>

      {/* Filter Tags */}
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
          {[
            "All",
            "Press Release",
            "Corporate",
            "Sustainability",
            "Events",
            "Awards",
            "Technology",
          ].map((f) => (
            <button
              key={f}
              style={{
                padding: "0.35rem 0.9rem",
                borderRadius: 100,
                fontSize: "0.78rem",
                fontWeight: 600,
                background: f === "All" ? "var(--navy)" : "transparent",
                color: f === "All" ? "#fff" : "var(--text-mid)",
                border:
                  f === "All"
                    ? "1px solid var(--navy)"
                    : "1px solid var(--border)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* News Grid */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            {NEWS_ITEMS.map(({ tag, date, color, img, title, desc }) => (
              <article
                key={title}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 56px rgba(15,30,74,0.16)";
                  const img = e.currentTarget.querySelector("img");
                  if (img) img.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  const img = e.currentTarget.querySelector("img");
                  if (img) img.style.transform = "scale(1)";
                }}
              >
                {/* Photo header */}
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
                      transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(10,18,40,0.5) 0%, rgba(10,18,40,0.05) 55%)",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "0.9rem",
                      left: "0.9rem",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "#fff",
                      background: color,
                      padding: "0.25rem 0.7rem",
                      borderRadius: 100,
                    }}
                  >
                    {tag}
                  </span>
                </div>
                <div
                  style={{
                    padding: "1.5rem",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-light)",
                      marginBottom: "0.6rem",
                    }}
                  >
                    {date}
                  </span>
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
                  <button
                    style={{
                      alignSelf: "flex-start",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Media Downloads */}
      <section className="section--sm" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ marginBottom: "2rem" }}>
            <span className="sec-tag">Downloads</span>
            <h2 className="sec-title">Media Resources</h2>
            <div className="divider" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))",
              gap: "1.25rem",
            }}
          >
            {MEDIA.map(({ type, title, date, icon }) => (
              <div
                key={title}
                style={{
                  padding: "1.5rem",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  display: "flex",
                  gap: "1rem",
                  alignItems: "flex-start",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--red)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 16px rgba(204,26,26,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span style={{ fontSize: "2rem", flexShrink: 0 }}>{icon}</span>
                <div>
                  <p
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--red)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {type}
                  </p>
                  <p
                    style={{
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "var(--navy)",
                      marginBottom: "0.25rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {title}
                  </p>
                  <p
                    style={{ fontSize: "0.78rem", color: "var(--text-light)" }}
                  >
                    {date}
                  </p>
                  <button
                    style={{
                      marginTop: "0.5rem",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "var(--red)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    ↓ Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media contact */}
      <section
        style={{
          padding: "60px 0",
          background: "var(--navy)",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h3
            style={{
              fontWeight: 600,
              fontSize: "1.5rem",
              marginBottom: "0.75rem",
              color: "#fff",
            }}
          >
            Media & Press Enquiries
          </h3>
          <p style={{ opacity: 0.72, marginBottom: "1.5rem", color: "#fff" }}>
            For press interviews, media releases or corporate communications,
            contact our communications team.
          </p>
          <a
            href="mailto:communications@rtbriscoe.com"
            className="btn btn--primary"
          >
            communications@rtbriscoe.com
          </a>
        </div>
      </section>
    </>
  );
}
