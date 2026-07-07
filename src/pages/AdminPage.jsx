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
  const [password, setPassword] = useState("");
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

  /* ── Login screen ── */
  if (!authed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "var(--navy-dark)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            padding: "3rem 2.5rem",
            width: "100%",
            maxWidth: 400,
            boxShadow: "0 24px 60px rgba(0,0,0,0.3)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div
              style={{
                width: 56,
                height: 56,
                background: "var(--navy)",
                borderRadius: 12,
                margin: "0 auto 1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem",
              }}
            >
              🔒
            </div>
            <h1
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "var(--navy)",
                marginBottom: "0.25rem",
              }}
            >
              Admin Dashboard
            </h1>
            <p style={{ fontSize: "0.875rem", color: "var(--grey-400)" }}>
              R.T. Briscoe Group — Restricted Access
            </p>
          </div>
          {authError && (
            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fca5a5",
                borderRadius: 8,
                padding: "0.75rem",
                color: "#dc2626",
                fontSize: "0.875rem",
                marginBottom: "1rem",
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
                gap: "0.4rem",
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "var(--navy)",
                }}
              >
                Admin Password
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                style={{
                  padding: "0.85rem",
                  border: "1px solid var(--grey-200)",
                  borderRadius: 8,
                  fontSize: "0.9rem",
                  outline: "none",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--navy)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--grey-200)")}
              />
            </label>
            <button
              type="submit"
              className="btn btn--primary"
              style={{ width: "100%", justifyContent: "center" }}
            >
              Log In →
            </button>
          </form>
          <p
            style={{
              fontSize: "0.75rem",
              color: "var(--grey-300)",
              textAlign: "center",
              marginTop: "1.5rem",
            }}
          >
            Default password: <code>briscoe2026</code> — change in{" "}
            <code>src/config.js</code>
          </p>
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
