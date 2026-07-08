import { useState } from "react";
import { Link } from "react-router-dom";

const SERVICES_BOOK = [
  "Equipment Sales Enquiry",
  "After-Sales Service Request",
  "Preventive Maintenance",
  "Technical Consultation",
  "Product Demonstration",
  "Spare Parts Enquiry",
  "Invoice / Payment",
  "Other",
];

const OFFICES = [
  {
    city: "Lagos (Head Office)",
    address: "18 Fatai Atere Way, Matori, Oshodi, Lagos State",
    phone: "+234 809 393 6657",
    email: "briscoemail@rtbriscoe.com",
    hours: "Mon–Fri: 8:00am – 5:00pm",
    icon: "🏢",
  },
  {
    city: "Lagos (Workshop)",
    address: "R.T. Briscoe Head Office, 18 Fatai Atere Way, Matori",
    phone: "+234 1 453 7694",
    email: "briscoemail@rtbriscoe.com",
    hours: "Mon–Fri: 8:00am – 5:00pm",
    icon: "🔧",
  },
  {
    city: "Port Harcourt",
    address: "Trans Amadi Industrial Layout, Port Harcourt",
    phone: "+234 84 765 4321",
    email: "ph@rtbriscoe.com",
    hours: "Mon–Fri: 8:00am – 5:00pm",
    icon: "⚙️",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    date: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__breadcrumb">
            <Link to="/" style={{ color: "inherit" }}>
              Home
            </Link>{" "}
            › Contact Us
          </p>
          <h1 className="page-hero__title">Contact & Appointment Booking</h1>
          <p className="page-hero__desc">
            Reach our team for sales enquiries, service bookings, product
            demonstrations and after-sales support across all three business
            units.
          </p>
        </div>
      </div>

      {/* Contact + Form */}
      <section className="section" style={{ background: "var(--bg-light)" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "3rem",
          }}
        >
          {/* Form */}
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: "2.5rem",
              boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
            }}
          >
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "var(--navy)",
                marginBottom: "0.5rem",
              }}
            >
              Send Us a Message
            </h2>
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--text-light)",
                marginBottom: "2rem",
              }}
            >
              Fill in the form below and our team will respond within 1 business
              day.
            </p>

            {sent ? (
              <div style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                <h3
                  style={{
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Message Sent!
                </h3>
                <p
                  style={{ color: "var(--text-light)", marginBottom: "1.5rem" }}
                >
                  Thank you. A member of our team will be in touch within 24
                  hours.
                </p>
                <button
                  className="btn btn--primary"
                  onClick={() => setSent(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                  }}
                >
                  {[
                    {
                      key: "name",
                      label: "Full Name *",
                      type: "text",
                      placeholder: "e.g. Emeka Okonkwo",
                    },
                    {
                      key: "email",
                      label: "Email Address *",
                      type: "email",
                      placeholder: "you@company.com",
                    },
                  ].map(({ key, label, type, placeholder }) => (
                    <label
                      key={key}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.35rem",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        color: "var(--text-dark)",
                      }}
                    >
                      {label}
                      <input
                        type={type}
                        required
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={(e) => set(key, e.target.value)}
                        style={{
                          padding: "0.75rem",
                          border: "1px solid var(--border)",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          outline: "none",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "var(--blue)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = "var(--border)")
                        }
                      />
                    </label>
                  ))}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                  }}
                >
                  {[
                    {
                      key: "phone",
                      label: "Phone Number",
                      type: "tel",
                      placeholder: "+234 ...",
                    },
                    {
                      key: "company",
                      label: "Company Name",
                      type: "text",
                      placeholder: "Your Organisation",
                    },
                  ].map(({ key, label, type, placeholder }) => (
                    <label
                      key={key}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.35rem",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        color: "var(--text-dark)",
                      }}
                    >
                      {label}
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={(e) => set(key, e.target.value)}
                        style={{
                          padding: "0.75rem",
                          border: "1px solid var(--border)",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          outline: "none",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "var(--blue)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = "var(--border)")
                        }
                      />
                    </label>
                  ))}
                </div>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--text-dark)",
                  }}
                >
                  Service Required *
                  <select
                    required
                    value={form.service}
                    onChange={(e) => set("service", e.target.value)}
                    style={{
                      padding: "0.75rem",
                      border: "1px solid var(--border)",
                      borderRadius: 6,
                      fontSize: "0.9rem",
                      background: "#fff",
                      outline: "none",
                    }}
                  >
                    <option value="">Select a service…</option>
                    {SERVICES_BOOK.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--text-dark)",
                  }}
                >
                  Preferred Appointment Date
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => set("date", e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    style={{
                      padding: "0.75rem",
                      border: "1px solid var(--border)",
                      borderRadius: 6,
                      fontSize: "0.9rem",
                      outline: "none",
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--text-dark)",
                  }}
                >
                  Message / Details
                  <textarea
                    rows={4}
                    placeholder="Tell us more about your enquiry…"
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    style={{
                      padding: "0.75rem",
                      border: "1px solid var(--border)",
                      borderRadius: 6,
                      fontSize: "0.9rem",
                      resize: "vertical",
                      outline: "none",
                      fontFamily: "inherit",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--blue)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--border)")
                    }
                  />
                </label>
                <button
                  type="submit"
                  className="btn btn--primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    marginTop: "0.5rem",
                  }}
                >
                  Send Message & Book Appointment →
                </button>
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-light)",
                    textAlign: "center",
                  }}
                >
                  Your information is secure and will not be shared with third
                  parties.
                </p>
              </form>
            )}
          </div>

          {/* Offices */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div>
              <span className="sec-tag">Our Offices</span>
              <h2 className="sec-title" style={{ fontSize: "1.5rem" }}>
                Find Us
              </h2>
              <div className="divider" />
            </div>
            {OFFICES.map(({ city, address, phone, email, hours, icon }) => (
              <div
                key={city}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "1.5rem",
                  border: "1px solid var(--border)",
                  display: "flex",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 10,
                    background: "var(--navy)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.25rem",
                    flexShrink: 0,
                  }}
                >
                  {icon}
                </div>
                <div>
                  <h4
                    style={{
                      fontWeight: 700,
                      color: "var(--navy)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {city}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-mid)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {address}
                  </p>
                  <p
                    style={{ fontSize: "0.83rem", color: "var(--text-light)" }}
                  >
                    📞{" "}
                    <a href={`tel:${phone}`} style={{ color: "var(--blue)" }}>
                      {phone}
                    </a>
                  </p>
                  <p
                    style={{ fontSize: "0.83rem", color: "var(--text-light)" }}
                  >
                    ✉️{" "}
                    <a
                      href={`mailto:${email}`}
                      style={{ color: "var(--blue)" }}
                    >
                      {email}
                    </a>
                  </p>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-light)",
                      marginTop: "0.2rem",
                    }}
                  >
                    🕐 {hours}
                  </p>
                </div>
              </div>
            ))}

            {/* Quick contacts */}
            <div
              style={{
                background: "var(--navy)",
                color: "#fff",
                borderRadius: 12,
                padding: "1.5rem",
              }}
            >
              <h4
                style={{ fontWeight: 700, marginBottom: "1rem", color: "#fff" }}
              >
                Emergency & After-Hours Service
              </h4>
              <p
                style={{
                  fontSize: "0.88rem",
                  opacity: 0.72,
                  marginBottom: "0.75rem",
                  color: "#fff",
                }}
              >
                For urgent equipment breakdowns or emergency service calls:
              </p>
              <a
                href="tel:+2348012345678"
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "var(--gold)",
                }}
              >
                📞 +234 801 234 5678
              </a>
              <p
                style={{
                  fontSize: "0.78rem",
                  opacity: 0.55,
                  marginTop: "0.35rem",
                  color: "#fff",
                }}
              >
                Available 24/7 for clients with active service contracts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div
        style={{
          height: 300,
          background: "linear-gradient(135deg, #0A1628 0%, #1A3A6B 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "1.2rem",
          fontWeight: 700,
          opacity: 0.85,
        }}
      >
        🗺️ &nbsp; Interactive Map — 18 Fatai Atere Way, Matori, Oshodi, Lagos
      </div>
    </>
  );
}
