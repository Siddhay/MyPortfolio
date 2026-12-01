import React, { useState, useEffect, useRef } from "react";

/* ================================================================== */
/*  Palette — coolant loop: cold supply, warm return, frosted glass    */
/* ================================================================== */

const C = {
  bg: "#04121A",
  bg2: "#071B26",
  ice: "#EAF6FA",
  iceDim: "#A7C2CC",
  iceFaint: "#5F7F8C",
  line: "rgba(200, 235, 245, 0.14)",
  lineStrong: "rgba(225, 245, 252, 0.45)",
  cold: "#5FE1F2",
  coldDeep: "#1C8FA6",
  warm: "#FF8A4C",
  warmDeep: "#B2532A",
  pass: "#7CF0B4",
};

const DISPLAY = "'Archivo', system-ui, sans-serif";

const EMAIL = "siddhaywork74@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/siddhay";
// Drop a PDF into /public and set its path here to show the resume button.
const RESUME_URL = "";
const WORKBENCH_IMG = `${import.meta.env.BASE_URL}workbench.jpg`;

const FROST_NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

/* ================================================================== */
/*  Content                                                            */
/* ================================================================== */

const STATS = [
  { v: "~120", l: "racks a week" },
  { v: "23", l: "8Ds closed" },
  { v: "$520K", l: "damages saved" },
  { v: "75→40", l: "days RMA turnaround" },
  { v: "+16%", l: "yield in 5 months" },
  { v: "9", l: "AOI stations" },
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
      "Led cross-functional PFMEA reviews that surfaced 22+ failure modes, including safety-critical risks; validated capability with SPC and MSA and turned findings into Control Plans, process flows and station-level detection controls before ramp.",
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
  {
    role: "Graduate Teaching Assistant",
    company: "Northeastern University",
    dates: "2024 — 2025",
    place: "Boston, MA",
    lead: "Engineering Project Management.",
    bullets: [],
  },
  {
    role: "Supply Chain Coordinator",
    company: "Northeastern University",
    dates: "Dec 2023 — May 2024",
    place: "Boston, MA",
    lead: "",
    bullets: [],
  },
  {
    role: "Junior Quality Engineer",
    company: "Gruhshobha Industries",
    dates: "May 2020 — Aug 2021",
    place: "",
    lead: "",
    bullets: [],
  },
];

const FIXES = [
  {
    where: "QMN × Google",
    title: "An RMA process, from nothing",
    symptom: "The program had no RMA workflow, so returned units sat for months.",
    fix: "Designed intake, triage, repair and closure controls end to end.",
    result: "75 → 40",
    unit: "days average turnaround",
  },
  {
    where: "QMN × Amphenol × Google",
    title: "Busbar cable pinching",
    symptom: "A pinched busbar cable was causing thermal events in racks.",
    fix: "Contained it with the supplier and customer, then validated the fix through DOEs and assembly trials.",
    result: "8D",
    unit: "closed, fix validated",
  },
  {
    where: "QMN — test rack",
    title: "Post-incident CBC recovery",
    symptom: "An incident on the test rack left CBCs at fault.",
    fix: "Set up a post-incident inspection process and a repair process that recovered 80% of them.",
    result: "$520K",
    unit: "in damages saved",
  },
  {
    where: "QMN — assembly stations",
    title: "PFMEA before ramp",
    symptom: "Station-level risks, some safety-critical, had to be found before volume arrived.",
    fix: "Cross-functional PFMEA, SPC and MSA, turned into Control Plans and detection controls.",
    result: "22+",
    unit: "failure modes surfaced",
  },
  {
    where: "QMN — production line",
    title: "Yield recovery",
    symptom: "Recurring failure modes were dragging FPY and repair yield.",
    fix: "Daily FPY, cumulative FPY and repair-yield tracking feeding straight into corrective actions.",
    result: "+16%",
    unit: "yield in 5 months",
  },
  {
    where: "QMN — 9 stations",
    title: "AOI poka-yoke",
    symptom: "Defect detection leaned on manual inspection.",
    fix: "Deployed automated optical inspection vision systems as poka-yoke gates.",
    result: "9",
    unit: "stations automated",
  },
  {
    where: "QMN — incoming QA",
    title: "Skip-lot, backed by data",
    symptom: "Incoming inspection effort wasn't tied to where the risk was.",
    fix: "Benchmarked criteria to IPC-A-610 and prior program data; set skip-lot rules from a 5-week trend.",
    result: "IPC-A-610",
    unit: "benchmarked, under ISO 9001",
  },
  {
    where: "ImEx Cargo — Boston",
    title: "Supplier visibility",
    symptom: "Supplier performance was buried across ERP and CRM data.",
    fix: "Real-time Power BI dashboards, supplier scorecards and incoming material SOPs.",
    result: "5+",
    unit: "KPIs tracked live",
  },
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

/* ================================================================== */
/*  Helpers                                                            */
/* ================================================================== */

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

function Reveal({ children, delay = 0, style }) {
  const [ref, inView] = useInView(0.12);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(18px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children, color = C.cold }) {
  return <div className="eyebrow" style={{ color }}>{children}</div>;
}

function SectionHead({ kicker, title, sub }) {
  return (
    <Reveal>
      <Eyebrow>{kicker}</Eyebrow>
      <h2 className="h2">{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </Reveal>
  );
}

/* ================================================================== */
/*  Hero — liquid-cooled rack behind frosted glass                     */
/* ================================================================== */

const SLED_YS = Array.from({ length: 9 }, (_, i) => 44 + i * 54);

function loopPath(y) {
  let d = `M45 ${y + 10} H150`;
  let right = true;
  for (let k = 0; k < 5; k++) {
    d += ` H${right ? 178 : 150}`;
    right = !right;
    if (k < 4) d += ` V${y + 10 + (k + 1) * 5}`;
  }
  d += ` H250`;
  right = true;
  for (let k = 0; k < 5; k++) {
    d += ` H${right ? 278 : 250}`;
    right = !right;
    if (k < 4) d += ` V${y + 30 - (k + 1) * 5}`;
  }
  d += ` H375`;
  return d;
}

function RackScene() {
  return (
    <svg viewBox="0 0 420 560" className="rack" aria-hidden="true">
      <defs>
        <linearGradient id="therm" gradientUnits="userSpaceOnUse" x1="45" y1="0" x2="375" y2="0">
          <stop offset="0" stopColor={C.cold} />
          <stop offset="0.4" stopColor={C.cold} />
          <stop offset="0.75" stopColor="#FFC07A" />
          <stop offset="1" stopColor={C.warm} />
        </linearGradient>
        <linearGradient id="sled" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123241" />
          <stop offset="1" stopColor="#0B2230" />
        </linearGradient>
        <radialGradient id="plateGlow">
          <stop offset="0" stopColor={C.warm} stopOpacity="0.55" />
          <stop offset="1" stopColor={C.warm} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* rack frame */}
      <rect x="58" y="22" width="304" height="516" rx="10" fill="#08202C" stroke={C.lineStrong} strokeWidth="1.2" />
      {Array.from({ length: 26 }, (_, i) => (
        <g key={i}>
          <circle cx="64" cy={36 + i * 19.5} r="1.2" fill={C.iceFaint} />
          <circle cx="356" cy={36 + i * 19.5} r="1.2" fill={C.iceFaint} />
        </g>
      ))}

      {/* manifolds */}
      <rect x="34" y="14" width="12" height="532" rx="6" fill="#0A2733" stroke={C.coldDeep} />
      <rect x="374" y="14" width="12" height="532" rx="6" fill="#2A1A14" stroke={C.warmDeep} />
      <line x1="40" y1="14" x2="40" y2="546" stroke={C.cold} strokeWidth="3" className="flow" />
      <line x1="380" y1="546" x2="380" y2="14" stroke={C.warm} strokeWidth="3" className="flow" />

      {SLED_YS.map((y, i) => {
        const d = loopPath(y);
        return (
          <g key={y}>
            <rect x="68" y={y} width="284" height="40" rx="4" fill="url(#sled)" stroke={C.line} />
            {[146, 246].map((px) => (
              <g key={px}>
                <circle cx={px + 16} cy={y + 20} r="26" fill="url(#plateGlow)" className="hotspot" style={{ animationDelay: `${(i * 0.37) % 2}s` }} />
                <rect x={px} y={y + 5} width="36" height="30" rx="3" fill="#0E2C39" stroke="rgba(255,190,140,0.35)" />
              </g>
            ))}
            {[300, 306, 312, 318, 324].map((vx) => (
              <line key={vx} x1={vx} y1={y + 12} x2={vx} y2={y + 28} stroke={C.line} />
            ))}
            <circle cx="340" cy={y + 14} r="2.2" fill={C.pass} className="led" style={{ animationDelay: `${(i * 0.53) % 3}s` }} />
            <circle cx="340" cy={y + 26} r="2.2" fill={C.cold} opacity="0.7" />
            <path d={d} fill="none" stroke="url(#therm)" strokeWidth="2.6" strokeLinejoin="round" opacity="0.4" />
            <path d={d} fill="none" stroke="url(#therm)" strokeWidth="2.6" strokeLinejoin="round" className="flow" style={{ animationDelay: `${-i * 0.2}s` }} />
            {i % 3 === 1 && (
              <circle r="2.4" fill="#fff" opacity="0.85">
                <animateMotion dur="3.6s" repeatCount="indefinite" path={d} begin={`${i * 0.4}s`} />
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function FrostWindow() {
  const wrapRef = useRef(null);
  const frostRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const frost = frostRef.current;
    if (!wrap || !frost) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let r = reduce ? 120 : 520;
    let targetR = 120;
    let x = 0.5;
    let y = 0.45;
    let tx = x;
    let ty = y;
    let user = false;
    let raf = 0;
    const start = performance.now();

    const apply = () => {
      frost.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      frost.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
      frost.style.setProperty("--r", `${r.toFixed(1)}px`);
    };

    const tick = (now) => {
      if (!user) {
        const t = (now - start) / 1000;
        tx = 0.5 + 0.26 * Math.sin(t * 0.45);
        ty = 0.5 + 0.3 * Math.sin(t * 0.31 + 1.2);
      }
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      r += (targetR - r) * 0.045;
      apply();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const b = wrap.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width;
      ty = (e.clientY - b.top) / b.height;
      user = true;
      targetR = 140;
    };
    const onLeave = () => {
      user = false;
      targetR = 120;
    };

    apply();
    if (!reduce) raf = requestAnimationFrame(tick);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="window-outer">
      <div ref={wrapRef} className="window">
        <RackScene />
        <div ref={frostRef} className="frost">
          <div className="frost-grain" />
        </div>
        <div className="window-badge" style={{ top: 14, left: 14 }}>
          <span className="dot" style={{ background: C.cold }} /> Supply
        </div>
        <div className="window-badge" style={{ top: 14, right: 14 }}>
          Return <span className="dot" style={{ background: C.warm }} />
        </div>
        <div className="checks">
          {["Leak test", "QD seated", "Torque verified"].map((c, i) => (
            <div key={c} className="check" style={{ animationDelay: `${1.2 + i * 0.5}s` }}>
              <span style={{ color: C.pass }}>✓</span> {c}
            </div>
          ))}
        </div>
      </div>
      <div className="window-caption">Move across the glass to clear the frost</div>
    </div>
  );
}

/* ================================================================== */
/*  Sections                                                           */
/* ================================================================== */

function StatsBand() {
  return (
    <div className="stats">
      <div className="stats-pipe" aria-hidden="true">
        <span />
      </div>
      {STATS.map((s, i) => (
        <Reveal key={s.l} delay={i * 70}>
          <div className="stat">
            <div className="stat-v">{s.v}</div>
            <div className="stat-l">{s.l}</div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function CoolantLoop() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - b.top) / b.height));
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
    <div ref={ref} className="loop">
      <div className="loop-pipe" aria-hidden="true">
        <div className="loop-liquid" />
      </div>
      {JOBS.map((j) => (
        <Job key={j.role + j.dates} job={j} />
      ))}
    </div>
  );
}

function Job({ job }) {
  const [ref, cooled] = useInView(0, "0px 0px -35% 0px");
  const major = job.bullets.length > 0;
  return (
    <div ref={ref} className={`job ${cooled ? "cooled" : ""} ${major ? "" : "minor"}`}>
      <span className="fitting" aria-hidden="true" />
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
    </div>
  );
}

function Manifold() {
  const [ref, inView] = useInView(0.3);
  return (
    <div ref={ref} className={`manifold ${inView ? "on" : ""}`}>
      <div className="manifold-pipe" aria-hidden="true">
        <span />
      </div>
      {GATES.map((g, i) => (
        <div key={g.k} className="gate" style={{ transitionDelay: `${i * 140}ms` }}>
          <div className="valve" style={{ transitionDelay: `${i * 140}ms` }}>
            <span className="valve-n">0{i + 1}</span>
            {g.k}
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

function FixCard({ f, i }) {
  return (
    <div className="fix" tabIndex={0}>
      <div className="fix-frost" aria-hidden="true" />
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
  );
}

/* ================================================================== */
/*  Page                                                               */
/* ================================================================== */

const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["fixes", "Fixes"],
  ["approach", "Approach"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export default function Portfolio() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="page">
      <style>{CSS}</style>
      <div className="bg-fog" aria-hidden="true" />
      <div className="bg-grain" aria-hidden="true" />

      <nav className={`nav ${solid ? "solid" : ""}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true" />
            Siddhay Deshmukh
          </a>
          <div className="nav-links">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <a className="btn btn-cold btn-sm" href={RESUME_URL || "#contact"} {...(RESUME_URL ? { target: "_blank", rel: "noreferrer" } : {})}>
            {RESUME_URL ? "Resume" : "Get in touch"}
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="container hero">
        <div className="hero-text">
          <Eyebrow>Manufacturing Quality Engineer · AI infrastructure</Eyebrow>
          <h1 className="h1">
            Siddhay
            <br />
            Deshmukh
          </h1>
          <p className="hero-line">
            Keeping AI racks <span style={{ color: C.cold }}>cool</span>, clean and defect-free, from first build to full ramp.
          </p>
          <p className="hero-p">
            I own process quality through NPI, DVT and PVT for Google's AI and cloud server and rack programs at Quanta
            Manufacturing Nashville — air- and liquid-cooled, about 120 racks a week.
          </p>
          <div className="hero-cta">
            <a className="btn btn-cold" href="#fixes">
              See the fixes
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <FrostWindow />
        </div>
      </header>

      <section className="container" style={{ paddingTop: 20, paddingBottom: 40 }}>
        <StatsBand />
      </section>

      {/* ABOUT */}
      <section id="about" className="container section">
        <div className="about">
          <div>
            <SectionHead kicker="About" title="Quality is designed into the line, not inspected in at the end." />
            <Reveal delay={100}>
              <p className="body">
                Built GB200, building GB300. My days move between PFMEA reviews on the floor, 8D investigations with NVIDIA,
                Google and suppliers, and the daily FPY numbers that tell me where to look next.
              </p>
              <p className="body">
                Before Quanta I worked on the supply side in Boston, building supplier KPI dashboards and quality SOPs. I
                trained in electronics and telecommunication, so I'm at home going from a failing board back to the process
                that built it.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="photo">
              <img src={WORKBENCH_IMG} alt="Engineering workbench with circuit boards, schematics and test equipment" />
              <div className="photo-frost" />
              <div className="photo-label">Failure analysis bench · root cause first</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="container section">
        <SectionHead kicker="Experience" title="The loop so far." sub="Scroll and the coolant follows the career line." />
        <CoolantLoop />
      </section>

      {/* FIXES */}
      <section id="fixes" className="container section">
        <SectionHead
          kicker="Fixes"
          title="Problems that ran hot, and how they cooled down."
          sub="Hover a card to wipe the frost and cool it."
        />
        <div className="fixes">
          {FIXES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 90}>
              <FixCard f={f} i={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="container section">
        <SectionHead kicker="Approach" title="Same loop, every program." sub="Build the controls before the volume arrives, then let the data say where the next fix is." />
        <Reveal>
          <Manifold />
        </Reveal>
        <div className="principles">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.q} delay={i * 60}>
              <div className="principle">
                <div className="principle-q">{p.q}</div>
                <div className="principle-a">{p.a}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SKILLS + CREDENTIALS */}
      <section id="skills" className="container section">
        <SectionHead kicker="Skills & credentials" title="The toolkit." />
        <div className="skills">
          {SKILLS.map((g, i) => (
            <Reveal key={g.label} delay={i * 80}>
              <div className="panel">
                <div className="panel-title">{g.label}</div>
                {g.items.map((it) => (
                  <div key={it} className="panel-item">
                    {it}
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="creds">
          <Reveal>
            <div className="panel">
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
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="panel">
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
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container section contact">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="h-contact">Let's talk quality.</h2>
          <p className="sub" style={{ marginBottom: 28 }}>
            Open to manufacturing quality, NPI and supplier quality roles, and to hard root-cause problems in hardware.
          </p>
          <a className="contact-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <div className="hero-cta" style={{ marginTop: 26 }}>
            <a className="btn btn-cold" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            {RESUME_URL && (
              <a className="btn btn-ghost" href={RESUME_URL} target="_blank" rel="noreferrer">
                Resume ↗
              </a>
            )}
          </div>
        </Reveal>
      </section>

      <footer className="container footer">
        <span>© 2026 Siddhay Deshmukh · Nashville, TN</span>
        <span>Supply in, return out.</span>
      </footer>
    </div>
  );
}

/* ================================================================== */
/*  Styles                                                             */
/* ================================================================== */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap');

html { scroll-behavior: smooth; }
body { background: ${C.bg}; }
.page {
  position: relative;
  min-height: 100vh;
  color: ${C.ice};
  font-family: ${DISPLAY};
  background: radial-gradient(ellipse 80% 60% at 70% -10%, #0D3644 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 0% 40%, #0A2A36 0%, transparent 70%),
              ${C.bg};
  overflow-x: hidden;
}
::selection { background: ${C.coldDeep}; color: #fff; }
a { color: inherit; }

.bg-fog {
  position: fixed; inset: -20%; pointer-events: none; z-index: 0;
  background:
    radial-gradient(circle at 30% 30%, rgba(95,225,242,0.06), transparent 40%),
    radial-gradient(circle at 70% 70%, rgba(95,225,242,0.05), transparent 45%);
  animation: fog 28s ease-in-out infinite alternate;
}
@keyframes fog { to { transform: translate(6%, -4%) scale(1.08); } }
.bg-grain {
  position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.05;
  background-image: ${FROST_NOISE};
}
.page > *:not(.bg-fog):not(.bg-grain) { position: relative; z-index: 1; }

.container { max-width: 1160px; margin: 0 auto; padding-left: 40px; padding-right: 40px; }
@media (max-width: 640px) { .container { padding-left: 16px; padding-right: 16px; } }
.section { padding-top: 110px; padding-bottom: 20px; }
@media (max-width: 640px) { .section { padding-top: 80px; } }

.eyebrow {
  font-stretch: 75%; font-weight: 600; font-size: 12.5px; letter-spacing: 0.22em; text-transform: uppercase;
  margin-bottom: 16px; display: flex; align-items: center; gap: 10px;
}
.eyebrow::before { content: ""; width: 22px; height: 2px; border-radius: 2px; background: currentColor; }
.h1 {
  font-stretch: 125%; font-weight: 800; font-size: clamp(46px, 8.2vw, 104px); line-height: 0.92;
  letter-spacing: -0.03em; margin: 0 0 22px;
  background: linear-gradient(180deg, #FFFFFF 0%, #CFEFF6 55%, #8FD6E4 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.h2 {
  font-stretch: 112%; font-weight: 700; font-size: clamp(28px, 4vw, 46px); line-height: 1.05;
  letter-spacing: -0.02em; margin: 0 0 14px; max-width: 820px;
}
.sub { color: ${C.iceDim}; font-size: 16.5px; line-height: 1.6; margin: 0 0 44px; max-width: 620px; }
.body { color: ${C.iceDim}; font-size: 16.5px; line-height: 1.75; margin: 0 0 16px; max-width: 560px; }

/* nav */
.nav { position: sticky; top: 0; z-index: 30; transition: background 0.3s, border-color 0.3s; border-bottom: 1px solid transparent; }
.nav.solid { background: rgba(4, 18, 26, 0.6); backdrop-filter: blur(18px) saturate(140%); -webkit-backdrop-filter: blur(18px) saturate(140%); border-color: ${C.line}; }
.nav-inner { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-top: 16px; padding-bottom: 16px; }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; font-stretch: 110%; font-weight: 700; font-size: 15px; letter-spacing: -0.01em; white-space: nowrap; }
.brand-mark { width: 18px; height: 18px; border-radius: 50%; background: conic-gradient(from 200deg, ${C.cold}, ${C.warm}, ${C.cold}); box-shadow: 0 0 14px rgba(95,225,242,0.45); }
.nav-links { display: flex; gap: 26px; }
.nav-links a { text-decoration: none; color: ${C.iceDim}; font-stretch: 80%; font-weight: 500; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; transition: color 0.2s; }
.nav-links a:hover { color: ${C.ice}; }
@media (max-width: 900px) { .nav-links { display: none; } }

.btn { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; font-weight: 600; font-size: 14.5px; padding: 12px 22px; border-radius: 999px; transition: transform 0.2s, box-shadow 0.2s, background 0.2s, border-color 0.2s; white-space: nowrap; }
.btn:hover { transform: translateY(-1px); }
.btn-sm { padding: 9px 16px; font-size: 13px; }
.btn-cold { background: linear-gradient(135deg, ${C.cold}, #9FF0FA); color: #03222B; box-shadow: 0 8px 30px rgba(95,225,242,0.25); }
.btn-cold:hover { box-shadow: 0 10px 40px rgba(95,225,242,0.4); }
.btn-ghost { border: 1px solid ${C.lineStrong}; color: ${C.ice}; background: rgba(234,246,250,0.04); backdrop-filter: blur(8px); }
.btn-ghost:hover { border-color: ${C.cold}; }

/* hero */
.hero { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 56px; align-items: center; padding-top: 56px; padding-bottom: 60px; min-height: calc(100vh - 70px); }
@media (max-width: 960px) { .hero { grid-template-columns: 1fr; min-height: 0; gap: 44px; padding-top: 36px; } }
.hero-line { font-stretch: 100%; font-weight: 500; font-size: clamp(20px, 2.2vw, 26px); line-height: 1.35; margin: 0 0 18px; max-width: 560px; }
.hero-p { color: ${C.iceDim}; font-size: 16px; line-height: 1.7; margin: 0; max-width: 540px; }
.hero-cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.hero-visual { display: flex; justify-content: center; }

.window-outer { width: min(440px, 100%); }
.window {
  position: relative; aspect-ratio: 420 / 560; border-radius: 34px; overflow: hidden;
  border: 1.5px solid rgba(235, 248, 252, 0.7);
  box-shadow: 0 40px 120px rgba(0, 0, 0, 0.5), 0 0 0 8px rgba(234,246,250,0.03), inset 0 0 60px rgba(95,225,242,0.08);
  background: #06161F; cursor: crosshair; touch-action: pan-y;
}
.rack { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.frost {
  --x: 50%; --y: 45%; --r: 120px;
  position: absolute; inset: 0;
  backdrop-filter: blur(11px) saturate(135%) brightness(1.12);
  -webkit-backdrop-filter: blur(11px) saturate(135%) brightness(1.12);
  background:
    radial-gradient(ellipse at 50% 50%, rgba(220,242,250,0.05) 30%, rgba(225,245,252,0.22) 100%),
    linear-gradient(160deg, rgba(200,235,245,0.14), rgba(140,200,220,0.06));
  -webkit-mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 55%, #000 100%);
  mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 55%, #000 100%);
}
.frost-grain { position: absolute; inset: 0; background-image: ${FROST_NOISE}; opacity: 0.45; mix-blend-mode: soft-light; }
.window-badge {
  position: absolute; display: flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 999px;
  font-stretch: 80%; font-weight: 600; font-size: 11.5px; letter-spacing: 0.16em; text-transform: uppercase;
  background: rgba(4,18,26,0.45); border: 1px solid rgba(235,248,252,0.35); backdrop-filter: blur(6px);
}
.dot { width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 10px currentColor; }
.checks { position: absolute; left: 14px; right: 14px; bottom: 14px; display: flex; flex-wrap: wrap; gap: 6px; }
.check {
  font-stretch: 85%; font-weight: 600; font-size: 11.5px; letter-spacing: 0.06em; padding: 6px 11px; border-radius: 999px;
  background: rgba(4,18,26,0.55); border: 1px solid rgba(124,240,180,0.35); backdrop-filter: blur(6px);
  opacity: 0; animation: checkIn 0.6s ease forwards;
}
@keyframes checkIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.window-caption { text-align: center; margin-top: 14px; color: ${C.iceFaint}; font-stretch: 85%; font-size: 12.5px; letter-spacing: 0.08em; }

.flow { stroke-dasharray: 3 9; animation: flow 1.2s linear infinite; }
@keyframes flow { to { stroke-dashoffset: -24; } }
.hotspot { animation: hot 3.2s ease-in-out infinite; }
@keyframes hot { 0%,100% { opacity: 0.35; } 50% { opacity: 0.9; } }
.led { animation: led 2.6s steps(2, end) infinite; }
@keyframes led { 50% { opacity: 0.25; } }

/* stats band */
.stats { position: relative; display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; padding-top: 30px; }
@media (max-width: 960px) { .stats { grid-template-columns: repeat(3, 1fr); row-gap: 28px; } }
@media (max-width: 520px) { .stats { grid-template-columns: repeat(2, 1fr); } }
.stats-pipe { position: absolute; top: 0; left: 0; right: 0; height: 6px; border-radius: 6px; background: rgba(234,246,250,0.06); border: 1px solid ${C.line}; overflow: hidden; }
.stats-pipe span { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, ${C.cold} 0 14px, transparent 14px 30px); opacity: 0.8; animation: pipeX 1.2s linear infinite; }
@keyframes pipeX { from { background-position: 0 0; } to { background-position: 30px 0; } }
.stat { padding-top: 10px; }
.stat-v { font-stretch: 118%; font-weight: 700; font-size: clamp(26px, 3vw, 36px); letter-spacing: -0.02em; color: ${C.ice}; }
.stat-l { color: ${C.iceFaint}; font-stretch: 85%; font-size: 13px; letter-spacing: 0.06em; text-transform: uppercase; margin-top: 4px; }

/* about */
.about { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 56px; align-items: center; }
@media (max-width: 900px) { .about { grid-template-columns: 1fr; } }
.photo { position: relative; border-radius: 34px; overflow: hidden; aspect-ratio: 4 / 5; border: 1.5px solid rgba(235,248,252,0.6); }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; filter: saturate(0.6) contrast(1.05) hue-rotate(-10deg); transition: transform 1.2s ease; }
.photo:hover img { transform: scale(1.04); }
.photo-frost { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(4,18,26,0) 35%, rgba(4,18,26,0.85) 100%), ${FROST_NOISE}; background-blend-mode: normal, soft-light; opacity: 0.9; }
.photo-label { position: absolute; left: 20px; right: 20px; bottom: 18px; font-stretch: 80%; font-weight: 600; font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; color: ${C.ice}; }

/* experience loop */
.loop { --fill: 0; position: relative; padding-left: 64px; }
@media (max-width: 640px) { .loop { padding-left: 44px; } }
.loop-pipe { position: absolute; left: 18px; top: 8px; bottom: 8px; width: 10px; border-radius: 10px; background: rgba(234,246,250,0.05); border: 1px solid ${C.line}; overflow: hidden; }
@media (max-width: 640px) { .loop-pipe { left: 8px; } }
.loop-liquid {
  position: absolute; left: 0; right: 0; top: 0; height: calc(var(--fill) * 100%);
  background: repeating-linear-gradient(180deg, ${C.cold} 0 12px, #A8F3FC 12px 24px);
  box-shadow: 0 0 18px ${C.cold}; animation: pipeY 0.9s linear infinite;
}
@keyframes pipeY { from { background-position: 0 0; } to { background-position: 0 24px; } }
.job { position: relative; padding: 4px 0 48px; }
.job.minor { padding-bottom: 30px; }
.fitting { position: absolute; left: -54px; top: 6px; width: 30px; height: 30px; border-radius: 50%; background: ${C.bg}; border: 2px solid ${C.lineStrong}; transition: all 0.5s ease; }
@media (max-width: 640px) { .fitting { left: -44px; } }
.fitting::after { content: ""; position: absolute; inset: 7px; border-radius: 50%; background: ${C.warm}; transition: background 0.5s ease, box-shadow 0.5s; box-shadow: 0 0 10px ${C.warm}; }
.job.cooled .fitting { border-color: ${C.cold}; box-shadow: 0 0 22px rgba(95,225,242,0.45); }
.job.cooled .fitting::after { background: ${C.cold}; box-shadow: 0 0 10px ${C.cold}; }
.job-meta { display: flex; flex-wrap: wrap; gap: 6px 18px; color: ${C.iceFaint}; font-stretch: 85%; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 8px; }
.job-role { font-stretch: 112%; font-weight: 700; font-size: clamp(22px, 2.6vw, 30px); letter-spacing: -0.02em; margin: 0; line-height: 1.1; }
.job.minor .job-role { font-size: clamp(18px, 2vw, 22px); }
.job-co { color: ${C.cold}; font-weight: 600; font-size: 16px; margin-top: 6px; }
.job-lead { color: ${C.iceDim}; font-size: 15.5px; margin: 10px 0 0; }
.job-list { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 800px) { .job-list { grid-template-columns: 1fr; } }
.job-list li {
  color: ${C.iceDim}; font-size: 14.5px; line-height: 1.6; padding: 16px 18px; border-radius: 18px;
  background: rgba(234,246,250,0.035); border: 1px solid ${C.line}; backdrop-filter: blur(10px);
}

/* fixes */
.fixes { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
@media (max-width: 820px) { .fixes { grid-template-columns: 1fr; } }
.fix {
  position: relative; overflow: hidden; height: 100%; padding: 26px 26px 24px; border-radius: 28px; outline: none;
  background: linear-gradient(160deg, rgba(234,246,250,0.07), rgba(234,246,250,0.02));
  border: 1px solid ${C.line}; transition: border-color 0.5s, transform 0.4s;
}
.fix::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px;
  background: linear-gradient(90deg, ${C.warm}, #FFC07A); transition: opacity 0.5s;
}
.fix::after {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; opacity: 0;
  background: linear-gradient(90deg, ${C.cold}, #A8F3FC); transition: opacity 0.5s;
}
.fix-frost { position: absolute; inset: 0; pointer-events: none; background-image: ${FROST_NOISE}; opacity: 0.22; mix-blend-mode: soft-light; transition: opacity 0.6s; }
.fix:hover, .fix:focus-visible { border-color: rgba(95,225,242,0.45); transform: translateY(-3px); }
.fix:hover::after, .fix:focus-visible::after { opacity: 1; }
.fix:hover .fix-frost, .fix:focus-visible .fix-frost { opacity: 0; }
.fix-top { display: flex; justify-content: space-between; gap: 12px; color: ${C.iceFaint}; font-stretch: 80%; font-weight: 600; font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; }
.fix-title { font-stretch: 110%; font-weight: 700; font-size: 22px; letter-spacing: -0.01em; margin: 14px 0 18px; }
.fix-row { display: grid; grid-template-columns: 82px 1fr; gap: 12px; align-items: baseline; margin-bottom: 12px; }
.fix-row p { margin: 0; color: ${C.iceDim}; font-size: 14.5px; line-height: 1.55; }
.tag { font-stretch: 80%; font-weight: 700; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; padding: 4px 0; }
.tag.hot { color: ${C.warm}; }
.tag.cold { color: ${C.cold}; }
.fix-result { display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px; margin-top: 20px; padding-top: 18px; border-top: 1px solid ${C.line}; }
.fix-num { font-stretch: 120%; font-weight: 800; font-size: 34px; letter-spacing: -0.03em; color: ${C.warm}; transition: color 0.5s; }
.fix:hover .fix-num, .fix:focus-visible .fix-num { color: ${C.cold}; }
.fix-unit { color: ${C.iceFaint}; font-size: 14px; }

/* manifold */
.manifold { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-bottom: 64px; }
.manifold-pipe { position: absolute; left: 10%; right: 10%; top: 54px; height: 8px; border-radius: 8px; background: rgba(234,246,250,0.05); border: 1px solid ${C.line}; overflow: hidden; }
.manifold-pipe span { position: absolute; inset: 0; transform-origin: left; transform: scaleX(0); transition: transform 1.6s ease; background: repeating-linear-gradient(90deg, ${C.cold} 0 14px, #A8F3FC 14px 28px); animation: pipeX 1s linear infinite; }
.manifold.on .manifold-pipe span { transform: scaleX(1); }
.gate { position: relative; text-align: center; }
.valve {
  width: 108px; height: 108px; margin: 0 auto; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-stretch: 112%; font-weight: 700; font-size: 18px; background: rgba(4,18,26,0.7); backdrop-filter: blur(10px);
  border: 1.5px solid ${C.lineStrong}; transition: border-color 0.6s, box-shadow 0.6s, color 0.6s; color: ${C.iceDim};
}
.valve-n { font-stretch: 80%; font-size: 11px; letter-spacing: 0.16em; color: ${C.iceFaint}; margin-bottom: 2px; font-weight: 600; }
.manifold.on .valve { border-color: ${C.cold}; color: ${C.ice}; box-shadow: 0 0 30px rgba(95,225,242,0.25), inset 0 0 20px rgba(95,225,242,0.12); }
.gate-tools { margin-top: 16px; color: ${C.iceDim}; font-size: 14px; line-height: 1.7; }
@media (max-width: 820px) {
  .manifold { grid-template-columns: 1fr 1fr; row-gap: 28px; }
  .manifold-pipe { display: none; }
  .valve { width: 92px; height: 92px; font-size: 16px; }
}
.principles { border-top: 1px solid ${C.line}; }
.principle { display: grid; grid-template-columns: 1fr 1.3fr; gap: 24px; padding: 24px 0; border-bottom: 1px solid ${C.line}; }
@media (max-width: 720px) { .principle { grid-template-columns: 1fr; gap: 6px; } }
.principle-q { font-stretch: 112%; font-weight: 700; font-size: 21px; letter-spacing: -0.01em; }
.principle-a { color: ${C.iceDim}; font-size: 16px; line-height: 1.6; }

/* skills */
.skills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
@media (max-width: 960px) { .skills { grid-template-columns: 1fr 1fr; } }
@media (max-width: 520px) { .skills { grid-template-columns: 1fr; } }
.panel { height: 100%; padding: 24px; border-radius: 26px; background: linear-gradient(160deg, rgba(234,246,250,0.07), rgba(234,246,250,0.02)); border: 1px solid ${C.line}; backdrop-filter: blur(12px); }
.panel-title { font-stretch: 80%; font-weight: 700; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: ${C.cold}; margin-bottom: 14px; }
.panel-item { font-size: 15px; padding: 10px 0; border-top: 1px solid ${C.line}; color: ${C.ice}; }
.creds { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px; }
@media (max-width: 760px) { .creds { grid-template-columns: 1fr; } }
.cred { padding: 12px 0; border-top: 1px solid ${C.line}; }
.cred-name { font-weight: 600; font-size: 16px; }
.cred-by { color: ${C.iceFaint}; font-size: 14px; margin-top: 3px; }

/* contact */
.contact { padding-bottom: 60px; }
.h-contact { font-stretch: 125%; font-weight: 800; font-size: clamp(40px, 7vw, 84px); line-height: 0.95; letter-spacing: -0.03em; margin: 0 0 18px;
  background: linear-gradient(90deg, #FFFFFF, #A8F3FC 60%, ${C.cold}); -webkit-background-clip: text; background-clip: text; color: transparent; }
.contact-mail { display: inline-block; font-stretch: 105%; font-weight: 600; font-size: clamp(18px, 3vw, 30px); text-decoration: none; border-bottom: 2px solid ${C.coldDeep}; padding-bottom: 4px; word-break: break-all; transition: border-color 0.2s, color 0.2s; }
.contact-mail:hover { color: ${C.cold}; border-color: ${C.cold}; }
.footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-top: 28px; padding-bottom: 40px; border-top: 1px solid ${C.line}; color: ${C.iceFaint}; font-size: 13.5px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .check { opacity: 1; }
  .manifold-pipe span { transform: scaleX(1); }
}
`;
