import { useState } from "react";
import { Link } from "react-router-dom";
import { usePaystackPayment } from "react-paystack";
import { PAYSTACK_PUBLIC_KEY } from "../config";
import { saveTransaction, formatNaira } from "../utils/store";

const PAYMENT_TYPES = [
  { id: "product", label: "Product Purchase", icon: "🛒" },
  { id: "service", label: "Service Payment", icon: "🔧" },
  { id: "invoice", label: "Invoice Payment", icon: "📄" },
  { id: "quotation", label: "Quotation Payment", icon: "📋" },
  { id: "deposit", label: "Deposit / Advance", icon: "💰" },
];

export default function PaymentPage() {
  const [step, setStep] = useState(1); // 1=details, 2=confirm, 3=success
  const [form, setForm] = useState({
    paymentType: "",
    reference: "",
    description: "",
    amount: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
  });
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState("");

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const config = {
    reference: `RTB-${Date.now()}`,
    email: form.email,
    amount: Math.round(parseFloat(form.amount || 0) * 100), // kobo
    publicKey: PAYSTACK_PUBLIC_KEY,
    firstname: form.firstName,
    lastname: form.lastName,
    phone: form.phone,
    metadata: {
      paymentType: form.paymentType,
      reference: form.reference,
      description: form.description,
      company: form.company,
    },
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = (response) => {
    const tx = saveTransaction({
      paystackRef: response.reference,
      amount: parseFloat(form.amount),
      ...form,
      status: "Successful",
    });
    setReceipt(tx);
    setStep(3);
  };

  const onClose = () => {
    setError("Payment window closed. Please try again.");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || parseFloat(form.amount) < 100) {
      setError("Minimum payment amount is ₦100.");
      return;
    }
    if (!form.email) {
      setError("Email address is required.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handlePay = () => {
    initializePayment({ onSuccess, onClose });
  };

  const handlePrint = () => window.print();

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
            › Make a Payment
          </p>
          <h1 className="page-hero__title">Secure Online Payment</h1>
          <p className="page-hero__desc">
            Pay for products, services, invoices or quotations securely online.
            Powered by Paystack — Nigeria's trusted payment gateway.
          </p>
        </div>
      </div>

      <section className="section--sm" style={{ background: "var(--grey-50)" }}>
        <div className="container" style={{ maxWidth: 780 }}>
          {/* Progress steps */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 0,
              marginBottom: "2.5rem",
            }}
          >
            {["Payment Details", "Review & Pay", "Receipt"].map((label, i) => (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", flex: 1 }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background:
                      step > i + 1
                        ? "var(--gold)"
                        : step === i + 1
                          ? "var(--navy)"
                          : "var(--grey-200)",
                    color: step >= i + 1 ? "#fff" : "var(--grey-500)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                  }}
                >
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <span
                  style={{
                    marginLeft: "0.5rem",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: step === i + 1 ? "var(--navy)" : "var(--grey-400)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </span>
                {i < 2 && (
                  <div
                    style={{
                      flex: 1,
                      height: 2,
                      background:
                        step > i + 1 ? "var(--gold)" : "var(--grey-200)",
                      margin: "0 0.5rem",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* ── STEP 1: Details Form ── */}
          {step === 1 && (
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "2.5rem",
                border: "1px solid var(--grey-200)",
              }}
            >
              <h2
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "var(--navy)",
                  marginBottom: "0.5rem",
                }}
              >
                Payment Details
              </h2>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--grey-500)",
                  marginBottom: "2rem",
                }}
              >
                All transactions are encrypted and secured by Paystack.
              </p>

              {error && (
                <div
                  style={{
                    background: "#fef2f2",
                    border: "1px solid #fca5a5",
                    borderRadius: 8,
                    padding: "0.75rem 1rem",
                    color: "#dc2626",
                    fontSize: "0.875rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  ⚠ {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Payment type */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      color: "var(--navy)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Payment Type *
                  </label>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(140px, 1fr))",
                      gap: "0.5rem",
                    }}
                  >
                    {PAYMENT_TYPES.map((pt) => (
                      <button
                        type="button"
                        key={pt.id}
                        onClick={() => set("paymentType", pt.id)}
                        style={{
                          padding: "0.75rem",
                          borderRadius: 8,
                          cursor: "pointer",
                          border: `2px solid ${form.paymentType === pt.id ? "var(--navy)" : "var(--grey-200)"}`,
                          background:
                            form.paymentType === pt.id
                              ? "rgba(31,49,114,0.06)"
                              : "#fff",
                          textAlign: "center",
                          transition: "all 0.15s",
                        }}
                      >
                        <div style={{ fontSize: "1.25rem" }}>{pt.icon}</div>
                        <div
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color:
                              form.paymentType === pt.id
                                ? "var(--navy)"
                                : "var(--grey-600)",
                            marginTop: "0.2rem",
                          }}
                        >
                          {pt.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount + Reference */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                    marginBottom: "1rem",
                  }}
                >
                  <label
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
                      Amount (₦) *
                    </span>
                    <input
                      type="number"
                      required
                      min="100"
                      placeholder="e.g. 50000"
                      value={form.amount}
                      onChange={(e) => set("amount", e.target.value)}
                      style={{
                        padding: "0.75rem",
                        border: "1px solid var(--grey-200)",
                        borderRadius: 6,
                        fontSize: "1rem",
                        outline: "none",
                      }}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--navy)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--grey-200)")
                      }
                    />
                    {form.amount && (
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--gold)",
                          fontWeight: 600,
                        }}
                      >
                        {formatNaira(parseFloat(form.amount) || 0)}
                      </span>
                    )}
                  </label>
                  <label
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
                      Invoice/Reference No.
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. INV-2026-001"
                      value={form.reference}
                      onChange={(e) => set("reference", e.target.value)}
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
                </div>

                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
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
                    Description
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Toyota Hilux deposit — Order #1234"
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                    style={{
                      padding: "0.75rem",
                      border: "1px solid var(--grey-200)",
                      borderRadius: 6,
                      fontSize: "0.9rem",
                      outline: "none",
                    }}
                  />
                </label>

                <div
                  style={{
                    height: 1,
                    background: "var(--grey-100)",
                    marginBottom: "1.5rem",
                  }}
                />

                {/* Contact details */}
                <p
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "var(--grey-400)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "1rem",
                  }}
                >
                  Your Details
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                    marginBottom: "1rem",
                  }}
                >
                  {[
                    {
                      k: "firstName",
                      label: "First Name *",
                      type: "text",
                      placeholder: "Emeka",
                      required: true,
                    },
                    {
                      k: "lastName",
                      label: "Last Name *",
                      type: "text",
                      placeholder: "Okonkwo",
                      required: true,
                    },
                    {
                      k: "email",
                      label: "Email Address *",
                      type: "email",
                      placeholder: "you@company.com",
                      required: true,
                    },
                    {
                      k: "phone",
                      label: "Phone Number",
                      type: "tel",
                      placeholder: "+234 ...",
                      required: false,
                    },
                  ].map(({ k, label, type, placeholder, required }) => (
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
                        required={required}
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
                </div>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                    marginBottom: "2rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      color: "var(--navy)",
                    }}
                  >
                    Company Name
                  </span>
                  <input
                    type="text"
                    placeholder="Your Organisation"
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                    style={{
                      padding: "0.75rem",
                      border: "1px solid var(--grey-200)",
                      borderRadius: 6,
                      fontSize: "0.9rem",
                      outline: "none",
                    }}
                  />
                </label>

                <button
                  type="submit"
                  className="btn btn--primary btn--lg"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Review Payment →
                </button>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    justifyContent: "center",
                    marginTop: "1rem",
                  }}
                >
                  <span
                    style={{ fontSize: "0.75rem", color: "var(--grey-400)" }}
                  >
                    🔒 Secured by
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "#0CAF60",
                    }}
                  >
                    Paystack
                  </span>
                  <span
                    style={{ fontSize: "0.75rem", color: "var(--grey-400)" }}
                  >
                    · SSL Encrypted
                  </span>
                </div>
              </form>
            </div>
          )}

          {/* ── STEP 2: Review & Pay ── */}
          {step === 2 && (
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "2.5rem",
                border: "1px solid var(--grey-200)",
              }}
            >
              <h2
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "var(--navy)",
                  marginBottom: "2rem",
                }}
              >
                Review Your Payment
              </h2>

              <div
                style={{
                  background: "var(--grey-50)",
                  borderRadius: 8,
                  padding: "1.5rem",
                  marginBottom: "2rem",
                }}
              >
                {[
                  {
                    label: "Payment Type",
                    value:
                      PAYMENT_TYPES.find((p) => p.id === form.paymentType)
                        ?.label || "—",
                  },
                  { label: "Reference", value: form.reference || "—" },
                  { label: "Description", value: form.description || "—" },
                  {
                    label: "Name",
                    value: `${form.firstName} ${form.lastName}`,
                  },
                  { label: "Email", value: form.email },
                  { label: "Phone", value: form.phone || "—" },
                  { label: "Company", value: form.company || "—" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "0.6rem 0",
                      borderBottom: "1px solid var(--grey-200)",
                    }}
                  >
                    <span
                      style={{ fontSize: "0.875rem", color: "var(--grey-500)" }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: "var(--navy)",
                      }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "1rem 0 0",
                    marginTop: "0.5rem",
                  }}
                >
                  <span style={{ fontWeight: 700, color: "var(--navy)" }}>
                    Total Amount
                  </span>
                  <span
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      color: "var(--navy)",
                    }}
                  >
                    {formatNaira(parseFloat(form.amount))}
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <button
                  onClick={() => setStep(1)}
                  className="btn btn--outline"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  ← Edit Details
                </button>
                <button
                  onClick={handlePay}
                  className="btn btn--gold btn--lg"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  Pay {formatNaira(parseFloat(form.amount))} with Paystack →
                </button>
              </div>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "var(--grey-400)",
                  textAlign: "center",
                  marginTop: "1rem",
                }}
              >
                You will be redirected to Paystack's secure checkout page.
              </p>
            </div>
          )}

          {/* ── STEP 3: Receipt ── */}
          {step === 3 && receipt && (
            <div
              id="receipt-area"
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "2.5rem",
                border: "1px solid var(--grey-200)",
              }}
            >
              <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "rgba(46,125,50,0.1)",
                    margin: "0 auto 1rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2rem",
                  }}
                >
                  ✅
                </div>
                <h2
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    color: "var(--navy)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Payment Successful!
                </h2>
                <p style={{ color: "var(--grey-500)" }}>
                  Your payment has been processed and confirmed.
                </p>
              </div>

              <div
                style={{
                  border: "2px solid var(--grey-200)",
                  borderRadius: 8,
                  padding: "1.5rem",
                  marginBottom: "2rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "1.5rem",
                    flexWrap: "wrap",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--grey-400)",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Receipt
                    </p>
                    <p
                      style={{
                        fontWeight: 700,
                        color: "var(--navy)",
                        fontSize: "1.1rem",
                      }}
                    >
                      {receipt.id}
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p
                      style={{ fontSize: "0.75rem", color: "var(--grey-400)" }}
                    >
                      {new Date(receipt.createdAt).toLocaleString("en-NG")}
                    </p>
                    <span
                      style={{
                        display: "inline-block",
                        marginTop: "0.25rem",
                        padding: "0.2rem 0.7rem",
                        background: "rgba(46,125,50,0.1)",
                        color: "#2e7d32",
                        borderRadius: 100,
                        fontSize: "0.75rem",
                        fontWeight: 700,
                      }}
                    >
                      {receipt.status}
                    </span>
                  </div>
                </div>
                {[
                  [
                    "Payment Type",
                    PAYMENT_TYPES.find((p) => p.id === receipt.paymentType)
                      ?.label || "—",
                  ],
                  ["Description", receipt.description || "—"],
                  ["Reference No.", receipt.reference || "—"],
                  ["Paid by", `${receipt.firstName} ${receipt.lastName}`],
                  ["Email", receipt.email],
                  ["Company", receipt.company || "—"],
                  ["Paystack Ref", receipt.paystackRef],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "0.5rem 0",
                      borderBottom: "1px solid var(--grey-100)",
                    }}
                  >
                    <span
                      style={{ fontSize: "0.85rem", color: "var(--grey-500)" }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "var(--navy)",
                      }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "1rem 0 0",
                    marginTop: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "var(--navy)",
                    }}
                  >
                    Amount Paid
                  </span>
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: "1.375rem",
                      color: "#2e7d32",
                    }}
                  >
                    {formatNaira(receipt.amount)}
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button
                  onClick={handlePrint}
                  className="btn btn--primary"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  🖨 Print Receipt
                </button>
                <Link
                  to="/account"
                  className="btn btn--outline"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  View Transaction History
                </Link>
              </div>
            </div>
          )}

          {/* Secure badges */}
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              justifyContent: "center",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            {[
              "🔒 SSL Encrypted",
              "🏦 Paystack Secured",
              "✅ Verified Payments",
              "📧 Email Receipt",
            ].map((b) => (
              <span
                key={b}
                style={{
                  fontSize: "0.78rem",
                  color: "var(--grey-500)",
                  fontWeight: 500,
                }}
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
