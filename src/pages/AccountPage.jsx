import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  loginCustomer,
  registerCustomer,
  logoutCustomer,
  getTransactions,
  getBookings,
  formatNaira,
  formatDate,
} from "../utils/store";

export default function AccountPage() {
  const [user, setUser] = useState(getCurrentUser());
  const [mode, setMode] = useState("login"); // login | register
  const [tab, setTab] = useState("overview");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const myTransactions = user
    ? getTransactions().filter((t) => t.email === user.email)
    : [];
  const myBookings = user
    ? getBookings().filter((b) => b.email === user.email)
    : [];

  const handleLogin = (e) => {
    e.preventDefault();
    const u = loginCustomer(form.email, form.password);
    if (u) {
      setUser(u);
      setError("");
    } else setError("Invalid email or password.");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const u = registerCustomer({ ...form });
    if (u) {
      setUser(loginCustomer(form.email, form.password));
      setError("");
      setSuccess("Account created successfully!");
    } else setError("An account with this email already exists.");
  };

  const handleLogout = () => {
    logoutCustomer();
    setUser(null);
  };

  if (!user) {
    return (
      <>
        <div
          className="page-hero"
          style={{ padding: "calc(68px + 2rem) 0 3rem" }}
        >
          <div className="container">
            <h1 className="page-hero__title">
              {mode === "login" ? "Customer Login" : "Create an Account"}
            </h1>
            <p className="page-hero__desc">
              {mode === "login"
                ? "Access your transaction history, bookings and receipts."
                : "Register to track your orders, bookings and payment history."}
            </p>
          </div>
        </div>
        <section
          className="section--sm"
          style={{ background: "var(--grey-50)" }}
        >
          <div className="container" style={{ maxWidth: 480 }}>
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "2.5rem",
                border: "1px solid var(--grey-200)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  borderBottom: "1px solid var(--grey-200)",
                  marginBottom: "2rem",
                }}
              >
                {["login", "register"].map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setMode(m);
                      setError("");
                      setSuccess("");
                    }}
                    style={{
                      flex: 1,
                      padding: "0.75rem",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      color: mode === m ? "var(--navy)" : "var(--grey-400)",
                      borderBottom: `2px solid ${mode === m ? "var(--navy)" : "transparent"}`,
                      textTransform: "capitalize",
                    }}
                  >
                    {m === "login" ? "Sign In" : "Create Account"}
                  </button>
                ))}
              </div>
              {error && (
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
                  ⚠ {error}
                </div>
              )}
              {success && (
                <div
                  style={{
                    background: "rgba(46,125,50,0.08)",
                    border: "1px solid rgba(46,125,50,0.3)",
                    borderRadius: 8,
                    padding: "0.75rem",
                    color: "#2e7d32",
                    fontSize: "0.875rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  ✅ {success}
                </div>
              )}

              {mode === "login" && (
                <form
                  onSubmit={handleLogin}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  {[
                    {
                      k: "email",
                      label: "Email Address",
                      type: "email",
                      placeholder: "you@company.com",
                    },
                    {
                      k: "password",
                      label: "Password",
                      type: "password",
                      placeholder: "Your password",
                    },
                  ].map(({ k, label, type, placeholder }) => (
                    <label
                      key={k}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.35rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.82rem",
                          fontWeight: 600,
                          color: "var(--navy)",
                        }}
                      >
                        {label}
                      </span>
                      <input
                        type={type}
                        required
                        placeholder={placeholder}
                        value={form[k]}
                        onChange={(e) => set(k, e.target.value)}
                        style={{
                          padding: "0.75rem",
                          border: "1px solid var(--grey-200)",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          outline: "none",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "var(--navy)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = "var(--grey-200)")
                        }
                      />
                    </label>
                  ))}
                  <button
                    type="submit"
                    className="btn btn--primary"
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    Sign In →
                  </button>
                </form>
              )}

              {mode === "register" && (
                <form
                  onSubmit={handleRegister}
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
                        k: "firstName",
                        label: "First Name *",
                        placeholder: "Emeka",
                      },
                      {
                        k: "lastName",
                        label: "Last Name *",
                        placeholder: "Okonkwo",
                      },
                    ].map(({ k, label, placeholder }) => (
                      <label
                        key={k}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.35rem",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            color: "var(--navy)",
                          }}
                        >
                          {label}
                        </span>
                        <input
                          type="text"
                          required
                          placeholder={placeholder}
                          value={form[k]}
                          onChange={(e) => set(k, e.target.value)}
                          style={{
                            padding: "0.75rem",
                            border: "1px solid var(--grey-200)",
                            borderRadius: 6,
                            fontSize: "0.9rem",
                            outline: "none",
                          }}
                        />
                      </label>
                    ))}
                  </div>
                  {[
                    {
                      k: "email",
                      label: "Email Address *",
                      type: "email",
                      placeholder: "you@company.com",
                    },
                    {
                      k: "phone",
                      label: "Phone Number",
                      type: "tel",
                      placeholder: "+234 ...",
                    },
                    {
                      k: "company",
                      label: "Company Name",
                      type: "text",
                      placeholder: "Your Organisation",
                    },
                    {
                      k: "password",
                      label: "Password *",
                      type: "password",
                      placeholder: "Min 6 characters",
                    },
                    {
                      k: "confirmPassword",
                      label: "Confirm Password *",
                      type: "password",
                      placeholder: "Repeat password",
                    },
                  ].map(({ k, label, type, placeholder }) => (
                    <label
                      key={k}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.35rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.82rem",
                          fontWeight: 600,
                          color: "var(--navy)",
                        }}
                      >
                        {label}
                      </span>
                      <input
                        type={type}
                        required={label.endsWith("*")}
                        placeholder={placeholder}
                        value={form[k]}
                        onChange={(e) => set(k, e.target.value)}
                        style={{
                          padding: "0.75rem",
                          border: "1px solid var(--grey-200)",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          outline: "none",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "var(--navy)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = "var(--grey-200)")
                        }
                      />
                    </label>
                  ))}
                  <button
                    type="submit"
                    className="btn btn--primary"
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    Create Account →
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div
        className="page-hero"
        style={{ padding: "calc(68px + 2rem) 0 3rem" }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <h1 className="page-hero__title">Welcome, {user.firstName}!</h1>
            <p className="page-hero__desc">{user.company || user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn btn--outline-white btn--sm"
          >
            Log Out
          </button>
        </div>
      </div>

      <section className="section--sm" style={{ background: "var(--grey-50)" }}>
        <div className="container">
          {/* Tab nav */}
          <div
            style={{
              display: "flex",
              gap: "0.4rem",
              marginBottom: "2rem",
              flexWrap: "wrap",
            }}
          >
            {["overview", "transactions", "bookings"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: 100,
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  background: tab === t ? "var(--navy)" : "#fff",
                  color: tab === t ? "#fff" : "var(--grey-600)",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  textTransform: "capitalize",
                }}
              >
                {t === "transactions"
                  ? `Transactions (${myTransactions.length})`
                  : t === "bookings"
                    ? `Bookings (${myBookings.length})`
                    : "Overview"}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%,280px),1fr))",
                gap: "1.5rem",
              }}
            >
              {[
                {
                  title: "Total Payments",
                  value: formatNaira(
                    myTransactions.reduce((s, t) => s + (t.amount || 0), 0),
                  ),
                  icon: "💰",
                  to: null,
                  action: () => setTab("transactions"),
                },
                {
                  title: "Total Bookings",
                  value: myBookings.length,
                  icon: "📅",
                  to: null,
                  action: () => setTab("bookings"),
                },
                {
                  title: "Make a Payment",
                  value: "Pay invoice/quote",
                  icon: "💳",
                  to: "/payment",
                },
                {
                  title: "Book Service",
                  value: "Schedule appointment",
                  icon: "🗓",
                  to: "/booking",
                },
              ].map(({ title, value, icon, to, action }) => (
                <div
                  key={title}
                  style={{
                    background: "#fff",
                    borderRadius: 10,
                    padding: "1.5rem",
                    border: "1px solid var(--grey-200)",
                    cursor: to || action ? "pointer" : "default",
                    transition: "all 0.2s",
                  }}
                  onClick={action || (to ? () => navigate(to) : undefined)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-3px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>
                    {icon}
                  </div>
                  <p
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--grey-400)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {title}
                  </p>
                  <p
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--navy)",
                    }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === "transactions" && (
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
                }}
              >
                <h2 style={{ fontWeight: 700, color: "var(--navy)" }}>
                  My Transactions
                </h2>
                <Link to="/payment" className="btn btn--primary btn--sm">
                  Make a Payment
                </Link>
              </div>
              {myTransactions.length === 0 ? (
                <div
                  style={{
                    padding: "3rem",
                    textAlign: "center",
                    color: "var(--grey-400)",
                  }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                    💳
                  </div>
                  <p>No transactions yet.</p>
                  <Link
                    to="/payment"
                    className="btn btn--primary btn--sm"
                    style={{ marginTop: "1rem", display: "inline-flex" }}
                  >
                    Make a Payment →
                  </Link>
                </div>
              ) : (
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "var(--grey-50)" }}>
                      {[
                        "ID",
                        "Date",
                        "Description",
                        "Amount",
                        "Status",
                        "Receipt",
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
                    {myTransactions.reverse().map((t) => (
                      <tr
                        key={t.id}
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
                          {t.id}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.78rem",
                            color: "var(--grey-600)",
                          }}
                        >
                          {formatDate(t.createdAt)}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.82rem",
                            color: "var(--grey-700)",
                          }}
                        >
                          {t.description || t.paymentType}
                        </td>
                        <td
                          style={{
                            padding: "0.75rem 1rem",
                            fontSize: "0.875rem",
                            fontWeight: 700,
                            color: "#2e7d32",
                          }}
                        >
                          {formatNaira(t.amount)}
                        </td>
                        <td style={{ padding: "0.75rem 1rem" }}>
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
                        <td style={{ padding: "0.75rem 1rem" }}>
                          <button
                            onClick={() => window.print()}
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              color: "var(--navy)",
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              textDecoration: "underline",
                            }}
                          >
                            Print
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {tab === "bookings" && (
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
                }}
              >
                <h2 style={{ fontWeight: 700, color: "var(--navy)" }}>
                  My Bookings
                </h2>
                <Link to="/booking" className="btn btn--primary btn--sm">
                  Book Appointment
                </Link>
              </div>
              {myBookings.length === 0 ? (
                <div
                  style={{
                    padding: "3rem",
                    textAlign: "center",
                    color: "var(--grey-400)",
                  }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                    📅
                  </div>
                  <p>No bookings yet.</p>
                  <Link
                    to="/booking"
                    className="btn btn--primary btn--sm"
                    style={{ marginTop: "1rem", display: "inline-flex" }}
                  >
                    Book an Appointment →
                  </Link>
                </div>
              ) : (
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "var(--grey-50)" }}>
                      {[
                        "ID",
                        "Service",
                        "Date",
                        "Time",
                        "Location",
                        "Status",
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
                    {myBookings.reverse().map((b) => (
                      <tr
                        key={b.id}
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
                            fontSize: "0.78rem",
                            color: "var(--grey-500)",
                          }}
                        >
                          {b.location?.split("—")[0]}
                        </td>
                        <td style={{ padding: "0.75rem 1rem" }}>
                          <span
                            style={{
                              padding: "0.2rem 0.6rem",
                              borderRadius: 100,
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              background:
                                b.status === "Confirmed"
                                  ? "rgba(46,125,50,0.1)"
                                  : "rgba(201,146,10,0.1)",
                              color:
                                b.status === "Confirmed"
                                  ? "#2e7d32"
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
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
