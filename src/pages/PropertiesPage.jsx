import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

const PROPERTIES = [
  {
    name: "Aloe Vera Terrace",
    location: "Lekki Phase 1, Lagos",
    type: "Residential",
    status: "Completed",
    price: "From ₦85M",
    bedrooms: "4-5",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    features: ["Gated Estate", "24/7 Security", "Swimming Pool", "Gym"],
    description:
      "Luxurious terrace houses in the heart of Lekki with modern amenities and premium finishes.",
  },
  {
    name: "Heliconia Court",
    location: "Victoria Island, Lagos",
    type: "Residential",
    status: "Completed",
    price: "From ₦120M",
    bedrooms: "5-6",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    features: ["Waterfront", "Private Jetty", "Smart Home", "Concierge"],
    description:
      "Ultra-premium residences offering unparalleled luxury and waterfront living in VI.",
  },
  {
    name: "Briscoe Corporate Plaza",
    location: "Ikoyi, Lagos",
    type: "Commercial",
    status: "Available",
    price: "Lease from ₦15M/yr",
    bedrooms: "N/A",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    features: ["Grade A Office", "Parking", "Generator", "Fiber Internet"],
    description:
      "Modern office spaces in prime Ikoyi location, perfect for corporate headquarters.",
  },
  {
    name: "Marina Heights",
    location: "Marina, Lagos Island",
    type: "Mixed-Use",
    status: "Under Development",
    price: "From ₦95M",
    bedrooms: "2-4",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    features: [
      "Retail Ground Floor",
      "Residential Units",
      "Parking",
      "Generator",
    ],
    description:
      "Contemporary mixed-use development combining retail and premium residential units.",
  },
  {
    name: "Parkview Gardens",
    location: "Parkview Estate, Ikoyi",
    type: "Residential",
    status: "Completed",
    price: "From ₦150M",
    bedrooms: "5-7",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    features: ["Detached Houses", "Garden", "BQ", "Premium Security"],
    description:
      "Exclusive detached homes in prestigious Parkview Estate with lush gardens.",
  },
  {
    name: "Ajah Meadows",
    location: "Ajah, Lagos",
    type: "Residential",
    status: "Selling Fast",
    price: "From ₦45M",
    bedrooms: "3-4",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    features: ["Gated Estate", "Playground", "24hr Power", "Paved Roads"],
    description:
      "Affordable luxury living in rapidly developing Ajah corridor with excellent ROI.",
  },
];

const PROPERTY_TYPES = [
  "All Properties",
  "Residential",
  "Commercial",
  "Mixed-Use",
];
const SERVICES_LIST = [
  {
    icon: "🏗️",
    title: "Property Development",
    description:
      "End-to-end development from land acquisition through construction to handover.",
  },
  {
    icon: "🔑",
    title: "Property Management",
    description:
      "Professional management services including tenant relations and maintenance.",
  },
  {
    icon: "⚙️",
    title: "Facility Management",
    description:
      "Comprehensive FM services for residential and commercial properties.",
  },
  {
    icon: "💼",
    title: "Real Estate Advisory",
    description:
      "Expert consultation on property investment and portfolio management.",
  },
  {
    icon: "🏢",
    title: "Leasing & Sales",
    description:
      "Connect buyers and tenants with premium properties across Lagos.",
  },
  {
    icon: "📊",
    title: "Valuation Services",
    description:
      "Professional property valuation and market analysis services.",
  },
];

export default function PropertiesPage() {
  const [selectedType, setSelectedType] = useState("All Properties");
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredProperties =
    selectedType === "All Properties"
      ? PROPERTIES
      : PROPERTIES.filter((prop) => prop.type === selectedType);

  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          paddingTop: "68px",
        }}
      >
        {/* Background Image — premium property exterior */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Dark Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(15,30,74,0.95) 0%, rgba(31,49,114,0.8) 45%, rgba(15,30,74,0.3) 100%)",
          }}
        />

        {/* Animated Pattern Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.05,
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)",
            backgroundSize: "40px 40px",
            animation: "movePattern 20s linear infinite",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: 1280,
            margin: "0 auto",
            padding: "3rem 1.5rem 4rem",
          }}
        >
          <div style={{ maxWidth: "900px" }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1.25rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    color: "#C9920A",
                    padding: "0.4rem 1rem",
                    background: "rgba(201,146,10,0.15)",
                    borderRadius: "25px",
                    border: "1px solid rgba(201,146,10,0.3)",
                  }}
                >
                  🏢 Premium Real Estate Development
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  fontWeight: 600,
                  color: "#fff",
                  lineHeight: 1.15,
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.02em",
                  maxWidth: "720px",
                }}
              >
                Building Dreams,
                <br />
                <span style={{ color: "#C9920A" }}>Crafting Futures</span>
              </h1>

              <p
                style={{
                  fontSize: "clamp(1rem, 1.5vw, 1.1rem)",
                  color: "rgba(255,255,255,0.9)",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                  maxWidth: "600px",
                }}
              >
                Discover exceptional residential and commercial properties
                across Lagos. From luxury waterfront estates to prime commercial
                spaces, Briscoe Properties delivers quality and value.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                  marginBottom: "3rem",
                }}
              >
                <Link
                  to="/contact"
                  className="btn"
                  style={{
                    background: "#C9920A",
                    color: "#fff",
                    padding: "0.85rem 1.75rem",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    borderRadius: "10px",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    border: "none",
                    boxShadow: "0 4px 20px rgba(201,146,10,0.3)",
                    transition: "all 0.3s ease",
                  }}
                >
                  View Properties
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link
                  to="/contact"
                  style={{
                    background: "transparent",
                    color: "#fff",
                    padding: "0.85rem 1.75rem",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    borderRadius: "10px",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    border: "2px solid rgba(255,255,255,0.4)",
                    transition: "all 0.3s ease",
                  }}
                >
                  Schedule Viewing
                </Link>
              </div>

              {/* Stats Cards - Integrated into flow */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "1.5rem",
                  maxWidth: "1000px",
                }}
              >
                {[
                  { num: "50+", label: "Properties Developed" },
                  { num: "₦25B+", label: "Asset Value" },
                  { num: "2,500+", label: "Happy Home Owners" },
                  { num: "35+", label: "Years Experience" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    style={{
                      background: "rgba(255,255,255,0.12)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.25)",
                      borderRadius: "14px",
                      padding: "1.25rem 1rem",
                      textAlign: "center",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "1.875rem",
                        fontWeight: 700,
                        color: "#C9920A",
                        marginBottom: "0.4rem",
                        lineHeight: 1,
                      }}
                    >
                      {stat.num}
                    </div>
                    <div
                      style={{
                        fontSize: "0.82rem",
                        color: "rgba(255,255,255,0.85)",
                        fontWeight: 500,
                        lineHeight: 1.3,
                      }}
                    >
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section
        style={{
          background: "#fff",
          padding: "2.5rem 0",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {PROPERTY_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                style={{
                  padding: "0.75rem 1.75rem",
                  borderRadius: "30px",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  background: selectedType === type ? "#1F3172" : "transparent",
                  color: selectedType === type ? "#fff" : "#64748b",
                  border: `2px solid ${selectedType === type ? "#1F3172" : "#e2e8f0"}`,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (selectedType !== type) {
                    e.currentTarget.style.borderColor = "#1F3172";
                    e.currentTarget.style.color = "#1F3172";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedType !== type) {
                    e.currentTarget.style.borderColor = "#e2e8f0";
                    e.currentTarget.style.color = "#64748b";
                  }
                }}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section style={{ padding: "6rem 0", background: "#f8fafc" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
            <h2
              style={{
                fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
                fontWeight: 700,
                color: "#1F3172",
                marginBottom: "1.25rem",
              }}
            >
              Featured Properties
            </h2>
            <p
              style={{
                fontSize: "1.15rem",
                color: "#64748b",
                maxWidth: 650,
                margin: "0 auto",
              }}
            >
              Explore our portfolio of premium developments across Lagos. Each
              property is designed for modern living with world-class amenities.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
              gap: "2.5rem",
            }}
          >
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                onMouseEnter={() => setHoveredCard(property.name)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "#fff",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow:
                    hoveredCard === property.name
                      ? "0 25px 70px rgba(31,49,114,0.25)"
                      : "0 6px 25px rgba(0,0,0,0.1)",
                  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform:
                    hoveredCard === property.name
                      ? "translateY(-12px) scale(1.02)"
                      : "translateY(0) scale(1)",
                  cursor: "pointer",
                }}
              >
                {/* Image with Zoom Effect */}
                <div
                  style={{
                    position: "relative",
                    height: "280px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={property.image}
                    alt={property.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                      transform:
                        hoveredCard === property.name
                          ? "scale(1.2)"
                          : "scale(1)",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        hoveredCard === property.name
                          ? "linear-gradient(to top, rgba(31,49,114,0.7) 0%, transparent 60%)"
                          : "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)",
                      transition: "background 0.4s",
                    }}
                  />

                  {/* Status Badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: "1.25rem",
                      right: "1.25rem",
                      background:
                        property.status === "Completed" ? "#10b981" : "#C9920A",
                      color: "#fff",
                      padding: "0.5rem 1rem",
                      borderRadius: "25px",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                    }}
                  >
                    {property.status}
                  </div>

                  {/* Type Badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: "1.25rem",
                      left: "1.25rem",
                      background: "rgba(255,255,255,0.95)",
                      color: "#1F3172",
                      padding: "0.5rem 1rem",
                      borderRadius: "25px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    {property.type}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "2rem" }}>
                  <div style={{ marginBottom: "1rem" }}>
                    <h3
                      style={{
                        fontSize: "1.65rem",
                        fontWeight: 700,
                        color: "#1F3172",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {property.name}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        color: "#64748b",
                        fontSize: "0.9rem",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {property.location}
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#64748b",
                      lineHeight: 1.7,
                      marginBottom: "1.5rem",
                    }}
                  >
                    {property.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "1.5rem",
                      marginBottom: "1.5rem",
                      paddingBottom: "1.5rem",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: "#94a3b8",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Bedrooms
                      </div>
                      <div
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "#1F3172",
                        }}
                      >
                        {property.bedrooms}
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: "#94a3b8",
                          marginBottom: "0.25rem",
                        }}
                      >
                        Price
                      </div>
                      <div
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "#C9920A",
                        }}
                      >
                        {property.price}
                      </div>
                    </div>
                  </div>

                  {/* Features Grid */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "0.65rem",
                      marginBottom: "1.75rem",
                    }}
                  >
                    {property.features.map((feature, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.85rem",
                          color: "#475569",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            fill="#C9920A"
                            opacity="0.2"
                          />
                          <path
                            d="M9 12l2 2 4-4"
                            stroke="#C9920A"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: "flex", gap: "0.85rem" }}>
                    <Link
                      to="/contact"
                      style={{
                        flex: 1,
                        padding: "0.85rem",
                        background: "#1F3172",
                        color: "#fff",
                        textAlign: "center",
                        borderRadius: "10px",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        transition: "background 0.3s",
                      }}
                    >
                      Contact Us
                    </Link>
                    <Link
                      to="/contact"
                      style={{
                        flex: 1,
                        padding: "0.85rem",
                        background: "transparent",
                        color: "#1F3172",
                        textAlign: "center",
                        borderRadius: "10px",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        border: "2px solid #1F3172",
                        transition: "all 0.3s",
                      }}
                    >
                      Schedule Tour
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: "6rem 0", background: "#1F3172" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
            <h2
              style={{
                fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
                fontWeight: 700,
                color: "#fff",
                marginBottom: "1.25rem",
              }}
            >
              Our Services
            </h2>
            <p
              style={{
                fontSize: "1.15rem",
                color: "rgba(255,255,255,0.85)",
                maxWidth: 650,
                margin: "0 auto",
              }}
            >
              Comprehensive real estate solutions from development to management
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2.25rem",
            }}
          >
            {SERVICES_LIST.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -10 }}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "18px",
                  padding: "2.25rem",
                  textAlign: "center",
                  transition: "all 0.4s",
                }}
              >
                <div style={{ fontSize: "3.5rem", marginBottom: "1.25rem" }}>
                  {service.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    color: "#C9920A",
                    marginBottom: "0.85rem",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontSize: "1rem",
                    color: "rgba(255,255,255,0.85)",
                    lineHeight: 1.7,
                  }}
                >
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "6rem 0", background: "#C9920A" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
              fontWeight: 700,
              color: "#fff",
              marginBottom: "1.75rem",
            }}
          >
            Ready to Find Your Dream Home?
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              color: "rgba(255,255,255,0.95)",
              marginBottom: "3rem",
              maxWidth: 700,
              margin: "0 auto 3rem",
            }}
          >
            Let our expert team help you find the perfect property. Contact us
            today to schedule a viewing or discuss your requirements.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1.25rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/contact"
              style={{
                padding: "1.2rem 3rem",
                background: "#1F3172",
                color: "#fff",
                borderRadius: "10px",
                fontSize: "1.05rem",
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 6px 25px rgba(0,0,0,0.2)",
              }}
            >
              Get in Touch
            </Link>
            <Link
              to="/contact"
              style={{
                padding: "1.2rem 3rem",
                background: "transparent",
                color: "#fff",
                borderRadius: "10px",
                fontSize: "1.05rem",
                fontWeight: 600,
                textDecoration: "none",
                border: "2px solid #fff",
              }}
            >
              Schedule a Viewing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
