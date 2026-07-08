import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ADMIN_PASSWORD } from "../config";
import {
  getBookings,
  getTransactions,
  getEnquiries,
  getCustomers,
  updateBookingStatus,
  updateEnquiryStatus,
  formatNaira,
  formatDate,
} from "../utils/store";

function StatCard({ label, value, icon, color = "var(--navy)" }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 10,
        padding: "1.5rem",
        border: "1px solid var(--grey-200)",
        borderTop: `3px solid ${color}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.5rem",
        }}
      >
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--grey-400)",
          }}
        >
          {label}
        </span>
        <span style={{ fontSize: "1.5rem" }}>{icon}</span>
      </div>
      <div style={{ fontSize: "2rem", fontWeight: 700, color }}>{value}</div>
    </div>
  );
}

const TABS = [
  "Dashboard",
  "Bookings",
  "Transactions",
  "Enquiries",
  "Customers",
];

export default function AdminPage() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem("rtb_admin") === "1",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState("Dashboard");
  const [bookings, setBookings] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    if (authed) {
      setBookings(getBookings());
      setTransactions(getTransactions());
      setEnquiries(getEnquiries());
      setCustomers(getCustomers());
    }
  }, [authed]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("rtb_admin", "1");
      setAuthed(true);
    } else {
      setAuthError("Incorrect password.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("rtb_admin");
    setAuthed(false);
  };

  const handleBookingStatus = (id, status) => {
    updateBookingStatus(id, status);
    setBookings(getBookings());
  };

  const handleEnquiryStatus = (id, status) => {
    updateEnquiryStatus(id, status);
    setEnquiries(getEnquiries());
  };

  /* ── Login screen — split-panel design ── */
  if (!authed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
          background: "#fff",
        }}
      >
        {/* ── Left branded panel ── */}
        <div
          style={{
            background:
              "linear-gradient(160deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-mid) 100%)",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "3rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <div
            style={{
              position: "absolute",
              top: "-80px",
              right: "-80px",
              width: 260,
              height: 260,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-60px",
              left: "-60px",
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "rgba(201,146,10,0.12)",
            }}
          />

          {/* Brand */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "var(--navy-dark)",
              }}
            >
              RT
            </div>
            <span style={{ fontWeight: 700, fontSize: "1.05rem" }}>
              Briscoe Staff Portal
            </span>
          </div>

          {/* Middle highlight card */}
          <div style={{ position: "relative", maxWidth: 480 }}>
            <div
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 14,
                padding: "1.75rem",
                backdropFilter: "blur(6px)",
                marginBottom: "2.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.9rem",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--gold)",
                  }}
                />
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  Operations Snapshot
                </span>
              </div>
              <p
                style={{
                  fontSize: "0.98rem",
                  fontWeight: 600,
                  lineHeight: 1.7,
                  marginBottom: "0.75rem",
                }}
              >
                “Manage bookings, transactions, enquiries and customers — all
                from one dashboard.”
              </p>
              <span
                style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)" }}
              >
                — RT Briscoe Management Suite
              </span>
            </div>

            <h2
              style={{
                fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)",
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: "0.75rem",
              }}
            >
              Engineering Nigeria's future,
              <br />
              <span style={{ color: "var(--gold)" }}>since 1957.</span>
            </h2>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.6)" }}>
              Trusted by 400,000+ customers across Nigeria and West Africa.
            </p>
          </div>

          <span
            style={{
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.4)",
              position: "relative",
            }}
          >
            © {new Date().getFullYear()} R.T. Briscoe (Nigeria) Plc — Authorised
            personnel only
          </span>
        </div>

        {/* ── Right form panel ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "2.5rem 3rem",
          }}
        >
          <Link
            to="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "var(--grey-600)",
              textDecoration: "none",
              alignSelf: "flex-start",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to home
          </Link>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              maxWidth: 440,
              width: "100%",
              margin: "0 auto",
            }}
          >
            <h1
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                color: "var(--navy)",
                marginBottom: "0.35rem",
                letterSpacing: "-0.02em",
              }}
            >
              Welcome back
            </h1>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--grey-400)",
                marginBottom: "2.25rem",
              }}
            >
              Sign in to the RT Briscoe admin dashboard
            </p>

            {authError && (
              <div
                style={{
                  background: "#fef2f2",
                  border: "1px solid #fca5a5",
                  borderRadius: 8,
                  padding: "0.75rem",
                  color: "#dc2626",
                  fontSize: "0.875rem",
                  marginBottom: "1.25rem",
                }}
              >
                ⚠ {authError}
              </div>
            )}

            <form onSubmit={handleLogin}>
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.45rem",
                  marginBottom: "1.25rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: "var(--navy)",
                  }}
                >
                  Staff Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. you@rtbriscoe.com"
                  style={{
                    padding: "0.9rem 1rem",
                    border: "1px solid var(--grey-200)",
                    borderRadius: 10,
                    fontSize: "0.9rem",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--navy)")}
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--grey-200)")
                  }
                />
              </label>

              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.45rem",
                  marginBottom: "1.75rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: "var(--navy)",
                  }}
                >
                  Password
                </span>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your password"
                    style={{
                      padding: "0.9rem 2.75rem 0.9rem 1rem",
                      border: "1px solid var(--grey-200)",
                      borderRadius: 10,
                      fontSize: "0.9rem",
                      outline: "none",
                      width: "100%",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--navy)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--grey-200)")
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    style={{
                      position: "absolute",
                      right: "0.75rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--grey-400)",
                      display: "flex",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
              </label>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: 12,
                  border: "none",
                  background: "var(--navy)",
                  color: "#fff",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--navy-dark)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "var(--navy)")
                }
              >
                Sign In
              </button>
            </form>

            <p
              style={{
                fontSize: "0.78rem",
                color: "var(--grey-300)",
                textAlign: "center",
                marginTop: "1.75rem",
              }}
            >
              Restricted access — contact your system administrator to obtain
              login credentials.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const totalRevenue = transactions
    .filter((t) => t.status === "Successful")
    .reduce((s, t) => s + (t.amount || 0), 0);

  return (
    <div style={{ minHeight: "100vh", background: "var(--grey-50)" }}>
      {/* Admin Header */}
      <div style={{ background: "var(--navy)", color: "#fff", padding: "0 0" }}>
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 2rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontWeight: 700, fontSize: "1rem" }}>
              🏢 RT Briscoe Admin
            </span>
            <span
              style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}
            >
              Management Dashboard
            </span>
          </div>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <Link
              to="/"
              style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.7)" }}
            >
              ← View Site
            </Link>
            <button
              onClick={handleLogout}
              style={{
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.7)",
                background: "none",
                border: "1px solid rgba(255,255,255,0.2)",
                padding: "0.35rem 0.75rem",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Log Out
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div
          className="container"
          style={{ display: "flex", gap: "0", padding: "0 2rem" }}
        >
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: "0.75rem 1.25rem",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: tab === t ? "#fff" : "rgba(255,255,255,0.55)",
                borderBottom: `2px solid ${tab === t ? "var(--gold)" : "transparent"}`,
                fontWeight: tab === t ? 700 : 500,
                fontSize: "0.875rem",
                transition: "all 0.15s",
              }}
            >
              {t}{" "}
              {t === "Bookings" && bookings.length > 0 && (
                <span
                  style={{
                    marginLeft: 4,
                    background: "var(--gold)",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 18,
                    height: 18,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.65rem",
                  }}
                >
                  {bookings.filter((b) => b.status === "Confirmed").length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="container" style={{ padding: "2rem" }}>
        {/* ── DASHBOARD ── */}
        {tab === "Dashboard" && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%,200px),1fr))",
                gap: "1.25rem",
                marginBottom: "2rem",
              }}
            >
              <StatCard
                label="Total Bookings"
                value={bookings.length}
                icon="📅"
                color="var(--navy)"
              />
              <StatCard
                label="Confirmed"
                value={bookings.filter((b) => b.status === "Confirmed").length}
                icon="✅"
                color="#2e7d32"
              />
              <StatCard
                label="Total Revenue"
                value={formatNaira(totalRevenue)}
                icon="💰"
                color="var(--gold)"
              />
              <StatCard
                label="Transactions"
                value={transactions.length}
                icon="💳"
                color="var(--navy-light)"
              />
              <StatCard
                label="Enquiries"
                value={enquiries.length}
                icon="📧"
                color="#c9920a"
              />
              <StatCard
                label="New Enquiries"
                value={enquiries.filter((e) => e.status === "New").length}
                icon="🔔"
                color="var(--red, #cc1a1a)"
              />
            </div>

            {/* Recent bookings */}
            {bookings.length > 0 && (
              <div
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  border: "1px solid var(--grey-200)",
                  overflow: "hidden",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    padding: "1rem 1.5rem",
                    borderBottom: "1px solid var(--grey-100)",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontWeight: 700, color: "var(--navy)" }}>
                    Recent Bookings
                  </span>
                  <button
                    onClick={() => setTab("Bookings")}
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--navy)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    View All →
                  </button>
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "var(--grey-50)" }}>
                        {[
                          "ID",
                          "Service",
                          "Date",
                          "Time",
                          "Name",
                          "Status",
                        ].map((h) => (
                          <th
                            key={h}
                            style={{
                              padding: "0.75rem 1rem",
                              textAlign: "left",
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                              color: "var(--grey-400)",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bookings
                        .slice(-5)
                        .reverse()
                        .map((b) => (
                          <tr
                            key={b.id}
                            style={{ borderTop: "1px solid var(--grey-100)" }}
                          >
                            <td
                              style={{
                                padding: "0.75rem 1rem",
                                fontSize: "0.8rem",
                                color: "var(--navy)",
                                fontWeight: 600,
                              }}
                            >
                              {b.id}
                            </td>
                            <td
                              style={{
                                padding: "0.75rem 1rem",
                                fontSize: "0.82rem",
                                color: "var(--grey-700)",
                              }}
                            >
                              {b.service}
                            </td>
                            <td
                              style={{
                                padding: "0.75rem 1rem",
                                fontSize: "0.82rem",
                                color: "var(--grey-700)",
                              }}
                            >
                              {b.date}
                            </td>
                            <td
                              style={{
                                padding: "0.75rem 1rem",
                                fontSize: "0.82rem",
                                color: "var(--grey-700)",
                              }}
                            >
                              {b.time}
                            </td>
                            <td
                              style={{
                                padding: "0.75rem 1rem",
                                fontSize: "0.82rem",
                                color: "var(--grey-700)",
                              }}
                            >
                              {b.name}
                            </td>
                            <td style={{ padding: "0.75rem 1rem" }}>
                              <span
                                style={{
                                  padding: "0.2rem 0.6rem",
                                  borderRadius: 100,
                                  fontSize: "0.72rem",
                                  fontWeight: 700,
                                  background:
                                    b.status === "Confirmed"
                                      ? "rgba(46,125,50,0.1)"
                                      : b.status === "Completed"
                                        ? "rgba(30,114,190,0.1)"
                                        : "rgba(201,146,10,0.1)",
                                  color:
                                    b.status === "Confirmed"
                                      ? "#2e7d32"
                                      : b.status === "Completed"
                                        ? "var(--blue)"
                                        : "var(--gold)",
                                }}
                              >
                                {b.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {bookings.length === 0 &&
              transactions.length === 0 &&
              enquiries.length === 0 && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "4rem 2rem",
                    color: "var(--grey-400)",
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                    📊
                  </div>
                  <p style={{ fontWeight: 600, fontSize: "1.1rem" }}>
                    No data yet
                  </p>
                  <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>
                    Data will appear here as customers make bookings, payments
                    and enquiries.
                  </p>
                </div>
              )}
          </>
        )}

        {/* ── BOOKINGS TABLE ── */}
        {tab === "Bookings" && (
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              border: "1px solid var(--grey-200)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1rem 1.5rem",
                borderBottom: "1px solid var(--grey-100)",
              }}
            >
              <h2
                style={{
                  fontWeight: 700,
                  color: "var(--navy)",
                  fontSize: "1.1rem",
                }}
              >
                All Bookings ({bookings.length})
              </h2>
            </div>
            {bookings.length === 0 ? (
              <div
                style={{
                  padding: "3rem",
                  textAlign: "center",
                  color: "var(--grey-400)",
                }}
              >
                No bookings yet.
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "var(--grey-50)" }}>
                      {[
                        "ID",
                        "Service",
                        "Unit",
                        "Date",
                        "Time",
                        "Location",
                        "Name",
                        "Email",
                        "Phone",
                        "Status",
                        "Actions",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "0.75rem 0.875rem",
                            textAlign: "left",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "var(--grey-400)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.reverse().map((b) => (
                      <tr
                        key={b.id}
                        style={{ borderTop: "1px solid var(--grey-100)" }}
                      >
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {b.id}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.8rem",
                            color: "var(--grey-700)",
                            maxWidth: 180,
                          }}
                        >
                          {b.service}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-500)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {b.unit}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.8rem",
                            color: "var(--grey-700)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {b.date}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.8rem",
                            color: "var(--grey-700)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {b.time}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.75rem",
                            color: "var(--grey-500)",
                            maxWidth: 160,
                          }}
                        >
                          {b.location?.split("—")[0]}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {b.name}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {b.email}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {b.phone}
                        </td>
                        <td style={{ padding: "0.75rem 0.875rem" }}>
                          <span
                            style={{
                              padding: "0.2rem 0.6rem",
                              borderRadius: 100,
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              background:
                                b.status === "Confirmed"
                                  ? "rgba(46,125,50,0.1)"
                                  : b.status === "Completed"
                                    ? "rgba(30,114,190,0.1)"
                                    : "rgba(201,146,10,0.1)",
                              color:
                                b.status === "Confirmed"
                                  ? "#2e7d32"
                                  : b.status === "Completed"
                                    ? "var(--navy)"
                                    : "var(--gold)",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td style={{ padding: "0.75rem 0.875rem" }}>
                          <div style={{ display: "flex", gap: "0.35rem" }}>
                            {[
                              "Confirmed",
                              "In Progress",
                              "Completed",
                              "Cancelled",
                            ]
                              .filter((s) => s !== b.status)
                              .map((s) => (
                                <button
                                  key={s}
                                  onClick={() => handleBookingStatus(b.id, s)}
                                  style={{
                                    padding: "0.2rem 0.5rem",
                                    fontSize: "0.68rem",
                                    fontWeight: 600,
                                    borderRadius: 4,
                                    border: "1px solid var(--grey-200)",
                                    cursor: "pointer",
                                    background: "#fff",
                                    color: "var(--navy)",
                                    transition: "all 0.15s",
                                    whiteSpace: "nowrap",
                                  }}
                                  onMouseEnter={(e) => {
                                    e.target.style.background = "var(--navy)";
                                    e.target.style.color = "#fff";
                                  }}
                                  onMouseLeave={(e) => {
                                    e.target.style.background = "#fff";
                                    e.target.style.color = "var(--navy)";
                                  }}
                                >
                                  → {s}
                                </button>
                              ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── TRANSACTIONS ── */}
        {tab === "Transactions" && (
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              border: "1px solid var(--grey-200)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1rem 1.5rem",
                borderBottom: "1px solid var(--grey-100)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h2
                style={{
                  fontWeight: 700,
                  color: "var(--navy)",
                  fontSize: "1.1rem",
                }}
              >
                Transactions ({transactions.length})
              </h2>
              <span style={{ fontWeight: 700, color: "var(--gold)" }}>
                {formatNaira(totalRevenue)} total
              </span>
            </div>
            {transactions.length === 0 ? (
              <div
                style={{
                  padding: "3rem",
                  textAlign: "center",
                  color: "var(--grey-400)",
                }}
              >
                No transactions yet.
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "var(--grey-50)" }}>
                      {[
                        "Transaction ID",
                        "Date",
                        "Amount",
                        "Type",
                        "Reference",
                        "Name",
                        "Email",
                        "Company",
                        "Paystack Ref",
                        "Status",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "0.75rem 0.875rem",
                            textAlign: "left",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "var(--grey-400)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.reverse().map((t) => (
                      <tr
                        key={t.id}
                        style={{ borderTop: "1px solid var(--grey-100)" }}
                      >
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {t.id}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {formatDate(t.createdAt)}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.875rem",
                            fontWeight: 700,
                            color: "#2e7d32",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {formatNaira(t.amount)}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {t.paymentType}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {t.reference || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {t.firstName} {t.lastName}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {t.email}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {t.company || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.72rem",
                            color: "var(--grey-400)",
                            fontFamily: "monospace",
                          }}
                        >
                          {t.paystackRef || "—"}
                        </td>
                        <td style={{ padding: "0.75rem 0.875rem" }}>
                          <span
                            style={{
                              padding: "0.2rem 0.6rem",
                              borderRadius: 100,
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              background: "rgba(46,125,50,0.1)",
                              color: "#2e7d32",
                            }}
                          >
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── ENQUIRIES ── */}
        {tab === "Enquiries" && (
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              border: "1px solid var(--grey-200)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1rem 1.5rem",
                borderBottom: "1px solid var(--grey-100)",
              }}
            >
              <h2
                style={{
                  fontWeight: 700,
                  color: "var(--navy)",
                  fontSize: "1.1rem",
                }}
              >
                Enquiries ({enquiries.length})
              </h2>
            </div>
            {enquiries.length === 0 ? (
              <div
                style={{
                  padding: "3rem",
                  textAlign: "center",
                  color: "var(--grey-400)",
                }}
              >
                No enquiries yet.
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "var(--grey-50)" }}>
                      {[
                        "ID",
                        "Date",
                        "Product/Service",
                        "Unit",
                        "Name",
                        "Email",
                        "Phone",
                        "Status",
                        "Actions",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "0.75rem 0.875rem",
                            textAlign: "left",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "var(--grey-400)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.reverse().map((e) => (
                      <tr
                        key={e.id}
                        style={{ borderTop: "1px solid var(--grey-100)" }}
                      >
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {e.id}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {formatDate(e.createdAt)}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.82rem",
                            color: "var(--grey-700)",
                          }}
                        >
                          {e.product || e.service || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.75rem",
                            color: "var(--grey-500)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {e.unit || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                          }}
                        >
                          {e.name || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {e.email || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 0.875rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {e.phone || "—"}
                        </td>
                        <td style={{ padding: "0.75rem 0.875rem" }}>
                          <span
                            style={{
                              padding: "0.2rem 0.6rem",
                              borderRadius: 100,
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              background:
                                e.status === "New"
                                  ? "rgba(201,146,10,0.12)"
                                  : "rgba(30,114,190,0.1)",
                              color:
                                e.status === "New"
                                  ? "var(--gold)"
                                  : "var(--navy)",
                            }}
                          >
                            {e.status}
                          </span>
                        </td>
                        <td style={{ padding: "0.75rem 0.875rem" }}>
                          {e.status === "New" && (
                            <button
                              onClick={() =>
                                handleEnquiryStatus(e.id, "Responded")
                              }
                              style={{
                                padding: "0.2rem 0.6rem",
                                fontSize: "0.72rem",
                                fontWeight: 600,
                                borderRadius: 4,
                                border: "1px solid var(--grey-200)",
                                cursor: "pointer",
                                background: "#fff",
                                color: "var(--navy)",
                              }}
                            >
                              Mark Responded
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── CUSTOMERS ── */}
        {tab === "Customers" && (
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              border: "1px solid var(--grey-200)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1rem 1.5rem",
                borderBottom: "1px solid var(--grey-100)",
              }}
            >
              <h2
                style={{
                  fontWeight: 700,
                  color: "var(--navy)",
                  fontSize: "1.1rem",
                }}
              >
                Registered Customers ({customers.length})
              </h2>
            </div>
            {customers.length === 0 ? (
              <div
                style={{
                  padding: "3rem",
                  textAlign: "center",
                  color: "var(--grey-400)",
                }}
              >
                No customers registered yet.
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "var(--grey-50)" }}>
                      {[
                        "Customer ID",
                        "Name",
                        "Email",
                        "Phone",
                        "Company",
                        "Registered",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "0.75rem 1rem",
                            textAlign: "left",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "var(--grey-400)",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr
                        key={c.id}
                        style={{ borderTop: "1px solid var(--grey-100)" }}
                      >
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                          }}
                        >
                          {c.id}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                          }}
                        >
                          {c.firstName} {c.lastName}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.82rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {c.email}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.82rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {c.phone || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.82rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {c.company || "—"}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-400)",
                          }}
                        >
                          {formatDate(c.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
