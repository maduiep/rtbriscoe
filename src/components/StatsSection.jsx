import { useEffect, useRef, useState } from "react";

/* Real RT Briscoe data from their archived website */
const STATS = [
  {
    num: 67,
    suffix: "+",
    label: "Years of Excellence",
    desc: "Established as a trading business since 1957.",
  },
  {
    num: 4,
    suffix: "",
    label: "Business Units",
    desc: "Motors, MHE, Elgi & Properties.",
  },
  {
    num: 400,
    suffix: "K+",
    label: "Customers Served",
    desc: "Customer-first philosophy since inception.",
  },
  {
    num: 100,
    suffix: "+",
    label: "Capital Goods Delivered",
    desc: "To customers with high satisfaction levels.",
  },
  {
    num: 250,
    suffix: "+",
    label: "Employees",
    desc: "Competent team building a diversified company.",
  },
  {
    num: 70,
    suffix: "+",
    label: "Countries (ELGi)",
    desc: "ELGi compressors trusted in 70+ countries.",
  },
];

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1800;
          const step = Math.ceil(target / (duration / 16));
          const timer = setInterval(() => {
            start = Math.min(start + step, target);
            setCount(start);
            if (start >= target) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.4 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section
      className="section--sm"
      style={{
        background: "var(--navy)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.04,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ textAlign: "left", marginBottom: "3rem" }}>
          <span className="sec-tag sec-tag--white">By the Numbers</span>
          <h2 className="sec-title sec-title--white">RT Briscoe at a Glance</h2>
          <div className="divider divider--white" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
          }}
        >
          {STATS.map(({ num, suffix, label, desc }, i) => (
            <div
              key={label}
              style={{
                padding: "2rem 1.5rem",
                textAlign: "left",
                borderRadius: "8px",
                transition: "all 0.2s ease-in-out",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                }}
              >
                <Counter target={num} suffix={suffix} />
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--gold)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "0.4rem",
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.6,
                }}
              >
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
