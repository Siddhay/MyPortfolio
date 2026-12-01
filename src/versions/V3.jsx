// VERSION 3 — "Cold Start": boot animation, frosted glass everywhere, coolant flowing across the whole page
import React, { useState, useEffect, useRef, useId } from "react";

/* ================================================================== */
/*  Palette                                                            */
/* ================================================================== */

const C = {
  bg: "#020B10",
  ice: "#EEF8FB",
  iceDim: "#B3CCD5",
  iceFaint: "#6E8E9A",
  line: "rgba(220, 245, 252, 0.18)",
  cold: "#5FE1F2",
  coldHi: "#B5F6FF",
  coldDeep: "#127F96",
  warm: "#FF8A4C",
  warmHi: "#FFC48A",
  pass: "#7CF0B4",
};

const EMAIL = "siddhaywork74@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/siddhay";
// Drop a PDF into /public and set its path here to show the resume button.
const RESUME_URL = "";

const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.7 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const DROPLETS = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='140'><g fill='rgba(255,255,255,0.05)' stroke='rgba(255,255,255,0.22)' stroke-width='0.6'><circle cx='14' cy='18' r='3.2'/><circle cx='52' cy='9' r='1.6'/><circle cx='88' cy='30' r='4.4'/><circle cx='128' cy='14' r='2.2'/><circle cx='160' cy='44' r='3'/><circle cx='30' cy='62' r='1.8'/><circle cx='70' cy='86' r='2.6'/><circle cx='112' cy='70' r='1.4'/><circle cx='148' cy='104' r='3.6'/><circle cx='20' cy='118' r='2.4'/><circle cx='96' cy='126' r='1.7'/></g><g fill='rgba(255,255,255,0.55)'><circle cx='13' cy='16.6' r='0.8'/><circle cx='86.8' cy='28.2' r='1.1'/><circle cx='159' cy='42.6' r='0.7'/><circle cx='146.8' cy='102.2' r='0.9'/></g></svg>")`;

/* ================================================================== */
/*  Content                                                            */
/* ================================================================== */

const STATS = [
  { v: "~120", l: "racks a week", level: 56 },
  { v: "23", l: "8Ds closed", level: 44 },
  { v: "$520K", l: "damages saved", level: 60 },
  { v: "75→40", l: "days RMA turnaround", level: 38 },
  { v: "+16%", l: "yield in 5 months", level: 50 },
  { v: "9", l: "AOI stations", level: 34 },
];

const JOBS = [
  {
    role: "Manufacturing Quality Engineer",
    company: "Quanta Manufacturing Nashville",
    dates: "Nov 2025 — Present",
    place: "Nashville, TN",
    lead: "Google AI & cloud infrastructure programs — air- and liquid-cooled servers and racks.",
    bullets: [
      "Own process quality through NPI, DVT and PVT at ~120 racks a week, and drive the line's key quality KPIs.",
      "Led cross-functional PFMEA reviews that surfaced 22+ failure modes, including safety-critical risks; validated capability with SPC and MSA and built Control Plans, process flows and station-level detection controls before ramp.",
      "Built QMN-Google's first RMA workflow from scratch — intake, triage, repair and closure — cutting average turnaround from 75 to 40 days.",
      "Closed 23 8Ds through RCCA with NVIDIA, Google and vendor teams using 5-Why and Fishbone, reducing recurring defects and production escapes.",
      "Saved $520K in CBC damages with a post-incident inspection and repair process that recovered 80% of the CBCs at fault.",
      "Improved yields by 16% in 5 months from daily FPY and repair-yield tracking; deployed AOI poka-yoke vision across 9 stations; set skip-lot incoming criteria benchmarked to IPC-A-610 under ISO 9001.",
    ],
  },
  {
    role: "Supply Chain Analyst",
    company: "ImEx Cargo LLC",
    dates: "Co-op Sep 2024 — Apr 2025 · Analyst Sep — Nov 2025",
    place: "Boston, MA",
    lead: "Supplier performance, KPI visibility and quality SOPs.",
    bullets: [
      "Built real-time Power BI dashboards from ERP and CRM data tracking on-time delivery, PO compliance, lead-time variance and cost savings.",
      "Wrote supplier scorecards and incoming material quality SOPs that standardized supplier evaluation and vendor audits.",
      "Piloted RCA and CAPA on supply chain failures and inventory discrepancies using SQL, Tableau, 5-Why and transaction-level audit trails.",
    ],
  },
  { role: "Graduate Teaching Assistant", company: "Northeastern University", dates: "2024 — 2025", place: "Boston, MA", lead: "Engineering Project Management.", bullets: [] },
  { role: "Supply Chain Coordinator", company: "Northeastern University", dates: "Dec 2023 — May 2024", place: "Boston, MA", lead: "", bullets: [] },
  { role: "Junior Quality Engineer", company: "Gruhshobha Industries", dates: "May 2020 — Aug 2021", place: "", lead: "", bullets: [] },
];

const FIXES = [
  { where: "QMN × Google", title: "An RMA process, from nothing", symptom: "The program had no RMA workflow, so returned units sat for months.", fix: "Designed intake, triage, repair and closure controls end to end.", result: "75 → 40", unit: "days average turnaround" },
  { where: "QMN × Amphenol × Google", title: "Busbar cable pinching", symptom: "A pinched busbar cable was causing thermal events in racks.", fix: "Contained it with the supplier and customer, then validated the fix through DOEs and assembly trials.", result: "8D", unit: "closed, fix validated" },
  { where: "QMN — test rack", title: "Post-incident CBC recovery", symptom: "An incident on the test rack left CBCs at fault.", fix: "Set up a post-incident inspection process and a repair process that recovered 80% of them.", result: "$520K", unit: "in damages saved" },
  { where: "QMN — assembly stations", title: "PFMEA before ramp", symptom: "Station-level risks, some safety-critical, had to be found before volume arrived.", fix: "Cross-functional PFMEA, SPC and MSA, turned into Control Plans and detection controls.", result: "22+", unit: "failure modes surfaced" },
  { where: "QMN — production line", title: "Yield recovery", symptom: "Recurring failure modes were dragging FPY and repair yield.", fix: "Daily FPY, cumulative FPY and repair-yield tracking feeding straight into corrective actions.", result: "+16%", unit: "yield in 5 months" },
  { where: "QMN — 9 stations", title: "AOI poka-yoke", symptom: "Defect detection leaned on manual inspection.", fix: "Deployed automated optical inspection vision systems as poka-yoke gates.", result: "9", unit: "stations automated" },
  { where: "QMN — incoming QA", title: "Skip-lot, backed by data", symptom: "Incoming inspection effort wasn't tied to where the risk was.", fix: "Benchmarked criteria to IPC-A-610 and prior program data; set skip-lot rules from a 5-week trend.", result: "IPC-A-610", unit: "benchmarked, under ISO 9001" },
  { where: "ImEx Cargo — Boston", title: "Supplier visibility", symptom: "Supplier performance was buried across ERP and CRM data.", fix: "Real-time Power BI dashboards, supplier scorecards and incoming material SOPs.", result: "5+", unit: "KPIs tracked live" },
];

const GATES = [
  { k: "NPI", tools: ["Process flows", "PFMEA"] },
  { k: "DVT", tools: ["DOE", "MSA · Gage R&R"] },
  { k: "PVT", tools: ["SPC", "Control Plans"] },
  { k: "Ramp", tools: ["FPY tracking", "AOI poka-yoke"] },
  { k: "Sustain", tools: ["8D · RCCA", "RMA"] },
];

const PRINCIPLES = [
  { q: "PFMEA before ramp.", a: "A failure mode is cheapest to remove on paper, before it's built into a hundred racks a week." },
  { q: "MSA before SPC.", a: "A capability number means nothing if the gauge behind it can't be trusted." },
  { q: "Contain first, then fix.", a: "Containment protects the customer today; a verified root cause is what stops the repeat." },
  { q: "Poka-yoke over more inspectors.", a: "People tire by the end of a shift. A vision gate checks every unit the same way." },
  { q: "Inspect where the risk is.", a: "When the data shows a part is stable, inspection hours belong somewhere else." },
];

const SKILLS = [
  { label: "Quality systems", items: ["8D · RCCA · CAPA", "PFMEA", "Control Plans", "SPC · MSA · Gage R&R", "QMS · ISO 9001", "IPC-A-610 · FAI"] },
  { label: "Manufacturing", items: ["NPI · DVT · PVT", "Server & rack assembly", "Liquid-cooled racks", "ICT / FCT test", "Failure analysis · RMA", "ESD · CMM · GD&T"] },
  { label: "Lean & CI", items: ["Lean Six Sigma", "5-Why · Fishbone", "DOE", "5S · VSM", "Time study", "Gemba walks"] },
  { label: "Data & tools", items: ["Power BI", "SQL · Tableau", "Minitab · Excel", "AutoCAD · SolidWorks", "Ansys · Fusion 360"] },
];

const CERTS = [
  { name: "8D and Root Cause Analysis", by: "Six Sigma · Mar 2026" },
  { name: "Graduate Certificate in Lean Six Sigma", by: "LAI Lean · Dec 2024" },
  { name: "Supply Chain Foundations", by: "LinkedIn Learning" },
];

const NAV = [
  ["experience", "Experience"],
  ["fixes", "Fixes"],
  ["approach", "Approach"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

/* ================================================================== */
/*  Helpers                                                            */
/* ================================================================== */

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function wavePath(w, h, amp, len, base) {
  let d = `M0 ${base}`;
  for (let x = 0; x <= w; x += 8) d += ` L${x} ${(base + amp * Math.sin((x / len) * Math.PI * 2)).toFixed(2)}`;
  return `${d} L${w} ${h} L0 ${h} Z`;
}

function useInView(threshold = 0.2, rootMargin = "0px") {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold, rootMargin]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = "", style }) {
  const [ref, inView] = useInView(0.12);
  return (
    <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

function Glass({ children, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag className={`glass ${className}`} {...rest}>
      <span className="glass-frost" aria-hidden="true" />
      <span className="glass-sheen" aria-hidden="true" />
      <div className="glass-body">{children}</div>
    </Tag>
  );
}

/* ================================================================== */
/*  Liquid-filled text                                                 */
/* ================================================================== */

const LT_WAVE_A = wavePath(1600, 420, 9, 250, 0);
const LT_WAVE_B = wavePath(1600, 420, 6, 180, 4);
const LT_TOP = 30;
const LT_BASE = 186;

function LiquidText({ text, level = 0.5, duration = 2.2, outline = true, className = "", label }) {
  const raw = useId();
  const id = `lt${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const surfaceY = LT_BASE - level * (LT_BASE - LT_TOP);
  return (
    <svg viewBox="0 0 1000 210" className={`liquid-text ${className}`} role="img" aria-label={label || text}>
      <defs>
        <clipPath id={`${id}c`}>
          <text x="500" y={LT_BASE} textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" className="lt-glyphs">
            {text}
          </text>
        </clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.coldHi} />
          <stop offset="0.35" stopColor={C.cold} />
          <stop offset="1" stopColor={C.coldDeep} />
        </linearGradient>
      </defs>
      <text x="500" y={LT_BASE} textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" className="lt-glyphs" fill="rgba(238,248,251,0.06)">
        {text}
      </text>
      <g clipPath={`url(#${id}c)`}>
        <rect x="0" y="0" width="1000" height="210" fill="rgba(238,248,251,0.07)" />
        <g className="lt-level" style={{ transform: `translateY(${surfaceY}px)`, transitionDuration: `${duration}s` }}>
          <path d={LT_WAVE_B} fill={C.coldDeep} opacity="0.55" className="lt-wave lt-wave-b" />
          <path d={LT_WAVE_A} fill={`url(#${id}g)`} className="lt-wave lt-wave-a" />
          {[90, 230, 380, 520, 660, 790, 930].map((x, i) => (
            <circle key={x} cx={x} cy="150" r={3 + (i % 3)} fill="rgba(255,255,255,0.75)" className="lt-bubble" style={{ animationDelay: `${(i * 0.7) % 3.5}s`, animationDuration: `${3 + (i % 3)}s` }} />
          ))}
        </g>
      </g>
      {outline && (
        <text x="500" y={LT_BASE} textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" className="lt-glyphs" fill="none" stroke="rgba(238,248,251,0.6)" strokeWidth="1.6">
          {text}
        </text>
      )}
    </svg>
  );
}

/* ================================================================== */
/*  Boot sequence                                                      */
/* ================================================================== */

const BOOT_STEPS = [
  { at: 500, text: "Pump primed" },
  { at: 1200, text: "Loop sealed · leak test pass" },
  { at: 1900, text: "Quick-disconnects seated" },
  { at: 2500, text: "Coolant at target · line ready" },
];

function BootSequence({ onDone }) {
  const [phase, setPhase] = useState("pipes");
  const [level, setLevel] = useState(-0.05);
  const [temp, setTemp] = useState(82);
  const [step, setStep] = useState(0);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setPhase("out");
    setTimeout(onDone, 750);
  };

  useEffect(() => {
    const timers = [
      setTimeout(() => {
        setPhase("fill");
        setLevel(1.12);
      }, 450),
      ...BOOT_STEPS.map((s, i) => setTimeout(() => setStep(i + 1), s.at)),
      setTimeout(() => setPhase("frost"), 3000),
      setTimeout(finish, 3700),
    ];
    let raf = 0;
    const start = performance.now() + 450;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / 2300));
      const e = 1 - Math.pow(1 - p, 3);
      setTemp(Math.round(82 - e * 58));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const p = (82 - temp) / 58;
  const tempColor = `rgb(${Math.round(255 + (95 - 255) * p)}, ${Math.round(138 + (225 - 138) * p)}, ${Math.round(76 + (242 - 76) * p)})`;

  return (
    <div className={`boot phase-${phase}`} role="dialog" aria-label="Intro animation">
      <svg className="boot-pipes" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bootL" x1="0" x2="1">
            <stop offset="0" stopColor={C.cold} stopOpacity="0" />
            <stop offset="1" stopColor={C.cold} />
          </linearGradient>
          <linearGradient id="bootR" x1="1" x2="0">
            <stop offset="0" stopColor={C.warm} stopOpacity="0" />
            <stop offset="1" stopColor={C.warm} />
          </linearGradient>
        </defs>
        <path d="M-20 300 C 300 300, 300 450, 560 450" className="boot-pipe" stroke="url(#bootL)" />
        <path d="M-20 640 C 360 640, 280 470, 560 470" className="boot-pipe" stroke="url(#bootL)" style={{ animationDelay: "0.12s" }} />
        <path d="M1460 260 C 1140 260, 1160 450, 880 450" className="boot-pipe" stroke="url(#bootR)" style={{ animationDelay: "0.06s" }} />
        <path d="M1460 680 C 1080 680, 1180 470, 880 470" className="boot-pipe" stroke="url(#bootR)" style={{ animationDelay: "0.18s" }} />
      </svg>

      <div className="boot-center">
        <div className="boot-kicker">Cold start</div>
        <LiquidText text="SIDDHAY" level={level} duration={2.3} className="boot-name" label="Siddhay" />
        <div className="boot-readout">
          <div className="boot-temp" style={{ color: tempColor }}>
            {temp}
            <span>°C</span>
          </div>
          <div className="boot-steps">
            {BOOT_STEPS.map((s, i) => (
              <div key={s.text} className={`boot-step ${i < step ? "on" : ""}`}>
                <span className="boot-check">✓</span> {s.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="boot-frost" aria-hidden="true">
        <div className="boot-frost-grain" />
      </div>

      <button className="boot-skip" onClick={finish}>
        Skip intro
      </button>
    </div>
  );
}

/* ================================================================== */
/*  Background: coolant network behind everything                      */
/* ================================================================== */

const NETWORK = [
  { d: "M-80 150 C 300 150, 380 430, 720 430 S 1150 190, 1520 260", hot: false, w: 12 },
  { d: "M-80 720 C 260 720, 420 560, 700 600 S 1100 830, 1520 720", hot: true, w: 10 },
  { d: "M210 -80 C 210 250, 430 300, 460 520 S 380 860, 520 980", hot: false, w: 9 },
  { d: "M1230 -80 C 1190 230, 980 300, 1000 520 S 1250 820, 1180 980", hot: true, w: 11 },
  { d: "M-80 470 C 380 470, 600 110, 900 130 S 1300 420, 1520 440", hot: false, w: 7 },
];

function CoolantBackground() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--scroll", String(window.scrollY));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="coolant-bg" aria-hidden="true">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="blob b4" />
      <svg className="network" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="netCold" x1="0" x2="1">
            <stop offset="0" stopColor={C.coldDeep} />
            <stop offset="0.5" stopColor={C.cold} />
            <stop offset="1" stopColor={C.coldHi} />
          </linearGradient>
          <linearGradient id="netHot" x1="0" x2="1">
            <stop offset="0" stopColor={C.cold} />
            <stop offset="0.55" stopColor={C.warmHi} />
            <stop offset="1" stopColor={C.warm} />
          </linearGradient>
        </defs>
        {NETWORK.map((p, i) => (
          <g key={i}>
            <path d={p.d} className="net-tube" strokeWidth={p.w * 2.6} />
            <path d={p.d} className="net-liquid" stroke={`url(#${p.hot ? "netHot" : "netCold"})`} strokeWidth={p.w} />
            <path d={p.d} className="net-flow" strokeWidth={p.w * 0.45} style={{ animationDuration: `${2.4 + i * 0.4}s` }} />
            {[0, 1, 2].map((b) => (
              <circle key={b} r={p.w * 0.32 + b * 0.6} fill="rgba(255,255,255,0.8)">
                <animateMotion dur={`${7 + i * 1.3}s`} begin={`${b * 2.4 + i * 0.5}s`} repeatCount="indefinite" path={p.d} />
              </circle>
            ))}
          </g>
        ))}
      </svg>
      <div className="bg-grain" />
    </div>
  );
}

function CursorLight() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e) => {
      el.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
      el.style.opacity = "1";
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="cursor-light" aria-hidden="true" />;
}

function CoolantGauge() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty("--level", String(max > 0 ? window.scrollY / max : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="gauge" aria-hidden="true">
      <div className="gauge-label">Coolant</div>
      <div className="gauge-tube">
        <div className="gauge-liquid">
          <span className="gauge-bubble" />
          <span className="gauge-bubble" style={{ animationDelay: "1.2s", left: "60%" }} />
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Section pieces                                                     */
/* ================================================================== */

const TANK_WAVE = wavePath(400, 24, 4, 100, 10);

function Tank({ s, i }) {
  const [ref, inView] = useInView(0.3);
  return (
    <div ref={ref} className="tank">
      <span className="glass-frost" aria-hidden="true" />
      <div className="tank-liquid" style={{ height: inView ? `${s.level}%` : "0%", transitionDelay: `${i * 120}ms` }}>
        <svg className="tank-wave" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
          <path d={TANK_WAVE} />
        </svg>
        {[18, 42, 66, 84].map((l, b) => (
          <span key={l} className="tank-bubble" style={{ left: `${l}%`, animationDelay: `${(b * 0.9 + i * 0.3) % 3.2}s` }} />
        ))}
      </div>
      <div className="tank-text">
        <div className="tank-v">{s.v}</div>
        <div className="tank-l">{s.l}</div>
      </div>
      <div className="tank-ticks" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((t) => (
          <span key={t} />
        ))}
      </div>
    </div>
  );
}

function GlassPipe({ hot = false }) {
  return (
    <div className={`glass-pipe ${hot ? "hot" : ""}`} aria-hidden="true">
      <span className="glass-pipe-flow" />
      {[0, 1, 2, 3].map((b) => (
        <span key={b} className="glass-pipe-bubble" style={{ animationDelay: `${b * 1.6}s` }} />
      ))}
    </div>
  );
}

function SectionHead({ kicker, title, sub }) {
  return (
    <Reveal className="head">
      <div className="kicker">{kicker}</div>
      <h2 className="h2">{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </Reveal>
  );
}

function CareerTube() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.62 - b.top) / b.height));
      el.style.setProperty("--fill", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="career">
      <div className="career-tube" aria-hidden="true">
        <div className="career-liquid">
          {[0, 1, 2, 3, 4].map((b) => (
            <span key={b} className="career-bubble" style={{ animationDelay: `${b * 0.8}s`, left: `${20 + (b % 3) * 25}%` }} />
          ))}
        </div>
      </div>
      {JOBS.map((j) => (
        <Job key={j.role + j.dates} job={j} />
      ))}
    </div>
  );
}

function Job({ job }) {
  const [ref, cooled] = useInView(0, "0px 0px -38% 0px");
  const major = job.bullets.length > 0;
  return (
    <div ref={ref} className={`job ${cooled ? "cooled" : ""}`}>
      <span className="fitting" aria-hidden="true" />
      <Glass className={`job-card ${major ? "" : "minor"}`}>
        <div className="job-meta">
          <span>{job.dates}</span>
          {job.place && <span>{job.place}</span>}
        </div>
        <h3 className="job-role">{job.role}</h3>
        <div className="job-co">{job.company}</div>
        {job.lead && <p className="job-lead">{job.lead}</p>}
        {major && (
          <ul className="job-list">
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
      </Glass>
    </div>
  );
}

const FIX_WAVE = wavePath(400, 30, 5, 100, 12);

function FixCard({ f, i }) {
  return (
    <Glass className="fix" tabIndex={0}>
      <div className="fix-liquid" aria-hidden="true">
        <svg className="fix-wave" viewBox="0 0 400 30" preserveAspectRatio="none">
          <path d={FIX_WAVE} />
        </svg>
      </div>
      <div className="fix-inner">
        <div className="fix-top">
          <span>{String(i + 1).padStart(2, "0")}</span>
          <span>{f.where}</span>
        </div>
        <h3 className="fix-title">{f.title}</h3>
        <div className="fix-row">
          <span className="tag hot">Symptom</span>
          <p>{f.symptom}</p>
        </div>
        <div className="fix-row">
          <span className="tag cold">Fix</span>
          <p>{f.fix}</p>
        </div>
        <div className="fix-result">
          <span className="fix-num">{f.result}</span>
          <span className="fix-unit">{f.unit}</span>
        </div>
      </div>
    </Glass>
  );
}

function Manifold() {
  const [ref, inView] = useInView(0.35);
  return (
    <div ref={ref} className={`manifold ${inView ? "open" : ""}`}>
      <div className="manifold-pipe" aria-hidden="true">
        <span className="manifold-flow" />
        {[0, 1, 2, 3, 4].map((b) => (
          <span key={b} className="manifold-bubble" style={{ animationDelay: `${b * 0.9}s` }} />
        ))}
      </div>
      {GATES.map((g, i) => (
        <div key={g.k} className="gate">
          <div className="valve" style={{ transitionDelay: `${0.3 + i * 0.25}s` }}>
            <span className="glass-frost" aria-hidden="true" />
            <span className="valve-lever" style={{ transitionDelay: `${0.3 + i * 0.25}s` }} />
            <span className="valve-hub" />
          </div>
          <div className="gate-k">
            <span>0{i + 1}</span> {g.k}
          </div>
          <div className="gate-tools">
            {g.tools.map((t) => (
              <div key={t}>{t}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ================================================================== */
/*  Page                                                               */
/* ================================================================== */

export default function PortfolioV3() {
  const [booted, setBooted] = useState(() => prefersReducedMotion());
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    document.body.style.overflow = booted ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [booted]);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="v3">
      <style>{CSS}</style>
      <CoolantBackground />
      <CursorLight />
      {!booted && <BootSequence onDone={() => setBooted(true)} />}

      <div className={`content ${booted ? "live" : "booting"}`}>
        <CoolantGauge />

        <nav className={`nav ${solid ? "solid" : ""}`}>
          <a href="#top" className="brand">
            <span className="brand-drop" aria-hidden="true" />
            Siddhay
          </a>
          <div className="nav-links">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <a className="btn btn-cold btn-sm" href={RESUME_URL || `mailto:${EMAIL}`} {...(RESUME_URL ? { target: "_blank", rel: "noreferrer" } : {})}>
            {RESUME_URL ? "Resume" : "Email"}
          </a>
        </nav>

        {/* HERO */}
        <header id="top" className="wrap hero">
          <Glass className="hero-glass">
            <div className="hero-chips">
              <span className="chip">
                <span className="led" /> Manufacturing Quality Engineer
              </span>
              <span className="chip">Quanta Manufacturing Nashville</span>
              <span className="chip">Google AI & cloud programs</span>
            </div>

            <h1 className="hero-name">
              <LiquidText text="SIDDHAY" level={booted ? 0.58 : 0} duration={2.4} label="Siddhay" />
              <LiquidText text="DESHMUKH" level={booted ? 0.4 : 0} duration={2.8} label="Deshmukh" />
            </h1>

            <div className="hero-bottom">
              <p className="hero-line">
                I keep AI racks <em>cool</em>, clean and defect-free — owning process quality from NPI through DVT, PVT and
                ramp for air- and liquid-cooled server racks at ~120 a week.
              </p>
              <div className="hero-cta">
                <a className="btn btn-cold" href="#fixes">
                  See the fixes
                </a>
                <a className="btn btn-glass" href="#contact">
                  Contact
                </a>
              </div>
            </div>

            <div className="hero-status">
              <span>
                <i style={{ background: C.cold }} /> Supply
              </span>
              <span>
                <i style={{ background: C.warm }} /> Return
              </span>
              <span>
                <i style={{ background: C.pass }} /> Loop sealed · leak test pass
              </span>
            </div>
          </Glass>
        </header>

        {/* STATS AS TANKS */}
        <section className="wrap" style={{ paddingTop: 30 }}>
          <div className="tanks">
            {STATS.map((s, i) => (
              <Tank key={s.l} s={s} i={i} />
            ))}
          </div>
        </section>

        <div className="wrap pipe-wrap">
          <GlassPipe />
        </div>

        {/* ABOUT */}
        <section id="about" className="wrap section">
          <Glass className="about">
            <div className="about-grid">
              <div>
                <div className="kicker">About</div>
                <h2 className="h2">Quality is designed into the line, not inspected in at the end.</h2>
              </div>
              <div>
                <p className="body">
                  Built GB200, building GB300. My days move between PFMEA reviews on the floor, 8D investigations with NVIDIA,
                  Google and suppliers, and the daily FPY numbers that tell me where to look next.
                </p>
                <p className="body">
                  Before Quanta I worked on the supply side in Boston, building supplier KPI dashboards and quality SOPs. I
                  trained in electronics and telecommunication, so I'm at home going from a failing board back to the process
                  that built it.
                </p>
              </div>
            </div>
          </Glass>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="wrap section">
          <SectionHead kicker="Experience" title="The loop so far." sub="Scroll down and the coolant follows the career line." />
          <CareerTube />
        </section>

        <div className="wrap pipe-wrap">
          <GlassPipe hot />
        </div>

        {/* FIXES */}
        <section id="fixes" className="wrap section">
          <SectionHead kicker="Fixes" title="Problems that ran hot, and how they cooled down." sub="Hover a card to flood it with coolant." />
          <div className="fixes">
            {FIXES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 90}>
                <FixCard f={f} i={i} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* APPROACH */}
        <section id="approach" className="wrap section">
          <SectionHead kicker="Approach" title="Same loop, every program." sub="Each gate opens only when its controls are in place." />
          <Reveal>
            <Glass className="manifold-glass">
              <Manifold />
            </Glass>
          </Reveal>
          <Reveal>
            <Glass className="principles">
              {PRINCIPLES.map((p) => (
                <div key={p.q} className="principle">
                  <div className="principle-q">{p.q}</div>
                  <div className="principle-a">{p.a}</div>
                </div>
              ))}
            </Glass>
          </Reveal>
        </section>

        {/* SKILLS */}
        <section id="skills" className="wrap section">
          <SectionHead kicker="Skills & credentials" title="The toolkit." />
          <div className="skills">
            {SKILLS.map((g, i) => (
              <Reveal key={g.label} delay={i * 80}>
                <Glass className="panel">
                  <div className="panel-title">{g.label}</div>
                  {g.items.map((it) => (
                    <div key={it} className="panel-item">
                      {it}
                    </div>
                  ))}
                  <div className="panel-pool" aria-hidden="true">
                    <svg viewBox="0 0 400 24" preserveAspectRatio="none">
                      <path d={TANK_WAVE} />
                    </svg>
                  </div>
                </Glass>
              </Reveal>
            ))}
          </div>
          <div className="creds">
            <Reveal>
              <Glass className="panel">
                <div className="panel-title">Education</div>
                <div className="cred">
                  <div className="cred-name">MS, Engineering Management</div>
                  <div className="cred-by">Northeastern University · Aug 2025</div>
                  <div className="cred-by">Industrial Engineering & Supply Chain Management</div>
                </div>
                <div className="cred">
                  <div className="cred-name">BE, Electronics & Telecommunication</div>
                  <div className="cred-by">University of Mumbai · May 2023</div>
                </div>
              </Glass>
            </Reveal>
            <Reveal delay={100}>
              <Glass className="panel">
                <div className="panel-title">Certifications & honors</div>
                {CERTS.map((c) => (
                  <div key={c.name} className="cred">
                    <div className="cred-name">
                      <span style={{ color: C.pass }}>✓</span> {c.name}
                    </div>
                    <div className="cred-by">{c.by}</div>
                  </div>
                ))}
                <div className="cred">
                  <div className="cred-name">
                    <span style={{ color: C.warm }}>★</span> Accident Alarm System
                  </div>
                  <div className="cred-by">Honor / award</div>
                </div>
              </Glass>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="wrap section">
          <Glass className="contact">
            <div className="kicker" style={{ justifyContent: "center" }}>
              Contact
            </div>
            <ContactTitle />
            <p className="sub" style={{ margin: "0 auto 30px", textAlign: "center" }}>
              Open to manufacturing quality, NPI and supplier quality roles, and to hard root-cause problems in hardware.
            </p>
            <a className="contact-mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <div className="hero-cta" style={{ justifyContent: "center", marginTop: 26 }}>
              <a className="btn btn-cold" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              {RESUME_URL && (
                <a className="btn btn-glass" href={RESUME_URL} target="_blank" rel="noreferrer">
                  Resume ↗
                </a>
              )}
            </div>
          </Glass>
        </section>

        <footer className="wrap footer">
          <span>© 2026 Siddhay Deshmukh · Nashville, TN</span>
          <span>Supply in, return out.</span>
        </footer>
      </div>
    </div>
  );
}

function ContactTitle() {
  const [ref, inView] = useInView(0.4);
  return (
    <div ref={ref} className="contact-title">
      <LiquidText text="LET'S TALK" level={inView ? 0.62 : 0} duration={2.2} label="Let's talk" />
    </div>
  );
}

/* ================================================================== */
/*  Styles                                                             */
/* ================================================================== */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap');

@property --frost { syntax: '<percentage>'; inherits: false; initial-value: 100%; }

html { scroll-behavior: smooth; }
body { background: ${C.bg}; }
.v3 { position: relative; min-height: 100vh; color: ${C.ice}; font-family: 'Archivo', system-ui, sans-serif; background: ${C.bg}; overflow-x: hidden; }
.v3 ::selection { background: ${C.coldDeep}; color: #fff; }
.v3 a { color: inherit; }

/* ---------- background ---------- */
.coolant-bg { --scroll: 0; position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
.blob { position: absolute; border-radius: 50%; filter: blur(70px); opacity: 0.55; mix-blend-mode: screen; }
.b1 { width: 46vw; height: 46vw; left: -8vw; top: -10vw; background: radial-gradient(circle, ${C.coldDeep}, transparent 65%); animation: drift1 22s ease-in-out infinite alternate; }
.b2 { width: 40vw; height: 40vw; right: -10vw; top: 25vh; background: radial-gradient(circle, rgba(255,138,76,0.55), transparent 65%); animation: drift2 26s ease-in-out infinite alternate; opacity: 0.35; }
.b3 { width: 50vw; height: 50vw; left: 20vw; bottom: -20vw; background: radial-gradient(circle, ${C.cold}, transparent 62%); animation: drift3 30s ease-in-out infinite alternate; opacity: 0.32; }
.b4 { width: 30vw; height: 30vw; left: 45vw; top: 8vh; background: radial-gradient(circle, #2CB6D0, transparent 65%); animation: drift1 18s ease-in-out infinite alternate-reverse; opacity: 0.35; }
@keyframes drift1 { to { transform: translate(12vw, 10vh) scale(1.15); } }
@keyframes drift2 { to { transform: translate(-14vw, 18vh) scale(0.9); } }
@keyframes drift3 { to { transform: translate(-10vw, -14vh) scale(1.1); } }
.network { position: absolute; left: 0; top: -10vh; width: 100%; height: 120vh; transform: translateY(calc(var(--scroll) * -0.06px)); }
.net-tube { fill: none; stroke: rgba(200, 240, 250, 0.07); stroke-linecap: round; }
.net-liquid { fill: none; stroke-linecap: round; opacity: 0.75; filter: drop-shadow(0 0 10px rgba(95,225,242,0.5)); }
.net-flow { fill: none; stroke: rgba(255,255,255,0.75); stroke-linecap: round; stroke-dasharray: 2 26; animation: netflow 2.6s linear infinite; }
@keyframes netflow { to { stroke-dashoffset: -112; } }
.bg-grain { position: absolute; inset: 0; background-image: ${NOISE}; opacity: 0.06; }
.cursor-light { position: fixed; left: 0; top: 0; width: 600px; height: 600px; border-radius: 50%; pointer-events: none; z-index: 40; opacity: 0;
  background: radial-gradient(circle, rgba(181,246,255,0.16), rgba(95,225,242,0.06) 35%, transparent 65%); mix-blend-mode: screen; transition: opacity 0.4s; will-change: transform; }

/* ---------- frosted glass ---------- */
.glass {
  position: relative; display: block; border-radius: 34px; overflow: hidden; isolation: isolate;
  background: linear-gradient(140deg, rgba(255,255,255,0.13), rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.08));
  backdrop-filter: blur(26px) saturate(170%); -webkit-backdrop-filter: blur(26px) saturate(170%);
  border: 1px solid rgba(235, 250, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), inset 0 0 50px rgba(200,240,255,0.08), 0 30px 80px rgba(0, 4, 8, 0.45);
}
.glass-frost { position: absolute; inset: 0; z-index: 0; pointer-events: none; background-image: ${NOISE}, ${DROPLETS}; background-size: 200px, 180px 140px; opacity: 0.38; mix-blend-mode: soft-light; }
.glass-sheen { position: absolute; inset: -40%; z-index: 0; pointer-events: none; background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,0.14) 50%, transparent 58%); transform: translateX(-60%); transition: transform 1.2s ease; }
.glass:hover .glass-sheen { transform: translateX(60%); }
.glass-body { position: relative; z-index: 1; height: 100%; }

/* ---------- boot ---------- */
.boot { position: fixed; inset: 0; z-index: 100; background: radial-gradient(ellipse at 50% 50%, #062433 0%, #01070B 70%); display: flex; align-items: center; justify-content: center; overflow: hidden; transition: opacity 0.75s ease, transform 0.75s ease, filter 0.75s ease; }
.boot.phase-out { opacity: 0; transform: scale(1.12); filter: blur(10px); pointer-events: none; }
.boot-pipes { position: absolute; inset: 0; width: 100%; height: 100%; }
.boot-pipe { fill: none; stroke-width: 10; stroke-linecap: round; stroke-dasharray: 900; stroke-dashoffset: 900; animation: pipeIn 0.9s cubic-bezier(.6,0,.2,1) forwards; filter: drop-shadow(0 0 12px rgba(95,225,242,0.6)); }
@keyframes pipeIn { to { stroke-dashoffset: 0; } }
.boot-center { position: relative; width: min(860px, 88vw); text-align: center; }
.boot-kicker { font-stretch: 80%; font-weight: 700; font-size: 13px; letter-spacing: 0.5em; text-transform: uppercase; color: ${C.cold}; margin-bottom: 18px; opacity: 0; animation: fadeUp 0.6s ease 0.2s forwards; }
.boot-name { width: 100%; height: auto; display: block; filter: drop-shadow(0 0 30px rgba(95,225,242,0.35)); }
.boot-readout { display: flex; align-items: center; justify-content: center; gap: 36px; margin-top: 26px; flex-wrap: wrap; }
.boot-temp { font-stretch: 125%; font-weight: 800; font-size: clamp(48px, 8vw, 84px); line-height: 1; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; min-width: 2.6em; text-align: right; text-shadow: 0 0 30px currentColor; }
.boot-temp span { font-size: 0.4em; margin-left: 4px; letter-spacing: 0; }
.boot-steps { text-align: left; min-width: 260px; }
.boot-step { font-stretch: 85%; font-weight: 600; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: ${C.iceFaint}; padding: 4px 0; opacity: 0.25; transform: translateX(-8px); transition: all 0.45s ease; }
.boot-step.on { opacity: 1; transform: none; color: ${C.ice}; }
.boot-check { color: ${C.pass}; margin-right: 8px; opacity: 0; transition: opacity 0.3s; }
.boot-step.on .boot-check { opacity: 1; }
.boot-frost { position: absolute; inset: 0; --frost: 100%; pointer-events: none;
  backdrop-filter: blur(16px) saturate(140%) brightness(1.25); -webkit-backdrop-filter: blur(16px) saturate(140%) brightness(1.25);
  background: radial-gradient(ellipse at center, rgba(220,245,255,0.10), rgba(230,248,255,0.35));
  -webkit-mask-image: radial-gradient(circle at 50% 50%, transparent var(--frost), #000 calc(var(--frost) + 25%));
  mask-image: radial-gradient(circle at 50% 50%, transparent var(--frost), #000 calc(var(--frost) + 25%));
  opacity: 0; transition: --frost 0.8s ease, opacity 0.4s ease; }
.boot.phase-frost .boot-frost, .boot.phase-out .boot-frost { opacity: 1; --frost: -25%; }
.boot-frost-grain { position: absolute; inset: 0; background-image: ${NOISE}, ${DROPLETS}; background-size: 200px, 180px 140px; opacity: 0.8; mix-blend-mode: soft-light; }
.boot-skip { position: absolute; right: 24px; bottom: 24px; font: inherit; font-stretch: 85%; font-weight: 600; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: ${C.iceDim}; background: rgba(255,255,255,0.06); border: 1px solid ${C.line}; border-radius: 999px; padding: 10px 18px; cursor: pointer; backdrop-filter: blur(8px); }
.boot-skip:hover { color: ${C.ice}; border-color: ${C.cold}; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

.content { position: relative; z-index: 2; transition: opacity 1.1s ease, filter 1.1s ease, transform 1.1s ease; }
.content.booting { opacity: 0; filter: blur(24px); transform: scale(0.96); }
.content.live { opacity: 1; filter: none; transform: none; }

/* ---------- liquid text ---------- */
.liquid-text { width: 100%; height: auto; display: block; overflow: visible; }
.lt-glyphs { font-family: 'Archivo', system-ui, sans-serif; font-weight: 800; font-stretch: 125%; font-size: 200px; letter-spacing: -2px; }
.lt-level { transition-property: transform; transition-timing-function: cubic-bezier(.3,.7,.2,1); }
.lt-wave { animation: ltwave linear infinite; }
.lt-wave-a { animation-duration: 2.6s; }
.lt-wave-b { animation-duration: 3.8s; animation-direction: reverse; }
@keyframes ltwave { from { transform: translateX(0); } to { transform: translateX(-250px); } }
.lt-wave-b { animation-name: ltwaveb; }
@keyframes ltwaveb { from { transform: translateX(-180px); } to { transform: translateX(0); } }
.lt-bubble { animation: ltbubble linear infinite; opacity: 0; }
@keyframes ltbubble { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: 0.8; } 100% { transform: translateY(-140px); opacity: 0; } }

/* ---------- layout ---------- */
.wrap { max-width: 1180px; margin: 0 auto; padding-left: 40px; padding-right: 40px; }
@media (max-width: 640px) { .wrap { padding-left: 16px; padding-right: 16px; } }
.section { padding-top: 100px; }
@media (max-width: 640px) { .section { padding-top: 72px; } }
.kicker { display: flex; align-items: center; gap: 10px; font-stretch: 78%; font-weight: 700; font-size: 12.5px; letter-spacing: 0.26em; text-transform: uppercase; color: ${C.cold}; margin-bottom: 16px; }
.kicker::before { content: ""; width: 26px; height: 6px; border-radius: 6px; background: linear-gradient(90deg, ${C.cold}, ${C.coldHi}); box-shadow: 0 0 10px ${C.cold}; }
.h2 { font-stretch: 115%; font-weight: 750; font-size: clamp(30px, 4.4vw, 52px); line-height: 1.02; letter-spacing: -0.025em; margin: 0 0 14px; max-width: 860px; }
.sub { color: ${C.iceDim}; font-size: 17px; line-height: 1.6; margin: 0 0 40px; max-width: 620px; }
.body { color: ${C.iceDim}; font-size: 16.5px; line-height: 1.75; margin: 0 0 14px; }
.head { margin-bottom: 4px; }
.reveal { opacity: 0; transform: translateY(26px); filter: blur(8px); transition: opacity 0.8s ease, transform 0.8s ease, filter 0.8s ease; }
.reveal.in { opacity: 1; transform: none; filter: none; }

/* ---------- nav ---------- */
.nav { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 50; display: flex; align-items: center; gap: 26px; padding: 8px 8px 8px 20px; border-radius: 999px;
  background: rgba(255,255,255,0.08); border: 1px solid rgba(235,250,255,0.25); backdrop-filter: blur(22px) saturate(170%); -webkit-backdrop-filter: blur(22px) saturate(170%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 12px 40px rgba(0,0,0,0.35); transition: background 0.3s; width: max-content; max-width: calc(100vw - 24px); }
.nav.solid { background: rgba(10,30,40,0.55); }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; font-stretch: 112%; font-weight: 800; font-size: 15px; }
.brand-drop { width: 14px; height: 14px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: linear-gradient(135deg, ${C.coldHi}, ${C.cold}); box-shadow: 0 0 12px ${C.cold}; }
.nav-links { display: flex; gap: 22px; }
.nav-links a { text-decoration: none; color: ${C.iceDim}; font-stretch: 85%; font-weight: 600; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; transition: color 0.2s; }
.nav-links a:hover { color: ${C.ice}; }
@media (max-width: 760px) { .nav-links { display: none; } .nav { gap: 16px; } }

.btn { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; font-weight: 700; font-size: 15px; padding: 14px 26px; border-radius: 999px; transition: transform 0.2s, box-shadow 0.25s; white-space: nowrap; position: relative; overflow: hidden; }
.btn:hover { transform: translateY(-2px); }
.btn-sm { padding: 9px 18px; font-size: 13.5px; }
.btn-cold { background: linear-gradient(135deg, ${C.coldHi}, ${C.cold} 60%, #2CC3DA); color: #02222B; box-shadow: 0 10px 34px rgba(95,225,242,0.35), inset 0 1px 0 rgba(255,255,255,0.6); }
.btn-cold:hover { box-shadow: 0 14px 44px rgba(95,225,242,0.55), inset 0 1px 0 rgba(255,255,255,0.6); }
.btn-glass { color: ${C.ice}; background: rgba(255,255,255,0.08); border: 1px solid rgba(235,250,255,0.3); backdrop-filter: blur(12px); }
.btn-glass:hover { border-color: ${C.cold}; }

/* ---------- hero ---------- */
.hero { padding-top: 100px; }
.hero-glass .glass-body { padding: 34px 40px 28px; }
@media (max-width: 640px) { .hero-glass .glass-body { padding: 24px 18px 20px; } .hero { padding-top: 84px; } }
.hero-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 26px; }
.chip { display: inline-flex; align-items: center; gap: 8px; font-stretch: 88%; font-weight: 600; font-size: 13px; letter-spacing: 0.04em; padding: 8px 14px; border-radius: 999px; background: rgba(255,255,255,0.07); border: 1px solid rgba(235,250,255,0.22); }
.led { width: 8px; height: 8px; border-radius: 50%; background: ${C.pass}; box-shadow: 0 0 10px ${C.pass}; animation: blink 2.4s ease-in-out infinite; }
@keyframes blink { 50% { opacity: 0.35; } }
.hero-name { margin: 0; display: flex; flex-direction: column; gap: 0; }
.hero-name .liquid-text { filter: drop-shadow(0 0 24px rgba(95,225,242,0.25)); }
.hero-bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 30px; flex-wrap: wrap; margin-top: 22px; }
.hero-line { font-size: clamp(17px, 1.8vw, 21px); line-height: 1.5; margin: 0; max-width: 600px; color: ${C.iceDim}; }
.hero-line em { font-style: normal; color: ${C.cold}; font-weight: 700; }
.hero-cta { display: flex; flex-wrap: wrap; gap: 12px; }
.hero-status { display: flex; flex-wrap: wrap; gap: 8px 22px; margin-top: 26px; padding-top: 18px; border-top: 1px solid ${C.line}; font-stretch: 85%; font-weight: 600; font-size: 12.5px; letter-spacing: 0.12em; text-transform: uppercase; color: ${C.iceFaint}; }
.hero-status span { display: inline-flex; align-items: center; gap: 8px; }
.hero-status i { width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 10px currentColor; }

/* ---------- tanks ---------- */
.tanks { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; }
@media (max-width: 1000px) { .tanks { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 520px) { .tanks { grid-template-columns: repeat(2, 1fr); } }
.tank { position: relative; height: 250px; border-radius: 30px; overflow: hidden; isolation: isolate;
  background: linear-gradient(140deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03)); border: 1px solid rgba(235,250,255,0.28);
  backdrop-filter: blur(22px) saturate(160%); -webkit-backdrop-filter: blur(22px) saturate(160%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.4), inset 8px 0 18px rgba(255,255,255,0.05), 0 20px 50px rgba(0,0,0,0.35); }
@media (max-width: 520px) { .tank { height: 200px; } }
.tank-liquid { position: absolute; left: 0; right: 0; bottom: 0; z-index: 1; background: linear-gradient(180deg, rgba(95,225,242,0.55), rgba(18,127,150,0.75)); transition: height 2s cubic-bezier(.3,.7,.2,1); box-shadow: inset 0 0 30px rgba(181,246,255,0.25); }
.tank-wave { position: absolute; left: 0; bottom: 100%; width: 200%; height: 22px; margin-bottom: -10px; animation: tankwave 3s linear infinite; }
.tank-wave path { fill: rgba(95,225,242,0.55); }
@keyframes tankwave { to { transform: translateX(-25%); } }
.tank-bubble { position: absolute; bottom: 6px; width: 6px; height: 6px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.8); background: rgba(255,255,255,0.15); animation: rise 3.2s ease-in infinite; opacity: 0; }
@keyframes rise { 0% { transform: translateY(0) scale(0.6); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(-160px) scale(1.1); opacity: 0; } }
.tank-text { position: absolute; left: 18px; right: 12px; top: 18px; z-index: 2; }
.tank-v { font-stretch: 120%; font-weight: 800; font-size: clamp(26px, 2.6vw, 34px); letter-spacing: -0.03em; line-height: 1; text-shadow: 0 2px 16px rgba(0,0,0,0.4); }
.tank-l { font-stretch: 85%; font-weight: 600; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: ${C.iceDim}; margin-top: 8px; }
.tank-ticks { position: absolute; right: 12px; top: 50%; bottom: 16px; z-index: 2; display: flex; flex-direction: column; justify-content: space-between; }
.tank-ticks span { width: 10px; height: 1px; background: rgba(235,250,255,0.5); }

/* ---------- glass pipe divider ---------- */
.pipe-wrap { padding-top: 70px; }
.glass-pipe { position: relative; height: 22px; border-radius: 22px; overflow: hidden; background: rgba(255,255,255,0.06); border: 1px solid rgba(235,250,255,0.3);
  box-shadow: inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -4px 8px rgba(0,0,0,0.25), 0 0 40px rgba(95,225,242,0.15); backdrop-filter: blur(10px); }
.glass-pipe-flow { position: absolute; left: 0; right: 0; top: 5px; bottom: 5px; border-radius: 10px; background: repeating-linear-gradient(90deg, ${C.cold} 0 30px, ${C.coldHi} 30px 60px); animation: flowX 1.4s linear infinite; box-shadow: 0 0 14px ${C.cold}; }
.glass-pipe.hot .glass-pipe-flow { background: repeating-linear-gradient(90deg, ${C.warm} 0 30px, ${C.warmHi} 30px 60px); box-shadow: 0 0 14px ${C.warm}; animation-direction: reverse; }
@keyframes flowX { from { background-position: 0 0; } to { background-position: 60px 0; } }
.glass-pipe-bubble { position: absolute; top: 7px; left: -10px; width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.9); animation: pipeBubble 6.4s linear infinite; }
.glass-pipe.hot .glass-pipe-bubble { animation-direction: reverse; }
@keyframes pipeBubble { to { left: 101%; } }

/* ---------- about ---------- */
.about .glass-body { padding: 44px; }
@media (max-width: 640px) { .about .glass-body { padding: 26px 20px; } }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
@media (max-width: 860px) { .about-grid { grid-template-columns: 1fr; gap: 20px; } }

/* ---------- career ---------- */
.career { --fill: 0; position: relative; padding-left: 78px; }
@media (max-width: 640px) { .career { padding-left: 50px; } }
.career-tube { position: absolute; left: 18px; top: 10px; bottom: 10px; width: 26px; border-radius: 26px; overflow: hidden; background: rgba(255,255,255,0.06); border: 1px solid rgba(235,250,255,0.3);
  box-shadow: inset 3px 0 0 rgba(255,255,255,0.2), inset -6px 0 10px rgba(0,0,0,0.25); backdrop-filter: blur(10px); }
@media (max-width: 640px) { .career-tube { left: 6px; width: 20px; } }
.career-liquid { position: absolute; left: 4px; right: 4px; top: 4px; height: calc(var(--fill) * (100% - 8px)); border-radius: 20px; overflow: hidden;
  background: repeating-linear-gradient(180deg, ${C.cold} 0 16px, ${C.coldHi} 16px 32px); animation: flowY 1s linear infinite; box-shadow: 0 0 20px ${C.cold}; }
@keyframes flowY { from { background-position: 0 0; } to { background-position: 0 32px; } }
.career-bubble { position: absolute; bottom: 0; width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.9); animation: careerBubble 4s linear infinite; }
@keyframes careerBubble { from { transform: translateY(0); } to { transform: translateY(-1200px); } }
.job { position: relative; padding-bottom: 22px; }
.fitting { position: absolute; left: -68px; top: 26px; width: 46px; height: 46px; border-radius: 50%; z-index: 2; background: rgba(2,11,16,0.85); border: 2px solid rgba(235,250,255,0.45); transition: all 0.6s ease; }
@media (max-width: 640px) { .fitting { left: -52px; width: 36px; height: 36px; } }
.fitting::after { content: ""; position: absolute; inset: 10px; border-radius: 50%; background: ${C.warm}; box-shadow: 0 0 16px ${C.warm}; transition: all 0.6s ease; }
.job.cooled .fitting { border-color: ${C.cold}; box-shadow: 0 0 30px rgba(95,225,242,0.5); }
.job.cooled .fitting::after { background: ${C.cold}; box-shadow: 0 0 16px ${C.cold}; }
.job-card .glass-body { padding: 26px 28px; }
.job-card.minor .glass-body { padding: 20px 26px; }
@media (max-width: 640px) { .job-card .glass-body, .job-card.minor .glass-body { padding: 20px 18px; } }
.job-meta { display: flex; flex-wrap: wrap; gap: 6px 18px; color: ${C.iceFaint}; font-stretch: 85%; font-weight: 600; font-size: 12.5px; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
.job-role { font-stretch: 112%; font-weight: 750; font-size: clamp(22px, 2.6vw, 30px); letter-spacing: -0.02em; margin: 0; line-height: 1.1; }
.job-card.minor .job-role { font-size: clamp(18px, 2vw, 22px); }
.job-co { color: ${C.cold}; font-weight: 700; font-size: 16px; margin-top: 6px; }
.job-lead { color: ${C.iceDim}; font-size: 15.5px; margin: 10px 0 0; }
.job-list { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
@media (max-width: 860px) { .job-list { grid-template-columns: 1fr; } }
.job-list li { color: ${C.iceDim}; font-size: 14.5px; line-height: 1.6; padding: 14px 16px; border-radius: 18px; background: rgba(2,11,16,0.28); border: 1px solid ${C.line}; }

/* ---------- fixes ---------- */
.fixes { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
@media (max-width: 860px) { .fixes { grid-template-columns: 1fr; } }
.fix { height: 100%; outline: none; cursor: default; transition: transform 0.4s, border-color 0.6s; }
.fix:hover, .fix:focus-visible { transform: translateY(-4px); border-color: rgba(95,225,242,0.6); }
.fix .glass-body { padding: 0; }
.fix-inner { position: relative; z-index: 2; padding: 28px 28px 24px; }
@media (max-width: 640px) { .fix-inner { padding: 22px 18px 20px; } }
.fix-liquid { position: absolute; left: 0; right: 0; bottom: 0; height: 0; z-index: 1; background: linear-gradient(180deg, rgba(95,225,242,0.32), rgba(18,127,150,0.5)); transition: height 1s cubic-bezier(.3,.7,.2,1); }
.fix:hover .fix-liquid, .fix:focus-visible .fix-liquid { height: 112%; }
.fix-wave { position: absolute; left: 0; bottom: 100%; width: 200%; height: 28px; margin-bottom: -12px; animation: tankwave 2.4s linear infinite; }
.fix-wave path { fill: rgba(95,225,242,0.32); }
.fix::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 4px; z-index: 3; background: linear-gradient(90deg, ${C.warm}, ${C.warmHi}); transition: filter 0.6s; }
.fix:hover::after, .fix:focus-visible::after { filter: hue-rotate(170deg) saturate(1.4); }
.fix-top { display: flex; justify-content: space-between; gap: 12px; color: ${C.iceFaint}; font-stretch: 82%; font-weight: 700; font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; }
.fix-title { font-stretch: 112%; font-weight: 750; font-size: 23px; letter-spacing: -0.015em; margin: 14px 0 18px; }
.fix-row { display: grid; grid-template-columns: 84px 1fr; gap: 12px; align-items: baseline; margin-bottom: 12px; }
.fix-row p { margin: 0; color: ${C.iceDim}; font-size: 14.5px; line-height: 1.55; }
.tag { font-stretch: 80%; font-weight: 800; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; }
.tag.hot { color: ${C.warm}; }
.tag.cold { color: ${C.cold}; }
.fix-result { display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px; margin-top: 20px; padding-top: 18px; border-top: 1px solid ${C.line}; }
.fix-num { font-stretch: 122%; font-weight: 800; font-size: 38px; letter-spacing: -0.035em; color: ${C.warm}; transition: color 0.6s, text-shadow 0.6s; }
.fix:hover .fix-num, .fix:focus-visible .fix-num { color: ${C.coldHi}; text-shadow: 0 0 24px ${C.cold}; }
.fix-unit { color: ${C.iceDim}; font-size: 14px; }

/* ---------- manifold ---------- */
.manifold-glass .glass-body { padding: 40px 28px 34px; }
.manifold { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.manifold-pipe { position: absolute; left: 10%; right: 10%; top: 49px; height: 18px; border-radius: 18px; overflow: hidden; background: rgba(255,255,255,0.06); border: 1px solid rgba(235,250,255,0.3); box-shadow: inset 0 2px 0 rgba(255,255,255,0.3); }
.manifold-flow { position: absolute; left: 4px; top: 4px; bottom: 4px; width: 0; border-radius: 10px; background: repeating-linear-gradient(90deg, ${C.cold} 0 22px, ${C.coldHi} 22px 44px); animation: flowX 1s linear infinite; box-shadow: 0 0 14px ${C.cold}; transition: width 1.8s ease 0.3s; }
.manifold.open .manifold-flow { width: calc(100% - 8px); }
.manifold-bubble { position: absolute; top: 5px; left: -10px; width: 7px; height: 7px; border-radius: 50%; background: #fff; opacity: 0; animation: pipeBubble 4.5s linear infinite; }
.manifold.open .manifold-bubble { opacity: 0.9; }
.gate { position: relative; text-align: center; }
.valve { position: relative; width: 116px; height: 116px; margin: 0 auto; border-radius: 50%; overflow: hidden;
  background: linear-gradient(140deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04)); backdrop-filter: blur(16px); border: 1.5px solid rgba(235,250,255,0.35);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), 0 10px 30px rgba(0,0,0,0.35); transition: border-color 0.6s, box-shadow 0.6s; }
.manifold.open .valve { border-color: ${C.cold}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), 0 0 34px rgba(95,225,242,0.4); }
.valve-lever { position: absolute; left: 50%; top: 50%; width: 76px; height: 14px; margin: -7px 0 0 -38px; border-radius: 10px; background: linear-gradient(90deg, ${C.warm}, ${C.warmHi}); transform: rotate(90deg); transition: transform 0.9s cubic-bezier(.5,1.6,.4,1), background 0.6s; box-shadow: 0 0 14px rgba(255,138,76,0.6); }
.manifold.open .valve-lever { transform: rotate(0deg); background: linear-gradient(90deg, ${C.cold}, ${C.coldHi}); box-shadow: 0 0 14px rgba(95,225,242,0.7); }
.valve-hub { position: absolute; left: 50%; top: 50%; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: ${C.bg}; border: 2px solid rgba(235,250,255,0.7); }
.gate-k { margin-top: 16px; font-stretch: 112%; font-weight: 800; font-size: 20px; }
.gate-k span { font-stretch: 80%; font-size: 12px; letter-spacing: 0.14em; color: ${C.iceFaint}; margin-right: 4px; }
.gate-tools { margin-top: 8px; color: ${C.iceDim}; font-size: 14px; line-height: 1.7; }
@media (max-width: 860px) {
  .manifold { grid-template-columns: 1fr 1fr; row-gap: 30px; }
  .manifold-pipe { display: none; }
  .valve { width: 92px; height: 92px; }
  .valve-lever { width: 60px; margin-left: -30px; }
}
.principles { margin-top: 20px; }
.principles .glass-body { padding: 10px 36px; }
@media (max-width: 640px) { .principles .glass-body { padding: 6px 18px; } }
.principle { display: grid; grid-template-columns: 1fr 1.3fr; gap: 24px; padding: 22px 0; border-bottom: 1px solid ${C.line}; }
.principle:last-child { border-bottom: none; }
@media (max-width: 720px) { .principle { grid-template-columns: 1fr; gap: 6px; } }
.principle-q { font-stretch: 112%; font-weight: 750; font-size: 21px; letter-spacing: -0.01em; }
.principle-a { color: ${C.iceDim}; font-size: 16px; line-height: 1.6; }

/* ---------- skills ---------- */
.skills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
@media (max-width: 1000px) { .skills { grid-template-columns: 1fr 1fr; } }
@media (max-width: 520px) { .skills { grid-template-columns: 1fr; } }
.panel { height: 100%; }
.panel .glass-body { padding: 26px 24px 46px; }
.panel-title { font-stretch: 80%; font-weight: 800; font-size: 12px; letter-spacing: 0.22em; text-transform: uppercase; color: ${C.cold}; margin-bottom: 12px; }
.panel-item { font-size: 15px; padding: 10px 0; border-top: 1px solid ${C.line}; }
.panel-pool { position: absolute; left: 0; right: 0; bottom: 0; height: 22px; background: rgba(95,225,242,0.25); }
.panel-pool svg { position: absolute; left: 0; bottom: 100%; width: 200%; height: 16px; margin-bottom: -6px; animation: tankwave 3.4s linear infinite; }
.panel-pool path { fill: rgba(95,225,242,0.25); }
.creds { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px; }
@media (max-width: 760px) { .creds { grid-template-columns: 1fr; } }
.creds .panel .glass-body { padding-bottom: 26px; }
.cred { padding: 12px 0; border-top: 1px solid ${C.line}; }
.cred-name { font-weight: 700; font-size: 16px; }
.cred-by { color: ${C.iceFaint}; font-size: 14px; margin-top: 3px; }

/* ---------- contact ---------- */
.contact { text-align: center; }
.contact .glass-body { padding: 56px 40px 50px; }
@media (max-width: 640px) { .contact .glass-body { padding: 36px 18px; } }
.contact-title { max-width: 900px; margin: 0 auto 20px; }
.contact-mail { display: inline-block; font-stretch: 108%; font-weight: 700; font-size: clamp(18px, 3vw, 32px); text-decoration: none; border-bottom: 2px solid ${C.coldDeep}; padding-bottom: 4px; word-break: break-all; transition: border-color 0.2s, color 0.2s; }
.contact-mail:hover { color: ${C.cold}; border-color: ${C.cold}; }
.footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-top: 40px; padding-bottom: 40px; color: ${C.iceFaint}; font-size: 13.5px; }

/* ---------- coolant gauge ---------- */
.gauge { --level: 0; position: fixed; right: 22px; top: 50%; transform: translateY(-50%); z-index: 30; display: flex; flex-direction: column; align-items: center; gap: 10px; }
@media (max-width: 1100px) { .gauge { display: none; } }
.gauge-label { font-stretch: 80%; font-weight: 700; font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: ${C.iceFaint}; writing-mode: vertical-rl; transform: rotate(180deg); }
.gauge-tube { position: relative; width: 14px; height: 200px; border-radius: 14px; overflow: hidden; background: rgba(255,255,255,0.07); border: 1px solid rgba(235,250,255,0.3); backdrop-filter: blur(10px); }
.gauge-liquid { position: absolute; left: 2px; right: 2px; bottom: 2px; height: calc(4% + var(--level) * 92%); border-radius: 10px; background: linear-gradient(180deg, ${C.coldHi}, ${C.cold}); box-shadow: 0 0 12px ${C.cold}; }
.gauge-bubble { position: absolute; left: 30%; bottom: 0; width: 4px; height: 4px; border-radius: 50%; background: #fff; animation: rise 2.6s ease-in infinite; }

@media (prefers-reduced-motion: reduce) {
  .v3 *, .v3 *::before, .v3 *::after { animation: none !important; transition: none !important; }
  .reveal { opacity: 1; transform: none; filter: none; }
}
`;
