import { useState } from "react";
import { Link } from "react-router-dom";
import { saveEnquiry } from "../utils/store";

const CATEGORIES = [
  "All",
  "Toyota Vehicles",
  "Forklifts & MHE",
  "ELGi Compressors",
  "Properties",
];

const PRODUCTS = [
  /* ── Toyota Vehicles ── */
  {
    id: "hilux-d4d",
    cat: "Toyota Vehicles",
    name: "Toyota Hilux 2.4 GD-6 4×4",
    code: "TM-HL-24GD6",
    img: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    badge: "Best Seller",
    badgeColor: "#2e7d32",
    desc: "Nigeria's most dependable double-cab pickup. Proven 2.4L GD-6 turbodiesel engine, full-time 4WD, 3.5-tonne towing capacity.",
    specs: [
      "Engine: 2.4L GD-6 Turbodiesel",
      "Power: 110kW / 400Nm torque",
      "Transmission: 6-speed Manual / Automatic",
      "GVW: 3,000 kg",
      "Towing: 3,500 kg",
      "Warranty: 3 years / 100,000 km",
    ],
    price: "Contact for Price",
    unit: "Briscoe Motors",
  },
  {
    id: "land-cruiser-300",
    cat: "Toyota Vehicles",
    name: "Toyota Land Cruiser 300 Series",
    code: "TM-LC-300",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=600&q=80",
    badge: "Premium",
    badgeColor: "#c9920a",
    desc: "The world's most capable luxury SUV. 3.5L V6 twin-turbo petrol, 4WD with Multi-Terrain Select, seating for 8.",
    specs: [
      "Engine: 3.5L V6 Twin-Turbo Petrol",
      "Power: 227kW / 650Nm torque",
      "Transmission: 10-speed Automatic",
      "Ground Clearance: 235 mm",
      "Seating: 8 passengers",
      "Warranty: 3 years / 100,000 km",
    ],
    price: "Contact for Price",
    unit: "Briscoe Motors",
  },
  {
    id: "prado-txl",
    cat: "Toyota Vehicles",
    name: "Toyota Land Cruiser Prado 3.0L",
    code: "TM-PRADO-30",
    img: "https://images.unsplash.com/photo-1503736334-44f2eac40a97?auto=format&fit=crop&w=600&q=80",
    badge: "",
    badgeColor: "",
    desc: "Premium mid-size SUV. 3.0L 1KD-FTV turbodiesel, Kinetic Dynamic Suspension System, Crawl Control and Multi-Terrain Select.",
    specs: [
      "Engine: 3.0L 1KD-FTV Turbodiesel",
      "Power: 127kW / 410Nm torque",
      "Transmission: 5-speed Automatic",
      "Ground Clearance: 215 mm",
      "Seating: 7 passengers",
      "Warranty: 3 years / 100,000 km",
    ],
    price: "Contact for Price",
    unit: "Briscoe Motors",
  },
  {
    id: "hiace-lwb",
    cat: "Toyota Vehicles",
    name: "Toyota Hiace 15-Seater Bus",
    code: "TM-HIACE-15S",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80",
    badge: "Corporate Fleet",
    badgeColor: "#1f3172",
    desc: "Nigeria's most popular minibus for corporate and commercial transport. Spacious, fuel-efficient 2.5L turbodiesel.",
    specs: [
      "Engine: 2.5L 2KD-FTV Turbodiesel",
      "Power: 75kW / 260Nm torque",
      "Seating: 14+1 passengers",
      "Fuel: Diesel",
      "GVW: 3,200 kg",
      "Warranty: 2 years / 100,000 km",
    ],
    price: "Contact for Price",
    unit: "Briscoe Motors",
  },

  /* ── Forklifts & MHE ── */
  {
    id: "toyota-8fbe15",
    cat: "Forklifts & MHE",
    name: "Toyota 8FBET15 Electric Forklift 1.5T",
    code: "MHE-TF-8FBET15",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
    badge: "Electric",
    badgeColor: "#2e7d32",
    desc: "Zero-emission electric counterbalance forklift ideal for indoor warehousing. Quiet, low maintenance, SAS stability system.",
    specs: [
      "Capacity: 1,500 kg",
      "Lift Height: up to 7,000 mm",
      "Drive: AC Electric Motor",
      "Battery: 48V / 465Ah",
      "SAS: System of Active Stability",
      "Warranty: 12 months",
    ],
    price: "From ₦4,500,000",
    unit: "Briscoe MHE",
  },
  {
    id: "toyota-02fdf25",
    cat: "Forklifts & MHE",
    name: "Toyota 02-FDF25 Diesel Forklift 2.5T",
    code: "MHE-TF-02FDF25",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
    badge: "",
    badgeColor: "",
    desc: "Heavy-duty diesel forklift for outdoor and mixed environments. Powerful 4Y petrol/LPG engine, sturdy mast options.",
    specs: [
      "Capacity: 2,500 kg",
      "Lift Height: up to 6,500 mm",
      "Engine: Toyota 4Y LPG/Petrol",
      "Service Interval: 500 hours",
      "SAS: Stability System",
      "Warranty: 12 months",
    ],
    price: "From ₦7,200,000",
    unit: "Briscoe MHE",
  },
  {
    id: "logitrans-ppt",
    cat: "Forklifts & MHE",
    name: "Logitrans Electric Pallet Truck 2T",
    code: "MHE-LT-EPT20",
    img: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=80",
    badge: "Ergonomic",
    badgeColor: "#0066a1",
    desc: "High-quality ergonomic electric pallet truck from Logitrans — Denmark's precision material handling specialist since 1940.",
    specs: [
      "Capacity: 2,000 kg",
      "Lift Height: 200 mm",
      "Drive: 24V Electric",
      "Speed: Up to 6 km/h",
      "Ergonomic Handle",
      "Made in Denmark",
    ],
    price: "From ₦1,800,000",
    unit: "Briscoe MHE",
  },
  {
    id: "racking-system",
    cat: "Forklifts & MHE",
    name: "Selective Pallet Racking System",
    code: "MHE-RS-SPR",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80",
    badge: "Custom Build",
    badgeColor: "#475569",
    desc: "Modular selective pallet racking — designed, supplied and installed by our warehouse systems engineers. Any size, any configuration.",
    specs: [
      "Load per Level: Up to 3,000 kg",
      "Beam Length: 2.7m – 3.6m",
      "Height: Up to 12m",
      "Material: Cold-rolled steel",
      "Finish: Powder-coated",
      "Custom installation included",
    ],
    price: "Quote on Survey",
    unit: "Briscoe MHE",
  },

  /* ── ELGi Compressors ── */
  {
    id: "elgi-en07",
    cat: "ELGi Compressors",
    name: "ELGi EN07 Screw Compressor 7.5kW",
    code: "ELGI-EN-07",
    img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=600&q=80",
    badge: "Energy Efficient",
    badgeColor: "#0066a1",
    desc: "ELGi's flagship rotary screw compressor for small to medium industrial applications. Quiet, compact, and highly reliable.",
    specs: [
      "Motor: 7.5 kW",
      "Free Air Delivery: 1.0 m³/min",
      "Working Pressure: 8 bar",
      "Noise Level: 69 dB(A)",
      "Air End: ELGi Proprietary",
      "Warranty: 5 years Air End",
    ],
    price: "From ₦3,200,000",
    unit: "Briscoe Elgi",
  },
  {
    id: "elgi-en15",
    cat: "ELGi Compressors",
    name: "ELGi EN15 Screw Compressor 15kW",
    code: "ELGI-EN-15",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
    badge: "Most Popular",
    badgeColor: "#2e7d32",
    desc: "Best-selling ELGi model across Nigeria — delivers reliable compressed air with best-in-class energy efficiency for medium industry.",
    specs: [
      "Motor: 15 kW",
      "Free Air Delivery: 2.2 m³/min",
      "Working Pressure: 10 bar",
      "Noise Level: 70 dB(A)",
      "Oil Content: < 3 ppm",
      "Warranty: 5 years Air End",
    ],
    price: "From ₦5,800,000",
    unit: "Briscoe Elgi",
  },
  {
    id: "elgi-oilfree",
    cat: "ELGi Compressors",
    name: "ELGi OF075 Oil-Free Compressor",
    code: "ELGI-OF-075",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80",
    badge: "Oil-Free",
    badgeColor: "#c9920a",
    desc: "Zero oil contamination — mandatory for pharmaceutical, food & beverage, and electronics applications. ISO 8573-1 Class 0 certified.",
    specs: [
      "Motor: 75 kW",
      "Free Air Delivery: 12.5 m³/min",
      "Working Pressure: 8 bar",
      "Oil Content: Class 0 (ISO 8573)",
      "Cooling: Air/Water",
      "Warranty: 5 years Air End",
    ],
    price: "Contact for Price",
    unit: "Briscoe Elgi",
  },
];

function ProductCard({ p, onEnquire }) {
  const [enquired, setEnquired] = useState(false);

  const handleEnquire = () => {
    saveEnquiry({
      productId: p.id,
      product: p.name,
      unit: p.unit,
      code: p.code,
    });
    setEnquired(true);
    onEnquire(p);
  };

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid var(--grey-200)",
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.25s, box-shadow 0.25s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(15,30,74,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
        <img
          src={p.img}
          alt={p.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)",
          }}
        />
        {p.badge && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              padding: "0.25rem 0.6rem",
              background: p.badgeColor,
              color: "#fff",
              borderRadius: 100,
              fontSize: "0.68rem",
              fontWeight: 700,
            }}
          >
            {p.badge}
          </span>
        )}
        <span
          style={{
            position: "absolute",
            bottom: 10,
            right: 12,
            fontSize: "0.68rem",
            color: "rgba(255,255,255,0.8)",
            fontWeight: 600,
          }}
        >
          {p.code}
        </span>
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
            fontSize: "0.68rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--gold)",
            marginBottom: "0.3rem",
          }}
        >
          {p.unit}
        </p>
        <h3
          style={{
            fontSize: "1rem",
            fontWeight: 600,
            color: "var(--navy)",
            marginBottom: "0.5rem",
            lineHeight: 1.3,
          }}
        >
          {p.name}
        </h3>
        <p
          style={{
            fontSize: "0.82rem",
            color: "var(--grey-500)",
            lineHeight: 1.65,
            marginBottom: "1rem",
            flex: 1,
          }}
        >
          {p.desc}
        </p>

        {/* Specs */}
        <div style={{ marginBottom: "1rem" }}>
          {p.specs.slice(0, 4).map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                gap: "0.4rem",
                fontSize: "0.78rem",
                color: "var(--grey-600)",
                padding: "0.2rem 0",
              }}
            >
              <span
                style={{ color: "var(--gold)", fontWeight: 700, flexShrink: 0 }}
              >
                ›
              </span>{" "}
              {s}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid var(--grey-100)",
            paddingTop: "1rem",
          }}
        >
          <span
            style={{
              fontWeight: 700,
              color: "var(--navy)",
              fontSize: "0.9rem",
            }}
          >
            {p.price}
          </span>
          <button
            onClick={handleEnquire}
            disabled={enquired}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 6,
              background: enquired ? "var(--grey-100)" : "var(--navy)",
              color: enquired ? "var(--grey-500)" : "#fff",
              border: "none",
              cursor: enquired ? "default" : "pointer",
              fontSize: "0.78rem",
              fontWeight: 700,
              transition: "all 0.15s",
            }}
          >
            {enquired ? "✓ Enquired" : "Enquire →"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [enquiredProduct, setEnquiredProduct] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = PRODUCTS.filter(
    (p) =>
      (activeCategory === "All" || p.cat === activeCategory) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <>
      <div
        className="page-hero"
        style={{ padding: "calc(68px + 2rem) 0 3rem" }}
      >
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            › Products & Services
          </p>
          <h1 className="page-hero__title">Products & Services Catalogue</h1>
          <p className="page-hero__desc">
            Toyota vehicles, forklifts, material handling equipment and ELGi air
            compressors — genuine products backed by full after-sales support.
          </p>
        </div>
      </div>

      {enquiredProduct && (
        <div
          style={{
            background: "rgba(46,125,50,0.1)",
            borderBottom: "1px solid rgba(46,125,50,0.2)",
            padding: "0.75rem 0",
          }}
        >
          <div
            className="container"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "#2e7d32",
              }}
            >
              ✅ Enquiry submitted for <strong>{enquiredProduct.name}</strong>.
              Our team will contact you within 24 hours.
            </span>
            <button
              onClick={() => setEnquiredProduct(null)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem",
                color: "#2e7d32",
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <section className="section--sm" style={{ background: "var(--grey-50)" }}>
        <div className="container">
          {/* Filters + Search */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
            <div style={{ flex: "1 1 240px" }}>
              <input
                type="text"
                placeholder="🔍 Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.75rem 1rem",
                  border: "1px solid var(--grey-200)",
                  borderRadius: 8,
                  fontSize: "0.9rem",
                  outline: "none",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--navy)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--grey-200)")}
              />
            </div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "0.5rem 1rem",
                    borderRadius: 100,
                    border: "none",
                    cursor: "pointer",
                    background: activeCategory === cat ? "var(--navy)" : "#fff",
                    color: activeCategory === cat ? "#fff" : "var(--grey-600)",
                    fontWeight: 600,
                    fontSize: "0.82rem",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  }}
                >
                  {cat}{" "}
                  {cat !== "All" &&
                    `(${PRODUCTS.filter((p) => p.cat === cat).length})`}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          {filtered.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(100%,280px),1fr))",
                gap: "1.5rem",
              }}
            >
              {filtered.map((p) => (
                <ProductCard key={p.id} p={p} onEnquire={setEnquiredProduct} />
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "4rem 2rem",
                color: "var(--grey-400)",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
              <p style={{ fontWeight: 600 }}>
                No products found for "{search}"
              </p>
              <button
                onClick={() => setSearch("")}
                style={{
                  marginTop: "1rem",
                  cursor: "pointer",
                  color: "var(--navy)",
                  fontWeight: 600,
                  background: "none",
                  border: "none",
                  textDecoration: "underline",
                }}
              >
                Clear search
              </button>
            </div>
          )}

          {/* CTA */}
          <div
            style={{
              marginTop: "3rem",
              padding: "2.5rem",
              background: "var(--navy)",
              borderRadius: 12,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  color: "var(--gold-light)",
                  marginBottom: "0.5rem",
                }}
              >
                Need a Custom Quote?
              </p>
              <h3
                style={{
                  fontWeight: 600,
                  fontSize: "1.25rem",
                  marginBottom: "0.5rem",
                }}
              >
                Can't find what you need?
              </h3>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>
                Our specialists will source any product from our global
                principal network.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn--white">
                Request a Quote
              </Link>
              <Link to="/booking" className="btn btn--outline-white">
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
