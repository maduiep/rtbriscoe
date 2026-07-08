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
            rights reserved.{" "}
            <Link
              to="/rtb-staff-portal"
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: "0.78rem",
                textDecoration: "none",
              }}
              onMouseEnter={(e) =>
                (e.target.style.color = "rgba(255,255,255,0.7)")
              }
              onMouseLeave={(e) =>
                (e.target.style.color = "rgba(255,255,255,0.35)")
              }
            >
              Staff Portal
            </Link>
          </span>
          <div style={s.socials}>
            {[
              {
                id: "linkedin",
                href: "https://ng.linkedin.com/company/r-t-briscoe-nigeria-plc",
                label: "LinkedIn",
                svg: (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                ),
              },
              {
                id: "facebook",
                href: "https://www.facebook.com/RtBriscoe/",
                label: "Facebook",
                svg: (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                ),
              },
              {
                id: "twitter",
                href: "https://twitter.com/rtbriscoeplc",
                label: "X (Twitter)",
                svg: (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ),
              },
              {
                id: "instagram",
                href: "https://www.instagram.com/",
                label: "Instagram",
                svg: (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                ),
              },
              {
                id: "youtube",
                href: "https://www.youtube.com/channel/UCtmWUT_69cu4MKtDiaZhTWA",
                label: "YouTube",
                svg: (
                  <svg
                    width="17"
                    height="13"
                    viewBox="0 0 24 18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M23.495 2.926A3.033 3.033 0 0 0 21.363.789C19.396 0 12 0 12 0S4.604 0 2.637.789A3.033 3.033 0 0 0 .505 2.926 31.8 31.8 0 0 0 0 9a31.8 31.8 0 0 0 .505 6.074 3.033 3.033 0 0 0 2.132 2.137C4.604 18 12 18 12 18s7.396 0 9.363-.789a3.033 3.033 0 0 0 2.132-2.137A31.8 31.8 0 0 0 24 9a31.8 31.8 0 0 0-.505-6.074zM9.6 12.857V5.143L15.84 9 9.6 12.857z" />
                  </svg>
                ),
              },
            ].map(({ id, href, label, svg }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={s.socialBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--gold)";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(201,146,10,0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {svg}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
