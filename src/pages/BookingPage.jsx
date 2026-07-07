import { useState } from "react";
import { Link } from "react-router-dom";
import Calendar from "react-calendar";
import emailjs from "@emailjs/browser";
import "react-calendar/dist/Calendar.css";
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  COMPANY,
} from "../config";
import { saveBooking } from "../utils/store";

const SERVICES = [
  {
    id: "vehicle-service",
    label: "Vehicle Service & Repair",
    unit: "Briscoe Motors",
    duration: "2-4 hours",
  },
  {
    id: "vehicle-test-drive",
    label: "Vehicle Test Drive",
    unit: "Briscoe Motors",
    duration: "1 hour",
  },
  {
    id: "vehicle-consultation",
    label: "New Vehicle Consultation",
    unit: "Briscoe Motors",
    duration: "45 mins",
  },
  {
    id: "forklift-service",
    label: "Forklift/MHE Servicing",
    unit: "Briscoe MHE",
    duration: "3-5 hours",
  },
  {
    id: "mhe-demo",
    label: "Equipment Demonstration",
    unit: "Briscoe MHE",
    duration: "1-2 hours",
  },
  {
    id: "mhe-training",
    label: "Operator Training",
    unit: "Briscoe MHE",
    duration: "Full day",
  },
  {
    id: "compressor-service",
    label: "Compressor Service & Maintenance",
    unit: "Briscoe Elgi",
    duration: "2-4 hours",
  },
  {
    id: "compressor-install",
    label: "Compressor Installation",
    unit: "Briscoe Elgi",
    duration: "Half/Full day",
  },
  {
    id: "compressor-audit",
    label: "Energy Audit & Consultation",
    unit: "Briscoe Elgi",
    duration: "2-3 hours",
  },
  {
    id: "property-viewing",
    label: "Property Viewing",
    unit: "Briscoe Properties",
    duration: "1 hour",
  },
  {
    id: "fm-consultation",
    label: "Facility Management Consultation",
    unit: "Briscoe Properties",
    duration: "1-2 hours",
  },
  {
    id: "general-enquiry",
    label: "General Business Enquiry",
    unit: "RT Briscoe Group",
    duration: "30-60 mins",
  },
];

const TIME_SLOTS = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

const LOCATIONS = [
  "Lagos — Matori Head Office (18 Fatai Atere Way)",
  "Lagos — Victoria Island Branch",
  "Port Harcourt Service Centre",
  "Virtual / Phone Consultation",
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(null);
  const [timeSlot, setTimeSlot] = useState("");
  const [service, setService] = useState("");
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });
  const [booking, setBooking] = useState(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const selectedService = SERVICES.find((s) => s.id === service);

  /* Disable Sundays and past dates */
  const disableDate = ({ date: d }) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today || d.getDay() === 0;
  };

  const handleConfirm = async () => {
    if (!date || !timeSlot || !service) {
      setError("Please select a service, date, and time slot.");
      return;
    }
    if (!form.name || !form.email) {
      setError("Name and email are required.");
      return;
    }
    setError("");
    setSending(true);
    try {
      const bk = saveBooking({
        service: selectedService?.label,
        unit: selectedService?.unit,
        date: date.toDateString(),
        time: timeSlot,
        location,
        ...form,
      });

      /* Send confirmation email via EmailJS */
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_name: form.name,
          to_email: form.email,
          service: selectedService?.label,
          date: date.toDateString(),
          time: timeSlot,
          location,
          booking_id: bk.id,
          company: COMPANY.name,
        },
        EMAILJS_PUBLIC_KEY,
      );

      setBooking(bk);
      setStep(4);
    } catch (err) {
      /* If EmailJS not configured, still save booking */
      const bk = saveBooking({
        service: selectedService?.label,
        unit: selectedService?.unit,
        date: date.toDateString(),
        time: timeSlot,
        location,
        ...form,
      });
      setBooking(bk);
      setStep(4);
    } finally {
      setSending(false);
    }
  };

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
            › Book an Appointment
          </p>
          <h1 className="page-hero__title">Book an Appointment</h1>
          <p className="page-hero__desc">
            Schedule a service, consultation, demonstration or test drive with
            our specialist teams across all RT Briscoe business units.
          </p>
        </div>
      </div>

      <section className="section--sm" style={{ background: "var(--grey-50)" }}>
        <div className="container" style={{ maxWidth: 900 }}>
          {/* Step indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "2.5rem",
            }}
          >
            {[
              "Select Service",
              "Choose Date & Time",
              "Your Details",
              "Confirmed",
            ].map((label, i) => (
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
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: step === i + 1 ? "var(--navy)" : "var(--grey-400)",
                    display: "none",
                  }}
                  className="step-label"
                >
                  {label}
                </span>
                {i < 3 && (
                  <div
                    style={{
                      flex: 1,
                      height: 2,
                      background:
                        step > i + 1 ? "var(--gold)" : "var(--grey-200)",
                      margin: "0 0.4rem",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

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

          {/* ── STEP 1: Service Selection ── */}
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
                What service do you need?
              </h2>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--grey-500)",
                  marginBottom: "2rem",
                }}
              >
                Select the service that best matches your requirement.
              </p>

              {[
                "Briscoe Motors",
                "Briscoe MHE",
                "Briscoe Elgi",
                "Briscoe Properties",
                "RT Briscoe Group",
              ].map((unit) => (
                <div key={unit} style={{ marginBottom: "1.5rem" }}>
                  <p
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      color: "var(--gold)",
                      marginBottom: "0.6rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 2,
                        background: "var(--gold)",
                        display: "block",
                      }}
                    />
                    {unit}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.4rem",
                    }}
                  >
                    {SERVICES.filter((s) => s.unit === unit).map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setService(svc.id)}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "0.875rem 1rem",
                          borderRadius: 8,
                          cursor: "pointer",
                          border: `2px solid ${service === svc.id ? "var(--navy)" : "var(--grey-200)"}`,
                          background:
                            service === svc.id
                              ? "rgba(31,49,114,0.05)"
                              : "#fff",
                          textAlign: "left",
                          transition: "all 0.15s",
                        }}
                      >
                        <div>
                          <span
                            style={{
                              fontWeight: 600,
                              fontSize: "0.9rem",
                              color: "var(--navy)",
                            }}
                          >
                            {svc.label}
                          </span>
                        </div>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: "var(--grey-400)",
                            whiteSpace: "nowrap",
                            marginLeft: "1rem",
                          }}
                        >
                          ⏱ {svc.duration}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <button
                onClick={() => {
                  if (!service) {
                    setError("Please select a service.");
                    return;
                  }
                  setError("");
                  setStep(2);
                }}
                className="btn btn--primary btn--lg"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  marginTop: "1rem",
                }}
              >
                Continue →
              </button>
            </div>
          )}

          {/* ── STEP 2: Date & Time ── */}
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
                  marginBottom: "0.5rem",
                }}
              >
                Select Date & Time
              </h2>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--grey-500)",
                  marginBottom: "2rem",
                }}
              >
                Service: <strong>{selectedService?.label}</strong> ·{" "}
                {selectedService?.unit} · ⏱ {selectedService?.duration}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(min(100%,320px),1fr))",
                  gap: "2rem",
                }}
              >
                {/* Calendar */}
                <div>
                  <p
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: "var(--navy)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Choose a Date
                  </p>
                  <style>{`.react-calendar{border:1px solid var(--grey-200);border-radius:10px;font-family:var(--font);width:100%;}.react-calendar__tile--active{background:var(--navy)!important;color:#fff!important;border-radius:6px}.react-calendar__tile:hover{background:rgba(31,49,114,0.08);border-radius:6px}.react-calendar__navigation button{font-weight:600;color:var(--navy)}.react-calendar__tile--now{background:rgba(201,146,10,0.12);border-radius:6px}`}</style>
                  <Calendar
                    onChange={setDate}
                    value={date}
                    tileDisabled={disableDate}
                    minDate={new Date()}
                  />
                </div>

                {/* Time slots */}
                <div>
                  <p
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: "var(--navy)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {date
                      ? `Available Times — ${date.toDateString()}`
                      : "Select a date first"}
                  </p>
                  {date ? (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {TIME_SLOTS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeSlot(t)}
                          style={{
                            padding: "0.75rem",
                            borderRadius: 8,
                            cursor: "pointer",
                            border: `2px solid ${timeSlot === t ? "var(--navy)" : "var(--grey-200)"}`,
                            background: timeSlot === t ? "var(--navy)" : "#fff",
                            color: timeSlot === t ? "#fff" : "var(--navy)",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                            transition: "all 0.15s",
                          }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: "2rem",
                        background: "var(--grey-50)",
                        borderRadius: 8,
                        textAlign: "center",
                        color: "var(--grey-400)",
                        fontSize: "0.875rem",
                      }}
                    >
                      Please select a date on the calendar to see available time
                      slots.
                    </div>
                  )}

                  {/* Location */}
                  <div style={{ marginTop: "1.5rem" }}>
                    <p
                      style={{
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        color: "var(--navy)",
                        marginBottom: "0.6rem",
                      }}
                    >
                      Location
                    </p>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        border: "1px solid var(--grey-200)",
                        borderRadius: 8,
                        fontSize: "0.875rem",
                        background: "#fff",
                        outline: "none",
                      }}
                    >
                      {LOCATIONS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
                <button
                  onClick={() => setStep(1)}
                  className="btn btn--outline"
                  style={{ flex: "0 0 auto" }}
                >
                  ← Back
                </button>
                <button
                  onClick={() => {
                    if (!date || !timeSlot) {
                      setError("Please choose a date and time.");
                      return;
                    }
                    setError("");
                    setStep(3);
                  }}
                  className="btn btn--primary btn--lg"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: Contact Details ── */}
          {step === 3 && (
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
                Your Contact Details
              </h2>

              {/* Summary bar */}
              <div
                style={{
                  background: "rgba(31,49,114,0.05)",
                  borderRadius: 8,
                  padding: "1rem 1.25rem",
                  marginBottom: "2rem",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1.25rem",
                }}
              >
                <span style={{ fontSize: "0.82rem", color: "var(--navy)" }}>
                  📋 <strong>{selectedService?.label}</strong>
                </span>
                <span style={{ fontSize: "0.82rem", color: "var(--navy)" }}>
                  📅 <strong>{date?.toDateString()}</strong>
                </span>
                <span style={{ fontSize: "0.82rem", color: "var(--navy)" }}>
                  🕐 <strong>{timeSlot}</strong>
                </span>
                <span style={{ fontSize: "0.82rem", color: "var(--navy)" }}>
                  📍 <strong>{location.split("—")[0].trim()}</strong>
                </span>
              </div>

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
                    k: "name",
                    label: "Full Name *",
                    type: "text",
                    placeholder: "Emeka Okonkwo",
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
                    label: "Phone Number *",
                    type: "tel",
                    placeholder: "+234 ...",
                    required: true,
                  },
                  {
                    k: "company",
                    label: "Company Name",
                    type: "text",
                    placeholder: "Your Organisation",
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
                  Additional Notes
                </span>
                <textarea
                  rows={3}
                  placeholder="Any specific requirements, vehicle model, equipment details, etc."
                  value={form.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  style={{
                    padding: "0.75rem",
                    border: "1px solid var(--grey-200)",
                    borderRadius: 6,
                    fontSize: "0.9rem",
                    resize: "vertical",
                    fontFamily: "inherit",
                    outline: "none",
                  }}
                />
              </label>

              <div style={{ display: "flex", gap: "1rem" }}>
                <button
                  onClick={() => setStep(2)}
                  className="btn btn--outline"
                  style={{ flex: "0 0 auto" }}
                >
                  ← Back
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={sending}
                  className="btn btn--primary btn--lg"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  {sending ? "Confirming..." : "Confirm Booking →"}
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 4: Confirmation ── */}
          {step === 4 && booking && (
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "2.5rem",
                border: "1px solid var(--grey-200)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: "rgba(46,125,50,0.1)",
                  margin: "0 auto 1.25rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2.25rem",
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
                Booking Confirmed!
              </h2>
              <p style={{ color: "var(--grey-500)", marginBottom: "2rem" }}>
                A confirmation email has been sent to{" "}
                <strong>{form.email}</strong>.
              </p>

              <div
                style={{
                  background: "var(--grey-50)",
                  borderRadius: 8,
                  padding: "1.5rem",
                  textAlign: "left",
                  marginBottom: "2rem",
                }}
              >
                <p
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    color: "var(--gold)",
                    marginBottom: "1rem",
                  }}
                >
                  Booking Summary
                </p>
                {[
                  ["Booking ID", booking.id],
                  ["Service", booking.service],
                  ["Business Unit", booking.unit],
                  ["Date", booking.date],
                  ["Time", booking.time],
                  ["Location", booking.location],
                  ["Name", booking.name],
                  ["Phone", booking.phone],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "0.5rem 0",
                      borderBottom: "1px solid var(--grey-200)",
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
              </div>

              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--grey-400)",
                  marginBottom: "2rem",
                }}
              >
                Please arrive 10 minutes early. For rescheduling, call{" "}
                <a
                  href="tel:+2348093936657"
                  style={{ color: "var(--navy)", fontWeight: 600 }}
                >
                  +234 809 393 6657
                </a>
                .
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                <button
                  onClick={() => window.print()}
                  className="btn btn--primary"
                >
                  🖨 Print Confirmation
                </button>
                <Link to="/" className="btn btn--outline">
                  ← Back to Home
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
