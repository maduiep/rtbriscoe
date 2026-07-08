import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import financingImage from "../assets/salesman-giving-key-to-happy-customers-standing-in-2026-03-24-02-23-48-utc.jpg";

const TOYOTA_MODELS = [
  {
    name: "Toyota Camry",
    category: "Sedans",
    price: "Starting MSRP $29,600",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/camry/nightshade/2558/3u5/36/5.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "Up to 232 Hybrid HP",
      "Up to 51 Combined MPG",
      "Available AWD",
      "9-Speaker JBL® Audio",
    ],
    description:
      "Everyday drives deserve everyday thrills. Refined performance and elevated design — all-hybrid powertrain.",
  },
  {
    name: "Toyota Corolla",
    category: "Sedans",
    price: "Starting MSRP $23,125",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/corolla/xse/1866/1k3/36/5.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "Gas or Hybrid",
      "Up to 50 Combined MPG",
      "12.3-in. Gauge Cluster",
      "Toyota Safety Sense™ 3.0",
    ],
    description:
      "Introduce fun to every day with sharp looks, smart tech and legendary Corolla dependability.",
  },
  {
    name: "Toyota RAV4",
    category: "Crossovers",
    price: "Starting MSRP $31,900",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/rav4/xse/4530/m22/36/3.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "Hybrid Powertrain",
      "Up to 47/40 Est. MPG",
      "AWD Available",
      "3500 Lbs. Towing",
    ],
    description:
      "Activate your full potential with bold design, advanced electrified performance and versatility.",
  },
  {
    name: "Toyota Land Cruiser",
    category: "SUVs",
    price: "Starting MSRP $58,080",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2027/landcruiser/landcruiser/6167/8x0/18/3.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "i-FORCE MAX Hybrid",
      "326 Net Combined HP",
      "Full-Time 4WD",
      "Crawl Control (CRAWL)",
    ],
    description:
      "Our heritage. Your adventure. Built with the spirit of the original; engineered with the purpose of today.",
  },
  {
    name: "Toyota Highlander",
    category: "SUVs",
    price: "Starting MSRP $46,270",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/highlander/xse/6959/3t3/36/5.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "Gas or Hybrid",
      "Seats Up to 8",
      "Panoramic Moonroof",
      "Wireless CarPlay®",
    ],
    description:
      "Designed to elevate every day with standout design, flexible storage and a spacious three-row cabin.",
  },
  {
    name: "Toyota Tacoma",
    category: "Pickup Trucks",
    price: "Starting MSRP $32,445",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/tacoma/trdpro/7598/m73/36/5.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "i-FORCE MAX Available",
      "Up to 326 HP",
      "465 Lb.-Ft. Torque",
      "XtraCab or Double Cab",
    ],
    description:
      "Make every day a play day with Tacoma's extraordinary combination of power, capability and tech.",
  },
  {
    name: "Toyota 4Runner",
    category: "SUVs",
    price: "Starting MSRP $42,070",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/4runner/trdpro/8634/796/36/5.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "i-FORCE MAX Hybrid",
      "Up to 326 HP",
      "Part or Full-Time 4WD",
      "Seats Up to 7",
    ],
    description:
      "4Ever untamed. Iconic ruggedness, cutting-edge tech and head-turning style for every adventure.",
  },
  {
    name: "Toyota Tundra",
    category: "Pickup Trucks",
    price: "Starting MSRP $41,260",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/tundra/limited/8272/6x3/36/5.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "437 HP i-FORCE MAX",
      "12,000 Lbs. Max Towing",
      "1850 Lbs. Max Payload",
      "Twin-Turbo V6",
    ],
    description:
      "Go out and grind. More than a hardworking pickup — a weekend warrior built for adventure.",
  },
  {
    name: "Toyota Sequoia",
    category: "SUVs",
    price: "Starting MSRP $65,725",
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2026/sequoia/limited/7948/6x3/36/5.png?fmt=png-alpha&wid=930&hei=328&qlt=90",
    features: [
      "i-FORCE MAX Hybrid V6",
      "437 HP / 583 Lb.-Ft.",
      "Up to 9500 Lbs. Towing",
      "Seats Up to 8",
    ],
    description:
      "From crosstown to cross-country — premium cabin and robust powertrain in comfort and style.",
  },
];

const CATEGORIES = [
  "All Models",
  "SUVs",
  "Sedans",
  "Pickup Trucks",
  "Crossovers",
];

const SERVICES = [
  {
    image:
      "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/electrified/new/hero/MUL_MY26_0012_V001.png?fmt=jpeg&fit=crop&wid=1200",
    title: "New Vehicle Sales",
    description:
      "Complete range of brand-new Toyota vehicles with official warranty and genuine parts.",
    cta: "Browse Vehicles",
    link: "/contact",
  },
  {
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
    title: "Workshop & Service",
    description:
      "State-of-the-art service centers with Toyota-certified technicians across Nigeria.",
    cta: "Book a Service",
    link: "/booking",
  },
  {
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=80",
    title: "Genuine Parts",
    description:
      "100% authentic Toyota OEM spare parts available at all our service locations.",
    cta: "Order Parts",
    link: "/contact",
  },
  {
    image: financingImage,
    title: "Vehicle Financing",
    description:
      "Flexible payment plans and financing options for individuals and businesses.",
    cta: "Get Financing",
    link: "/contact",
  },
  {
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
    title: "Fleet Management",
    description:
      "Complete fleet solutions for corporates, government, and NGO clients.",
    cta: "Fleet Enquiry",
    link: "/contact",
  },
  {
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80",
    title: "Certified Pre-Owned",
    description:
      "Quality-checked used Toyota vehicles backed by Briscoe warranty.",
    cta: "View CPO Stock",
    link: "/contact",
  },
];

export default function MotorsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Models");
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredModels =
    selectedCategory === "All Models"
      ? TOYOTA_MODELS
      : TOYOTA_MODELS.filter((model) => model.category === selectedCategory);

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
        {/* Background Image — official Toyota hero */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://tmna.aemassets.toyota.com/is/image/toyota/toyota/vehicles/2026/camry/mlp/welcomemat/CAH_MY26_WelcomeMatDesktop_TCOM_NA-Per_NA-New_ENG_TDRMLPHeroDeskTab1920x796fs5mb_TYCK3048000H.png?fmt=jpeg&fit=crop&wid=1920')",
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
                  🏆 Authorised Toyota Dealer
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
                Premium Vehicles,
                <br />
                <span style={{ color: "#C9920A" }}>Exceptional Service</span>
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
                Discover Nigeria's most trusted Toyota dealership. From the
                legendary Hilux to the luxurious Land Cruiser, we deliver
                quality vehicles backed by world-class after-sales support.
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
                  Request a Quote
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
                  { num: "67+", label: "Years of Excellence" },
                  { num: "15+", label: "Toyota Models" },
                  { num: "10K+", label: "Happy Customers" },
                  { num: "24/7", label: "Customer Support" },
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

      {/* Category Filter */}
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
                  border: `2px solid ${selectedCategory === category ? "#1F3172" : "#e2e8f0"}`,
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

      {/* Vehicle Showcase */}
      <section style={{ padding: "5rem 0", background: "#f8fafc" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "#1F3172",
                marginBottom: "1rem",
              }}
            >
              Our Vehicle Collection
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "#64748b",
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              Explore our complete range of Toyota vehicles. Each model is
              backed by Toyota's legendary reliability and our commitment to
              excellence.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "2rem",
            }}
          >
            {filteredModels.map((model, index) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredCard(model.name)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow:
                    hoveredCard === model.name
                      ? "0 20px 60px rgba(31,49,114,0.2)"
                      : "0 4px 20px rgba(0,0,0,0.08)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform:
                    hoveredCard === model.name
                      ? "translateY(-8px)"
                      : "translateY(0)",
                  cursor: "pointer",
                }}
              >
                {/* Image Container with Rotation Effect */}
                <div
                  style={{
                    position: "relative",
                    height: "240px",
                    overflow: "hidden",
                    background:
                      "linear-gradient(135deg, #f0f4ff 0%, #e8eeff 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "1rem",
                  }}
                >
                  <img
                    src={model.image}
                    alt={model.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      transform:
                        hoveredCard === model.name
                          ? "scale(1.1) rotate(1deg)"
                          : "scale(1) rotate(0deg)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "1rem",
                      right: "1rem",
                      background: "#C9920A",
                      color: "#fff",
                      padding: "0.4rem 0.9rem",
                      borderRadius: "20px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    {model.category}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "1.75rem" }}>
                  <h3
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "#1F3172",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {model.name}
                  </h3>

                  <p
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "#C9920A",
                      marginBottom: "1rem",
                    }}
                  >
                    {model.price}
                  </p>

                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#64748b",
                      lineHeight: 1.6,
                      marginBottom: "1.25rem",
                    }}
                  >
                    {model.description}
                  </p>

                  {/* Features */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "0.5rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {model.features.map((feature, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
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
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <Link
                      to="/contact"
                      style={{
                        flex: 1,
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
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: "5rem 0", background: "#1F3172" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "#fff",
                marginBottom: "1rem",
              }}
            >
              Our Services
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "rgba(255,255,255,0.8)",
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              Complete automotive solutions from sales to after-sales service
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
                transition={{ delay: index * 0.08 }}
                onMouseEnter={() => setHoveredCard(`service-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  position: "relative",
                  height: 360,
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
                {/* Photo */}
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

                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      hoveredCard === `service-${index}`
                        ? "linear-gradient(to top, rgba(10,18,40,0.95) 0%, rgba(10,18,40,0.55) 60%, rgba(10,18,40,0.25) 100%)"
                        : "linear-gradient(to top, rgba(10,18,40,0.92) 0%, rgba(10,18,40,0.35) 55%, rgba(10,18,40,0.1) 100%)",
                    transition: "background 0.4s ease",
                  }}
                />

                {/* Gold accent line */}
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

                {/* Content */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "1.75rem",
                    transform:
                      hoveredCard === `service-${index}`
                        ? "translateY(0)"
                        : "translateY(48px)",
                    transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1.35rem",
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: "0.6rem",
                      textShadow: "0 2px 10px rgba(0,0,0,0.5)",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      color: "rgba(255,255,255,0.88)",
                      lineHeight: 1.6,
                      marginBottom: "1.1rem",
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
                      opacity: hoveredCard === `service-${index}` ? 1 : 0,
                      transition: "opacity 0.35s ease 0.1s",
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

      {/* CTA Section */}
      <section style={{ padding: "5rem 0", background: "#C9920A" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#fff",
              marginBottom: "1.5rem",
            }}
          >
            Ready to Drive Your Dream Toyota?
          </h2>
          <p
            style={{
              fontSize: "1.15rem",
              color: "rgba(255,255,255,0.9)",
              marginBottom: "2.5rem",
              maxWidth: 600,
              margin: "0 auto 2.5rem",
            }}
          >
            Visit our showroom or contact us today to explore our latest models
            and special offers.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/contact"
              style={{
                padding: "1rem 2.5rem",
                background: "#1F3172",
                color: "#fff",
                borderRadius: "8px",
                fontSize: "1rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes movePattern {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
      `}</style>
    </>
  );
}
