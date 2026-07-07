import { Link } from "react-router-dom";

/* Inline SVG Briscoe logo for footer */
function BriscoeLogo({ height = 32 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 80"
      height={height}
      aria-label="R.T. Briscoe"
      role="img"
      style={{ display: "block" }}
    >
      <rect width="240" height="80" fill="#1F3172" rx="3" />
      <rect x="10" y="8" width="220" height="4" fill="white" />
      <rect x="10" y="14" width="220" height="2" fill="white" />
      <rect x="10" y="64" width="220" height="2" fill="white" />
      <rect x="10" y="68" width="220" height="4" fill="white" />
      <text
        x="120"
        y="50"
        fontFamily="Arial,Helvetica,sans-serif"
        fontSize="28"
        fontWeight="700"
        fill="white"
        textAnchor="middle"
        letterSpacing="6"
        dominantBaseline="middle"
      >
        BRISCOE
      </text>
    </svg>
  );
}

const BUSINESSES = [
  { label: "R.T. Briscoe Group", href: "/", desc: "Corporate holding group" },
  { label: "Briscoe Motors", href: "/motors", desc: "Toyota Franchise Dealer" },
  {
    label: "Briscoe MHE",
    href: "/material-handling",
    desc: "Material Handling Equipment",
  },
  {
    label: "Briscoe Elgi",
    href: "/technical-services",
    desc: "ELGi Air Compressors",
  },
  {
    label: "Briscoe Properties",
    href: "/properties",
    desc: "Property Development & FM",
  },
];

const LINKS = {
  Company: [
    { to: "/about", label: "About Us" },
    { to: "/businesses", label: "Our Businesses" },
    { to: "/sustainability", label: "Sustainability" },
    { to: "/investors", label: "Investor Relations" },
    { to: "/news", label: "News & Media" },
  ],
  Services: [
    { to: "/motors", label: "Briscoe Motors" },
    { to: "/material-handling", label: "Briscoe MHE" },
    { to: "/technical-services", label: "Briscoe Elgi" },
    { to: "/properties", label: "Briscoe Properties" },
    { to: "/contact", label: "Book a Service" },
    { to: "/contact", label: "Request a Quote" },
  ],
  Legal: [
    { to: "/contact", label: "Privacy Policy" },
    { to: "/contact", label: "Terms of Use" },
    { to: "/contact", label: "Cookie Policy" },
    { to: "/contact", label: "Sitemap" },
  ],
};

const s = {
  footer: {
    background: "#050e1a",
    color: "rgba(255,255,255,0.7)",
    paddingTop: "72px",
  },
  top: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    gap: "2.5rem",
    paddingBottom: "56px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  logoMark: {
    width: 44,
    height: 44,
    background: "var(--red)",
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "0.95rem",
    color: "#fff",
    letterSpacing: "-0.02em",
    marginBottom: "1rem",
  },
  brandName: {
    fontSize: "1.15rem",
    fontWeight: 600,
    color: "#fff",
    display: "block",
    marginBottom: "0.25rem",
  },
  tagline: {
    fontSize: "0.78rem",
    color: "rgba(255,255,255,0.45)",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    display: "block",
    marginBottom: "1.25rem",
  },
  desc: {
    fontSize: "0.88rem",
    lineHeight: 1.8,
    color: "rgba(255,255,255,0.55)",
    marginBottom: "1.5rem",
  },
  colTitle: {
    fontSize: "0.7rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: "rgba(255,255,255,0.35)",
    marginBottom: "1rem",
  },
  colLink: {
    display: "block",
    fontSize: "0.88rem",
    padding: "0.3rem 0",
    color: "rgba(255,255,255,0.65)",
    transition: "color 0.2s",
  },

  bizStrip: {
    padding: "1rem 0",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "center",
    gap: "2rem",
    flexWrap: "wrap",
  },
  bizLabel: {
    fontSize: "0.72rem",
    color: "rgba(255,255,255,0.35)",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    marginRight: "0.5rem",
  },

  bottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.25rem 0",
    flexWrap: "wrap",
    gap: "0.75rem",
    fontSize: "0.78rem",
    color: "rgba(255,255,255,0.35)",
  },
  socials: { display: "flex", gap: "0.75rem", alignItems: "center" },
  socialBtn: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.75rem",
    color: "rgba(255,255,255,0.6)",
    transition: "all 0.2s",
  },
};

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div className="container">
        <div style={s.top}>
          {/* Brand col */}
          <div>
            <div style={{ marginBottom: "1.25rem" }}>
              <BriscoeLogo height={36} />
            </div>
            <strong style={s.brandName}>R.T. Briscoe Nigeria Plc</strong>
            <span style={s.tagline}>Diversified. Trusted. Since 1957.</span>
            <p style={s.desc}>
              A leading Nigerian conglomerate with four business units: Briscoe
              Motors (Toyota), Briscoe MHE, Briscoe Elgi and Briscoe Properties.
            </p>
            <p
              style={{
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.55)",
                marginBottom: "1rem",
                lineHeight: 1.7,
              }}
            >
              📍 18 Fatai Atere Way, Matori, Oshodi, Lagos
              <br />
              📞{" "}
              <a href="tel:+2348093936657" style={{ color: "var(--gold)" }}>
                +234 809 393 6657
              </a>
              <br />
              ✉️{" "}
              <a
                href="mailto:briscoemail@rtbriscoe.com"
                style={{ color: "var(--gold)" }}
              >
                briscoemail@rtbriscoe.com
              </a>
              <br />
              🕐 Mon – Fri: 8:00am – 5:00pm
            </p>
            {/* Newsletter */}
            <p
              style={{
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.4)",
                marginBottom: "0.6rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Subscribe to our newsletter
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  flex: 1,
                  padding: "0.6rem 0.875rem",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 6,
                  color: "#fff",
                  fontSize: "0.85rem",
                  outline: "none",
                }}
              />
              <button
                className="btn btn--primary btn--sm"
                style={{ flexShrink: 0 }}
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([col, items]) => (
            <div key={col}>
              <p style={s.colTitle}>{col}</p>
              {items.map(({ to, label }) => (
                <Link
                  key={label}
                  to={to}
                  style={s.colLink}
                  onMouseEnter={(e) => (e.target.style.color = "#fff")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,0.65)")
                  }
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Business strip */}
        <div style={s.bizStrip}>
          <span style={s.bizLabel}>Our Businesses:</span>
          {BUSINESSES.map((b) => (
            <Link
              key={b.label}
              to={b.href}
              style={{
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.5)",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.target.style.color = "rgba(255,255,255,0.5)")
              }
            >
              {b.label} —{" "}
              <span style={{ fontSize: "0.75rem", opacity: 0.7 }}>
                {b.desc}
              </span>
            </Link>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={s.bottom}>
          <span>
            © {new Date().getFullYear()} R.T. Briscoe Group Nigeria Limited. All
            rights reserved.
          </span>
          <div style={s.socials}>
            {["in", "f", "t", "yt"].map((icon) => (
              <a
                key={icon}
                href="#"
                style={s.socialBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--red)";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                }}
              >
                {icon === "in"
                  ? "Li"
                  : icon === "f"
                    ? "Fb"
                    : icon === "t"
                      ? "Tw"
                      : "Yt"}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
