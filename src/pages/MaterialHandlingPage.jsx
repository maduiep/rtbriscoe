import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

/* Real product data — Hyster (hyster.com), ZOKE Crane (zoke-crane.com),
   Manitou & Logitrans (RT Briscoe partner brands) */
const PRODUCTS = [
  {
    name: "IC Counterbalance Forklifts",
    category: "Forklifts",
    brand: "Hyster",
    price: "Request Quote",
    spec: "LPG & Diesel · Up to 18t",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80",
    features: [
      "World-class durability",
      "Pneumatic tyre options",
      "Toughest applications",
      "Low total cost of ownership",
    ],
    description:
      "Hyster LPG and diesel forklifts with a world-class reputation for strength and durability in the toughest industry applications.",
  },
  {
    name: "4-Wheel Electric Forklifts",
    category: "Forklifts",
    brand: "Hyster",
    price: "Request Quote",
    spec: "Electric · Up to 18t",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    features: [
      "Lithium-ion or lead-acid",
      "Indoor & outdoor duty",
      "Up to 18-tonne capacity",
      "Zero local emissions",
    ],
    description:
      "Four-wheel electric forklifts with integrated lithium-ion power. Lifting capacities up to 18 tonnes for heavy-duty applications.",
  },
  {
    name: "3-Wheel Electric Forklifts",
    category: "Forklifts",
    brand: "Hyster",
    price: "Request Quote",
    spec: "Electric · Tight spaces",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
    features: [
      "Superior manoeuvrability",
      "Narrow-space operation",
      "High productivity",
      "Ergonomic design",
    ],
    description:
      "Designed to operate in tight spaces — manoeuvrability and productivity for applications where space is at a premium.",
  },
  {
    name: "Reach Trucks",
    category: "Warehouse",
    brand: "Hyster",
    price: "Request Quote",
    spec: "High-bay · Narrow aisle",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80",
    features: [
      "Light to heavy-duty",
      "High-bay pallet retrieval",
      "Unmatched capability",
      "Warehouse optimised",
    ],
    description:
      "Electric reach trucks covering light to heavy-duty pallet retrieval jobs in warehouses and industry.",
  },
  {
    name: "Pallet Trucks & Stackers",
    category: "Warehouse",
    brand: "Hyster · Logitrans",
    price: "Request Quote",
    spec: "Manual & Electric",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
    features: [
      "Hand & electric options",
      "Ride-on models",
      "Ergonomic Danish design",
      "Dependable performance",
    ],
    description:
      "From hand pallet trucks to powered pallet jacks and stackers — efficient, reliable horizontal transportation.",
  },
  {
    name: "Very Narrow Aisle (VNA) Trucks",
    category: "Warehouse",
    brand: "Hyster",
    price: "Request Quote",
    spec: "Max space utilisation",
    image:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80",
    features: [
      "Narrow aisle design",
      "Maximised capacity",
      "Order picker variants",
      "Demanding environments",
    ],
    description:
      "Maximise warehouse space with VNA trucks. Designed for narrow aisles, optimising capacity and efficiency.",
  },
  {
    name: "Single Girder Overhead Cranes",
    category: "Overhead Cranes",
    brand: "ZOKE Crane",
    price: "From $1,570",
    spec: "1–20t · Span 7–37m",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80",
    features: [
      "Capacity 1–20 tonnes",
      "Span 7–37 metres",
      "ISO & SGS certified",
      "24-month warranty",
    ],
    description:
      "Lifting equipment for workshops, warehouses and storage yards. Reference price $1,570–$21,550.",
  },
  {
    name: "Double Girder Overhead Cranes",
    category: "Overhead Cranes",
    brand: "ZOKE Crane",
    price: "From $4,750",
    spec: "3–32t · Span 10.5–31.5m",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80",
    features: [
      "Capacity 3–32 tonnes",
      "Span 10.5–31.5 metres",
      "Heavy industrial duty",
      "Full installation support",
    ],
    description:
      "Heavy-duty double girder bridge cranes for demanding industrial lifting. Reference price $4,750–$50,650.",
  },
  {
    name: "Manitou Telehandlers",
    category: "Telehandlers",
    brand: "Manitou",
    price: "Request Quote",
    spec: "Fixed & Rotating",
    image:
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=800&q=80",
    features: [
      "Construction & agriculture",
      "Fixed & rotating models",
      "All-terrain capability",
      "Flagship MHE brand",
    ],
    description:
      "Telescopic handlers from our flagship partner Manitou — for construction, agriculture and industrial sites.",
  },
];

const CATEGORIES = [
  "All Equipment",
  "Forklifts",
  "Warehouse",
  "Overhead Cranes",
  "Telehandlers",
];

const INDUSTRIES = [
  { icon: "🚢", label: "Ports & Terminals" },
  { icon: "🏗️", label: "Building Materials" },
  { icon: "🏭", label: "Manufacturing" },
  { icon: "📦", label: "Warehousing & Logistics" },
  { icon: "🛢️", label: "Oil & Gas" },
  { icon: "🌾", label: "Agriculture" },
];

const SERVICES = [
  {
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    title: "Equipment Sales & Sourcing",
    description:
      "New and certified pre-owned material handling equipment from Manitou, Hyster-class brands and Logitrans.",
    cta: "Request a Quote",
    link: "/contact",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    title: "Maintenance & Breakdown Service",
    description:
      "Scheduled preventive maintenance plus 24/7 emergency response with factory-trained engineers across Nigeria.",
    cta: "Book a Service",
    link: "/booking",
  },
  {
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=80",
    title: "Genuine Spare Parts",
    description:
      "OEM spare parts for all brands we distribute — keeping your fleet moving with minimal downtime.",
    cta: "Order Parts",
    link: "/contact",
  },
];

export default function MaterialHandlingPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Equipment");
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredProducts =
    selectedCategory === "All Equipment"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* ━━━━ HERO — Hyster-style bold statement ━━━━ */}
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
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(15,30,74,0.96) 0%, rgba(31,49,114,0.85) 45%, rgba(15,30,74,0.4) 100%)",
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
          <div style={{ maxWidth: "820px" }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  color: "#C9920A",
                  padding: "0.4rem 1rem",
                  background: "rgba(201,146,10,0.15)",
                  borderRadius: "25px",
                  border: "1px solid rgba(201,146,10,0.3)",
                  marginBottom: "1.25rem",
                }}
              >
                🏗️ Manitou · Logitrans · ZOKE Partner
              </span>

              <h1
                style={{
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  fontWeight: 600,
                  color: "#fff",
                  lineHeight: 1.15,
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.02em",
                  textTransform: "uppercase",
                }}
              >
                Built for the Most
                <br />
                <span style={{ color: "#C9920A" }}>
                  Intense Industries
                </span>{" "}
                in Nigeria
              </h1>

              <p
                style={{
                  fontSize: "clamp(1rem, 1.5vw, 1.1rem)",
                  color: "rgba(255,255,255,0.9)",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                  maxWidth: "620px",
                }}
              >
                Forklifts, telehandlers, pallet trucks, overhead cranes and
                complete warehouse systems — proven to keep your critical
                operations moving, backed by nationwide after-sales support.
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
                    boxShadow: "0 4px 20px rgba(201,146,10,0.3)",
                  }}
                >
                  Choose Your Truck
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
                  to="/booking"
                  style={{
                    background: "transparent",
                    color: "#fff",
                    padding: "0.85rem 1.75rem",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    borderRadius: "10px",
                    textDecoration: "none",
                    border: "2px solid rgba(255,255,255,0.4)",
                  }}
                >
                  Book Service
                </Link>
              </div>

              {/* Stats */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                  gap: "1.25rem",
                  maxWidth: "820px",
                }}
              >
                {[
                  { num: "3", label: "Global Partner Brands" },
                  { num: "500+", label: "Machines Deployed" },
                  { num: "24/7", label: "Breakdown Response" },
                  { num: "100+", label: "Corporate Clients" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    style={{
                      background: "rgba(255,255,255,0.12)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.25)",
                      borderRadius: "14px",
                      padding: "1.25rem 1rem",
                      textAlign: "center",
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

      {/* ━━━━ INDUSTRY STRIP ━━━━ */}
      <section
        style={{
          background: "var(--navy-dark)",
          padding: "1.25rem 0",
          borderBottom: "3px solid var(--gold)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            gap: "2.5rem",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {INDUSTRIES.map(({ icon, label }) => (
            <span
              key={label}
              style={{
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.75)",
                letterSpacing: "0.04em",
              }}
            >
              {icon} {label}
            </span>
          ))}
        </div>
      </section>

      {/* ━━━━ CATEGORY FILTER ━━━━ */}
      <section
        style={{
          background: "#fff",
          padding: "2rem 0",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: "0.65rem 1.5rem",
                  borderRadius: "25px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  background:
                    selectedCategory === category ? "#1F3172" : "transparent",
                  color: selectedCategory === category ? "#fff" : "#64748b",
                  border: `2px solid ${
                    selectedCategory === category ? "#1F3172" : "#e2e8f0"
                  }`,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category) {
                    e.currentTarget.style.borderColor = "#1F3172";
                    e.currentTarget.style.color = "#1F3172";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== category) {
                    e.currentTarget.style.borderColor = "#e2e8f0";
                    e.currentTarget.style.color = "#64748b";
                  }
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━ PRODUCT GRID ━━━━ */}
      <section style={{ padding: "5rem 0", background: "#f8fafc" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 600,
                color: "#1F3172",
                marginBottom: "1rem",
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
              }}
            >
              Explore Our Equipment
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                color: "#64748b",
                maxWidth: 620,
                margin: "0 auto",
              }}
            >
              Every operation is different. Find the right forklifts, cranes and
              material handling equipment for your worksite.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "2rem",
            }}
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                onMouseEnter={() => setHoveredCard(product.name)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow:
                    hoveredCard === product.name
                      ? "0 20px 60px rgba(31,49,114,0.2)"
                      : "0 4px 20px rgba(0,0,0,0.08)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform:
                    hoveredCard === product.name
                      ? "translateY(-8px)"
                      : "translateY(0)",
                  cursor: "pointer",
                }}
              >
                {/* Photo */}
                <div
                  style={{
                    position: "relative",
                    height: "220px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      transform:
                        hoveredCard === product.name
                          ? "scale(1.12)"
                          : "scale(1)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "1rem",
                      left: "1rem",
                      background: "rgba(255,255,255,0.95)",
                      color: "#1F3172",
                      padding: "0.35rem 0.85rem",
                      borderRadius: "20px",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                    }}
                  >
                    {product.brand}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      top: "1rem",
                      right: "1rem",
                      background: "#C9920A",
                      color: "#fff",
                      padding: "0.35rem 0.85rem",
                      borderRadius: "20px",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                    }}
                  >
                    {product.spec}
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: "1.5rem" }}>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "#1F3172",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {product.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "#C9920A",
                      marginBottom: "0.85rem",
                    }}
                  >
                    {product.price}
                  </p>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "#64748b",
                      lineHeight: 1.65,
                      marginBottom: "1.1rem",
                    }}
                  >
                    {product.description}
                  </p>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "0.45rem",
                      marginBottom: "1.35rem",
                    }}
                  >
                    {product.features.map((feature, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          fontSize: "0.8rem",
                          color: "#475569",
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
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

                  <Link
                    to="/contact"
                    style={{
                      display: "block",
                      padding: "0.75rem",
                      background: "#1F3172",
                      color: "#fff",
                      textAlign: "center",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      transition: "background 0.3s",
                    }}
                  >
                    Get Quote
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━ SERVICES — photo cards ━━━━ */}
      <section style={{ padding: "5rem 0", background: "#1F3172" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 600,
                color: "#fff",
                marginBottom: "1rem",
                textTransform: "uppercase",
              }}
            >
              A World of Support
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                color: "rgba(255,255,255,0.8)",
                maxWidth: 620,
                margin: "0 auto",
              }}
            >
              Beyond the equipment — sales, servicing and genuine parts from one
              trusted partner.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredCard(`service-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  position: "relative",
                  height: 340,
                  borderRadius: "16px",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow:
                    hoveredCard === `service-${index}`
                      ? "0 20px 50px rgba(0,0,0,0.4)"
                      : "0 8px 24px rgba(0,0,0,0.25)",
                  transition: "box-shadow 0.4s ease",
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    transform:
                      hoveredCard === `service-${index}`
                        ? "scale(1.1)"
                        : "scale(1)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(10,18,40,0.95) 0%, rgba(10,18,40,0.5) 60%, rgba(10,18,40,0.2) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    height: 4,
                    width: hoveredCard === `service-${index}` ? "100%" : "0%",
                    background: "#C9920A",
                    transition: "width 0.45s ease",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "1.6rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: "0.55rem",
                      textShadow: "0 2px 10px rgba(0,0,0,0.5)",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "rgba(255,255,255,0.88)",
                      lineHeight: 1.6,
                      marginBottom: "1rem",
                      textShadow: "0 1px 8px rgba(0,0,0,0.5)",
                    }}
                  >
                    {service.description}
                  </p>
                  <Link
                    to={service.link}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      color: "#C9920A",
                      textDecoration: "none",
                    }}
                  >
                    {service.cta}
                    <svg
                      width="15"
                      height="15"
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━ CTA BAND ━━━━ */}
      <section style={{ padding: "5rem 0", background: "#C9920A" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              fontWeight: 600,
              color: "#fff",
              marginBottom: "1.25rem",
              textTransform: "uppercase",
            }}
          >
            Let Us Do the Heavy Lifting for You
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.95)",
              maxWidth: 640,
              margin: "0 auto 2.5rem",
            }}
          >
            Our specialists will help you find the right fleet, service it, and
            keep it running smoothly — anywhere in Nigeria.
          </p>
          <Link
            to="/contact"
            style={{
              display: "inline-block",
              padding: "1rem 2.75rem",
              background: "#1F3172",
              color: "#fff",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: 600,
              textDecoration: "none",
              boxShadow: "0 6px 25px rgba(0,0,0,0.2)",
            }}
          >
            Talk to an Expert
          </Link>
        </div>
      </section>
    </>
  );
}
