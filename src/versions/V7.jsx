// VERSION 7 — version 6 with see-through headings: big text is cut out of the panels to show the blueprint behind
import React, { useState, useEffect, useRef } from "react";

const C = {
  bg: "#21457F",
  ink: "#0C2350",
  ice: "#F2F8FF",
  iceDim: "#CFDDF2",
  iceFaint: "#97AED2",
  line: "rgba(220, 235, 255, 0.2)",
  cold: "#8EEBFF",
  coldHi: "#D6F9FF",
  coldDeep: "#4FB6D6",
  warm: "#FFAE73",
  warmHi: "#FFD2AE",
  pass: "#8DF3C1",
  draw: "rgba(226, 240, 255, 0.5)",
};

const EMAIL = "siddhaywork74@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/siddhay";
// Drop a PDF into /public and set its path here to show the resume button.
const RESUME_URL = "";

const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.7 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const STATS = [
  { v: "~120", l: "racks a week", fill: 0.8 },
  { v: "23", l: "8Ds closed", fill: 0.62 },
  { v: "$520K", l: "damages saved", fill: 0.9 },
  { v: "75→40", l: "days RMA turnaround", fill: 0.53 },
  { v: "+16%", l: "yield in 5 months", fill: 0.7 },
  { v: "9", l: "AOI stations", fill: 0.45 },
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

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

function useScrollVar(ref, name, compute) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty(name, String(compute(el)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView(0.12);
  return (
    <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Glass({ children, className = "", ...rest }) {
  return (
    <div className={`glass ${className}`} {...rest}>
      <span className="glass-frost" aria-hidden="true" />
      <div className="glass-body">{children}</div>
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

/* ------------------------------------------------------------------ */
/*  Intro: the page loads behind a frosted pane, which then clears     */
/* ------------------------------------------------------------------ */

function Intro({ onDone }) {
  const [phase, setPhase] = useState("in");
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("clear"), 1500);
    const t2 = setTimeout(onDone, 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={`intro ${phase}`} aria-hidden="true">
      <div className="intro-grain" />
      <div className="intro-center">
        <div className="intro-name">Siddhay Deshmukh</div>
        <div className="intro-line" />
        <div className="intro-role">Manufacturing Quality Engineer</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Background coolant lines                                           */
/* ------------------------------------------------------------------ */

// Coolant loop drawn like a blueprint: CDU at the bottom, supply along the floor to each
// rack's supply manifold, return manifolds up to an overhead header and back down to the CDU.
const PIPES = [
  { d: "M660 800 V760 H34 V110", hot: false },
  { d: "M820 800 V760 H1406 V110", hot: false },
  { d: "M256 770 V60 H740 V790", hot: true },
  { d: "M1184 770 V72 H760 V790", hot: true },
];

const SLED_COUNT = 13;

function Rack({ x, label, mirror }) {
  const y = 110;
  const w = 170;
  const h = 660;
  const sup = mirror ? x + w + 26 : x - 26;
  const ret = mirror ? x - 26 : x + w + 26;
  return (
    <g>
      <text x={x} y={y - 18} className="bp-label">
        {label}
      </text>
      <rect x={x} y={y} width={w} height={h} className="bp-stroke" />
      <line x1={x + 12} y1={y} x2={x + 12} y2={y + h} className="bp-thin" />
      <line x1={x + w - 12} y1={y} x2={x + w - 12} y2={y + h} className="bp-thin" />
      {Array.from({ length: SLED_COUNT }, (_, i) => {
        const sy = y + 22 + i * 48;
        return (
          <g key={i}>
            <rect x={x + 20} y={sy} width={w - 40} height={38} className="bp-thin" />
            <rect x={x + 44} y={sy + 8} width={24} height={22} className="bp-plate" />
            <rect x={x + 100} y={sy + 8} width={24} height={22} className="bp-plate" />
            <line x1={sup} y1={sy + 19} x2={ret} y2={sy + 19} className="bp-branch" />
            <circle cx={mirror ? x + 30 : x + w - 30} cy={sy + 19} r="2" className="bp-led" style={{ animationDelay: `${(i * 0.7) % 5}s` }} />
          </g>
        );
      })}
      {/* dimension lines */}
      <g className="bp-dim">
        <line x1={x} y1={y + h + 26} x2={x + w} y2={y + h + 26} />
        <line x1={x} y1={y + h + 18} x2={x} y2={y + h + 34} />
        <line x1={x + w} y1={y + h + 18} x2={x + w} y2={y + h + 34} />
        <text x={x + w / 2} y={y + h + 46} textAnchor="middle">
          600
        </text>
      </g>
    </g>
  );
}

const FROST_SPOTS = [
  [34, 300, 70, 220],
  [34, 640, 70, 150],
  [1406, 300, 70, 220],
  [1406, 640, 70, 150],
  [300, 760, 240, 46],
  [1140, 760, 240, 46],
  [660, 790, 90, 60],
  [820, 790, 90, 60],
  [110, 420, 80, 280],
  [1330, 420, 80, 280],
];

const CRYSTALS = [
  [40, 180], [28, 260], [44, 410], [30, 560], [42, 700], [150, 765], [380, 752], [520, 768],
  [1400, 170], [1412, 330], [1398, 480], [1410, 640], [1290, 752], [1060, 768], [930, 755], [700, 812],
];

function Crystal({ x, y, s = 7, delay = 0 }) {
  return (
    <g className="bp-crystal" transform={`translate(${x} ${y})`} style={{ animationDelay: `${delay}s` }}>
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <line x1={-s} y1="0" x2={s} y2="0" />
          <line x1={s * 0.55} y1="0" x2={s * 0.85} y2={-s * 0.3} />
          <line x1={s * 0.55} y1="0" x2={s * 0.85} y2={s * 0.3} />
          <line x1={-s * 0.55} y1="0" x2={-s * 0.85} y2={-s * 0.3} />
          <line x1={-s * 0.55} y1="0" x2={-s * 0.85} y2={s * 0.3} />
        </g>
      ))}
    </g>
  );
}

function BlueprintBackground() {
  const ref = useRef(null);
  useScrollVar(ref, "--scroll", () => window.scrollY);
  return (
    <div ref={ref} className="blueprint" aria-hidden="true">
      <div className="bp-frame" />
      <div className="bp-ruler bp-ruler-left" />
      <div className="bp-ruler bp-ruler-bottom" />
      <svg className="bp-drawing" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="v7frost" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="7" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.45" result="specks" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="soft" />
            <feComposite in="specks" in2="soft" operator="in" result="frostSpecks" />
            <feMerge>
              <feMergeNode in="soft" />
              <feMergeNode in="frostSpecks" />
            </feMerge>
          </filter>
        </defs>

        {/* frost forming around the cold side of the loop */}
        <g filter="url(#v7frost)" className="bp-frost">
          {FROST_SPOTS.map(([cx, cy, rx, ry], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="rgba(235,246,255,0.28)" />
          ))}
        </g>

        {/* pipes: drawn as hollow double lines with a coolant core */}
        {PIPES.map((p, i) => (
          <g key={i}>
            <path d={p.d} className="bp-pipe-outer" />
            <path d={p.d} className="bp-pipe-inner" />
            <path d={p.d} className={`bp-core ${p.hot ? "hot" : ""}`} />
            <path d={p.d} className={`bp-pulse ${p.hot ? "hot" : ""}`} style={{ animationDuration: `${12 + i * 2}s`, animationDelay: `${-i * 3}s` }} />
          </g>
        ))}

        <Rack x={60} label="RACK A · LIQUID COOLED" />
        <Rack x={1210} label="RACK B · LIQUID COOLED" mirror />

        {/* CDU */}
        <g>
          <rect x="620" y="790" width="260" height="80" className="bp-stroke" />
          <circle cx="680" cy="830" r="20" className="bp-thin" />
          <g className="bp-impeller" style={{ transformOrigin: "680px 830px" }}>
            {[0, 60, 120].map((a) => (
              <line key={a} x1="666" y1="830" x2="694" y2="830" transform={`rotate(${a} 680 830)`} className="bp-thin" />
            ))}
          </g>
          <path d="M730 812 l10 36 l10 -36 l10 36 l10 -36 l10 36 l10 -36 l10 36" className="bp-thin" fill="none" />
          <text x="820" y="826" className="bp-label" textAnchor="middle">
            CDU-01
          </text>
          <text x="820" y="842" className="bp-label small" textAnchor="middle">
            COOLANT DIST.
          </text>
        </g>

        <text x="300" y="748" className="bp-label small">
          SUPPLY ◀
        </text>
        <text x="256" y="48" className="bp-label small">
          RETURN ▲
        </text>

        {CRYSTALS.map(([x, y], i) => (
          <Crystal key={i} x={x} y={y} s={5 + (i % 3) * 2} delay={(i * 1.3) % 9} />
        ))}
      </svg>
      <div className="bg-grain" />
    </div>
  );
}

function CoolantGauge() {
  const ref = useRef(null);
  useScrollVar(ref, "--level", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? window.scrollY / max : 0;
  });
  return (
    <div ref={ref} className="gauge" aria-hidden="true">
      <div className="gauge-tube">
        <div className="gauge-liquid" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Stat({ s, i }) {
  const [ref, inView] = useInView(0.3);
  return (
    <div ref={ref} className={`stat glass ${inView ? "in" : ""}`} style={{ transitionDelay: `${i * 80}ms` }}>
      <span className="glass-frost" aria-hidden="true" />
      <div className="glass-body">
        <div className="stat-v">{s.v}</div>
        <div className="stat-l">{s.l}</div>
      </div>
      <div className="stat-level" aria-hidden="true">
        <span style={{ transform: `scaleX(${inView ? s.fill : 0})`, transitionDelay: `${i * 80}ms` }} />
      </div>
    </div>
  );
}

function CareerTube() {
  const ref = useRef(null);
  useScrollVar(ref, "--fill", (el) => {
    const b = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (window.innerHeight * 0.62 - b.top) / b.height)).toFixed(4);
  });
  return (
    <div ref={ref} className="career">
      <div className="career-tube" aria-hidden="true">
        <div className="career-liquid" />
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

function FixCard({ f, i }) {
  return (
    <Glass className="fix" tabIndex={0}>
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
    </Glass>
  );
}

function Manifold() {
  const [ref, inView] = useInView(0.35);
  return (
    <div ref={ref} className={`manifold ${inView ? "open" : ""}`}>
      <div className="manifold-pipe" aria-hidden="true">
        <span />
      </div>
      {GATES.map((g, i) => (
        <div key={g.k} className="gate">
          <div className="node" style={{ transitionDelay: `${0.2 + i * 0.18}s` }}>
            <span>0{i + 1}</span>
          </div>
          <div className="gate-k">{g.k}</div>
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

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PortfolioV7() {
  const [introDone, setIntroDone] = useState(() => reducedMotion());
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 800 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <div className="v7">
      <style>{CSS}</style>
      <BlueprintBackground />
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}

      <div className="content">
        <CoolantGauge />

        <nav className={`nav ${solid ? "solid" : ""}`}>
          <a href="#top" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            Siddhay Deshmukh
          </a>
          <div className="nav-links">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className={`nav-menu-btn ${menuOpen ? "open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="nav-menu-icon" aria-hidden="true">
              <i />
              <i />
            </span>
            Menu
          </button>
          <a className="btn btn-cold btn-sm" href={RESUME_URL || `mailto:${EMAIL}`} {...(RESUME_URL ? { target: "_blank", rel: "noreferrer" } : {})}>
            {RESUME_URL ? "Resume" : "Email"}
          </a>
        </nav>

        <div className={`menu-scrim ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
        <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "open" : ""}`} inert={menuOpen ? undefined : ""}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
              <span aria-hidden="true">→</span>
            </a>
          ))}
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            LinkedIn
            <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${EMAIL}`} className="mobile-menu-email" onClick={() => setMenuOpen(false)}>
            Email
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <header id="top" className="wrap hero">
          <Glass className="hero-glass">
            <div className="kicker">Manufacturing Quality Engineer · Quanta Manufacturing Nashville</div>
            <h1 className="hero-name">
              Siddhay
              <br />
              Deshmukh
            </h1>
            <div className="hero-rule" aria-hidden="true">
              <span />
            </div>
            <div className="hero-bottom">
              <p className="hero-line">
                I keep AI infrastructure <em>cool</em> and defect-free — owning process quality from NPI through DVT, PVT and
                ramp for Google's air- and liquid-cooled server racks, about 120 a week.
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
          </Glass>
        </header>

        <section className="wrap" style={{ paddingTop: 20 }}>
          <div className="stats">
            {STATS.map((s, i) => (
              <Stat key={s.l} s={s} i={i} />
            ))}
          </div>
        </section>

        <section id="about" className="wrap section">
          <Reveal>
            <Glass className="about">
              <div className="about-grid">
                <div>
                  <div className="kicker">About</div>
                  <h2 className="h2">Quality is designed into the line, not inspected in at the end.</h2>
                </div>
                <div>
                  <p className="body">
                    Built GB200, building GB300. My days move between PFMEA reviews on the floor, 8D investigations with
                    NVIDIA, Google and suppliers, and the daily FPY numbers that tell me where to look next.
                  </p>
                  <p className="body">
                    Before Quanta I worked on the supply side in Boston, building supplier KPI dashboards and quality SOPs. I
                    trained in electronics and telecommunication, so I'm at home going from a failing board back to the
                    process that built it.
                  </p>
                </div>
              </div>
            </Glass>
          </Reveal>
        </section>

        <section id="experience" className="wrap section">
          <SectionHead kicker="Experience" title="The loop so far." />
          <CareerTube />
        </section>

        <section id="fixes" className="wrap section">
          <SectionHead kicker="Fixes" title="Problems that ran hot, and how they cooled down." />
          <div className="fixes">
            {FIXES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 80}>
                <FixCard f={f} i={i} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="approach" className="wrap section">
          <SectionHead kicker="Approach" title="Same loop, every program." sub="Build the controls before the volume arrives, then let the data say where the next fix is." />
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

        <section id="skills" className="wrap section">
          <SectionHead kicker="Skills & credentials" title="The toolkit." />
          <div className="skills">
            {SKILLS.map((g, i) => (
              <Reveal key={g.label} delay={i * 70}>
                <Glass className="panel">
                  <div className="panel-title">{g.label}</div>
                  {g.items.map((it) => (
                    <div key={it} className="panel-item">
                      {it}
                    </div>
                  ))}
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
            <Reveal delay={80}>
              <Glass className="panel">
                <div className="panel-title">Certifications & honors</div>
                {CERTS.map((c) => (
                  <div key={c.name} className="cred">
                    <div className="cred-name">{c.name}</div>
                    <div className="cred-by">{c.by}</div>
                  </div>
                ))}
                <div className="cred">
                  <div className="cred-name">Accident Alarm System</div>
                  <div className="cred-by">Honor / award</div>
                </div>
              </Glass>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="wrap section">
          <Reveal>
            <Glass className="contact">
              <div className="kicker" style={{ justifyContent: "center" }}>
                Contact
              </div>
              <h2 className="h-contact">Let's talk quality.</h2>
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
          </Reveal>
        </section>

        <footer className="wrap footer">
          <span>© 2026 Siddhay Deshmukh · Nashville, TN</span>
          <span>Supply in, return out.</span>
        </footer>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap');

html { scroll-behavior: smooth; }
body { background: ${C.bg}; }
.v7 { position: relative; min-height: 100vh; color: ${C.ice}; font-family: 'Archivo', system-ui, sans-serif; background: ${C.bg}; overflow-x: hidden; }
.v7 ::selection { background: ${C.coldDeep}; color: #fff; }
.v7 a { color: inherit; }
.content { position: relative; z-index: 2; }

/* background */
.blueprint { --scroll: 0; position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
  background-color: ${C.bg};
  background-image:
    radial-gradient(ellipse 55% 45% at 12% 8%, rgba(170, 205, 250, 0.38), transparent 70%),
    radial-gradient(ellipse 70% 60% at 100% 100%, rgba(8, 24, 60, 0.5), transparent 70%),
    linear-gradient(rgba(195, 220, 255, 0.34) 1px, transparent 1px),
    linear-gradient(90deg, rgba(195, 220, 255, 0.34) 1px, transparent 1px),
    linear-gradient(rgba(180, 210, 255, 0.14) 1px, transparent 1px),
    linear-gradient(90deg, rgba(180, 210, 255, 0.14) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 135px 135px, 135px 135px, 27px 27px, 27px 27px;
  background-position: 0 0, 0 0, 40px 28px, 40px 28px, 40px 28px, 40px 28px;
}
.bp-frame { position: absolute; top: 28px; right: 28px; bottom: 40px; left: 40px; border: 1.5px solid rgba(205, 228, 255, 0.55); }
.bp-ruler { position: absolute; }
.bp-ruler-left { left: 8px; top: 0; bottom: 0; width: 22px;
  background:
    repeating-linear-gradient(180deg, rgba(205,228,255,0.7) 0 2px, transparent 2px 135px) 0 28px / 20px 100% no-repeat,
    repeating-linear-gradient(180deg, rgba(205,228,255,0.6) 0 2px, transparent 2px 27px) 0 28px / 10px 100% no-repeat; }
.bp-ruler-bottom { left: 0; right: 0; bottom: 6px; height: 26px;
  background:
    repeating-linear-gradient(90deg, rgba(205,228,255,0.7) 0 2px, transparent 2px 135px) 40px 100% / 100% 20px no-repeat,
    repeating-linear-gradient(90deg, rgba(205,228,255,0.6) 0 1.5px, transparent 1.5px 13.5px) 40px 100% / 100% 9px no-repeat; }
@media (max-width: 640px) {
  .bp-frame { top: 12px; right: 12px; bottom: 22px; left: 22px; }
  .bp-ruler-left { left: 2px; width: 14px; }
  .bp-ruler-bottom { bottom: 2px; }
}
.bp-drawing { position: absolute; inset: 0; width: 100%; height: 100%; }
.bp-stroke { fill: rgba(20, 50, 100, 0.25); stroke: ${C.draw}; stroke-width: 1.4; }
.bp-thin { fill: none; stroke: rgba(226, 240, 255, 0.34); stroke-width: 1; }
.bp-plate { fill: rgba(142, 235, 255, 0.08); stroke: rgba(190, 240, 255, 0.5); stroke-width: 1; }
.bp-branch { stroke: rgba(142, 235, 255, 0.35); stroke-width: 1.2; stroke-dasharray: 3 3; }
.bp-led { fill: ${C.pass}; animation: led 5s ease-in-out infinite; }
@keyframes led { 50% { opacity: 0.25; } }
.bp-dim line { stroke: rgba(226, 240, 255, 0.45); stroke-width: 1; }
.bp-dim text, .bp-label { font-family: 'Archivo', sans-serif; font-stretch: 80%; font-weight: 600; font-size: 11px; letter-spacing: 0.18em; fill: rgba(226, 240, 255, 0.6); }
.bp-label.small { font-size: 9.5px; }
.bp-pipe-outer { fill: none; stroke: ${C.draw}; stroke-width: 12; stroke-linejoin: round; }
.bp-pipe-inner { fill: none; stroke: #23487F; stroke-width: 9.5; stroke-linejoin: round; }
.bp-core { fill: none; stroke: rgba(142, 235, 255, 0.55); stroke-width: 2.5; stroke-linejoin: round; }
.bp-core.hot { stroke: rgba(255, 174, 115, 0.55); }
.bp-pulse { fill: none; stroke: ${C.coldHi}; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 90 2600; opacity: 0.85; filter: drop-shadow(0 0 6px ${C.cold}); animation: pulse linear infinite; }
.bp-pulse.hot { stroke: ${C.warmHi}; filter: drop-shadow(0 0 6px ${C.warm}); }
@keyframes pulse { to { stroke-dashoffset: -2690; } }
.bp-frost { animation: frostBreath 10s ease-in-out infinite; }
@keyframes frostBreath { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
.bp-crystal line { stroke: rgba(240, 250, 255, 0.85); stroke-width: 1; stroke-linecap: round; }
.bp-crystal { opacity: 0; animation: crystal 9s ease-in-out infinite; }
@keyframes crystal { 0%, 100% { opacity: 0; } 40%, 70% { opacity: 0.9; } }
.bp-impeller { animation: spin 14s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.bg-grain { position: absolute; inset: 0; background-image: ${NOISE}; opacity: 0.06; }

/* frosted glass */
.glass {
  position: relative; display: block; border-radius: 30px; overflow: hidden; isolation: isolate;
  background: linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.10)), rgba(14, 36, 78, 0.45);
  backdrop-filter: blur(18px) saturate(140%); -webkit-backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid rgba(235, 245, 255, 0.32);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.4), 0 24px 70px rgba(5, 15, 40, 0.35);
}
.glass-frost { position: absolute; inset: 0; z-index: 0; pointer-events: none; background-image: ${NOISE}; background-size: 200px; opacity: 0.22; mix-blend-mode: soft-light; }
.glass-body { position: relative; z-index: 1; height: 100%; }

/* intro: frosted pane over the loading page */
.intro { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center;
  background: rgba(22, 50, 98, 0.84); backdrop-filter: blur(30px) saturate(140%); -webkit-backdrop-filter: blur(30px) saturate(140%);
  transition: opacity 0.9s ease, backdrop-filter 0.9s ease, -webkit-backdrop-filter 0.9s ease; }
.intro.clear { opacity: 0; backdrop-filter: blur(0px); -webkit-backdrop-filter: blur(0px); pointer-events: none; }
.intro-grain { position: absolute; inset: 0; background-image: ${NOISE}; opacity: 0.28; mix-blend-mode: soft-light; }
.intro-center { position: relative; text-align: center; }
.intro-name { font-stretch: 115%; font-weight: 700; font-size: clamp(26px, 4vw, 44px); letter-spacing: -0.02em; opacity: 0; animation: introUp 0.8s ease 0.15s forwards; }
.intro-line { height: 1px; width: 0; margin: 18px auto; background: linear-gradient(90deg, transparent, ${C.cold}, transparent); animation: introLine 0.9s ease 0.35s forwards; }
.intro-role { font-stretch: 85%; font-weight: 600; font-size: 12.5px; letter-spacing: 0.32em; text-transform: uppercase; color: ${C.iceDim}; opacity: 0; animation: introUp 0.8s ease 0.55s forwards; }
@keyframes introUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes introLine { to { width: 260px; } }

/* layout */
.wrap { max-width: 1160px; margin: 0 auto; padding-left: 40px; padding-right: 40px; }
@media (max-width: 640px) { .wrap { padding-left: 16px; padding-right: 16px; } }
.section { padding-top: 110px; }
@media (max-width: 640px) { .section { padding-top: 76px; } }
.kicker { display: flex; align-items: center; gap: 10px; font-stretch: 80%; font-weight: 700; font-size: 12px; letter-spacing: 0.24em; text-transform: uppercase; color: ${C.cold}; margin-bottom: 16px; }
.kicker::before { content: ""; width: 22px; height: 1px; background: ${C.cold}; }
.h2 { font-stretch: 112%; font-weight: 700; font-size: clamp(28px, 4vw, 46px); line-height: 1.05; letter-spacing: -0.025em; margin: 0 0 14px; max-width: 820px; }
.sub { color: ${C.iceDim}; font-size: 16.5px; line-height: 1.6; margin: 0 0 40px; max-width: 600px; }
.body { color: ${C.iceDim}; font-size: 16.5px; line-height: 1.75; margin: 0 0 14px; }
.head { margin-bottom: 26px; }
.reveal { opacity: 0; transform: translateY(14px); transition: opacity 0.8s ease, transform 0.8s ease; }
.reveal.in { opacity: 1; transform: none; }

/* nav */
.nav { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 50; display: flex; align-items: center; gap: 26px; padding: 7px 7px 7px 20px; border-radius: 999px;
  background: rgba(16,40,84,0.35); border: 1px solid rgba(235,250,255,0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), 0 12px 40px rgba(0,0,0,0.3); transition: background 0.3s; width: max-content; max-width: calc(100vw - 24px); }
.nav.solid { background: rgba(16,40,84,0.6); }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; font-stretch: 108%; font-weight: 700; font-size: 14.5px; white-space: nowrap; }
.brand-dot { width: 8px; height: 8px; border-radius: 50%; background: ${C.cold}; box-shadow: 0 0 10px ${C.cold}; }
.nav-links { display: flex; gap: 22px; }
.nav-links a { text-decoration: none; color: ${C.iceDim}; font-size: 13.5px; font-weight: 500; transition: color 0.2s; }
.nav-links a:hover { color: ${C.ice}; }
@media (max-width: 800px) { .nav-links { display: none; } .nav { gap: 16px; } }

.btn { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; font-weight: 600; font-size: 15px; padding: 13px 24px; border-radius: 999px; transition: background 0.2s, border-color 0.2s, box-shadow 0.2s; white-space: nowrap; }
.btn-sm { padding: 9px 18px; font-size: 13.5px; }
.btn-cold { background: ${C.cold}; color: #06284A; box-shadow: 0 8px 26px rgba(95,225,242,0.22); }
.btn-cold:hover { background: ${C.coldHi}; }
.btn-glass { color: ${C.ice}; background: rgba(255,255,255,0.06); border: 1px solid rgba(235,250,255,0.25); }
.btn-glass:hover { border-color: ${C.cold}; }

/* hero */
.hero { padding-top: 104px; }
.hero-glass .glass-body { padding: 52px 52px 44px; }
@media (max-width: 640px) { .hero-glass .glass-body { padding: 30px 20px 26px; } .hero { padding-top: 84px; } }
.hero-name { font-stretch: 125%; font-weight: 800; font-size: clamp(50px, 9vw, 124px); line-height: 0.92; letter-spacing: -0.04em; margin: 8px 0 0;
  background: linear-gradient(180deg, #FFFFFF 10%, #C9F3FA 60%, ${C.cold} 130%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero-rule { position: relative; height: 2px; margin: 34px 0 30px; background: rgba(235,250,255,0.12); border-radius: 2px; overflow: hidden; }
.hero-rule span { position: absolute; left: 0; top: 0; bottom: 0; width: 100%; background: linear-gradient(90deg, ${C.cold}, rgba(95,225,242,0.2) 60%, ${C.warm}); transform-origin: left; animation: ruleIn 1.6s cubic-bezier(.3,.7,.2,1) 1.8s both; }
@keyframes ruleIn { from { transform: scaleX(0); } }
.hero-bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 30px; flex-wrap: wrap; }
.hero-line { font-size: clamp(17px, 1.7vw, 20px); line-height: 1.55; margin: 0; max-width: 620px; color: ${C.iceDim}; }
.hero-line em { font-style: normal; color: ${C.cold}; }
.hero-cta { display: flex; flex-wrap: wrap; gap: 12px; }

/* stats */
.stats { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; }
@media (max-width: 1000px) { .stats { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 520px) { .stats { grid-template-columns: repeat(2, 1fr); } }
.stat { border-radius: 24px; }
.stat .glass-body { padding: 22px 20px 30px; }
.stat-v { font-stretch: 118%; font-weight: 750; font-size: clamp(26px, 2.6vw, 32px); letter-spacing: -0.03em; line-height: 1; }
.stat-l { font-size: 13px; color: ${C.iceDim}; margin-top: 8px; }
.stat-level { position: absolute; left: 20px; right: 20px; bottom: 16px; height: 3px; border-radius: 3px; background: rgba(235,250,255,0.1); overflow: hidden; z-index: 1; }
.stat-level span { position: absolute; inset: 0; background: linear-gradient(90deg, ${C.coldDeep}, ${C.cold}); transform-origin: left; transition: transform 1.4s cubic-bezier(.3,.7,.2,1); }

/* about */
.about .glass-body { padding: 46px; }
@media (max-width: 640px) { .about .glass-body { padding: 26px 20px; } }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
@media (max-width: 860px) { .about-grid { grid-template-columns: 1fr; gap: 16px; } }

/* career */
.career { --fill: 0; position: relative; padding-left: 64px; }
@media (max-width: 640px) { .career { padding-left: 40px; } }
.career-tube { position: absolute; left: 22px; top: 12px; bottom: 12px; width: 4px; border-radius: 4px; background: rgba(235,250,255,0.1); }
@media (max-width: 640px) { .career-tube { left: 10px; } }
.career-liquid { position: absolute; left: 0; right: 0; top: 0; height: calc(var(--fill) * 100%); border-radius: 4px; background: linear-gradient(180deg, ${C.cold}, ${C.coldHi}); box-shadow: 0 0 12px rgba(95,225,242,0.6); }
.job { position: relative; padding-bottom: 20px; }
.fitting { position: absolute; left: -50px; top: 30px; width: 18px; height: 18px; border-radius: 50%; z-index: 2; background: ${C.ink}; border: 2px solid rgba(235,250,255,0.35); transition: border-color 0.6s, box-shadow 0.6s; }
@media (max-width: 640px) { .fitting { left: -37px; } }
.fitting::after { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: ${C.warm}; transition: background 0.6s; }
.job.cooled .fitting { border-color: ${C.cold}; box-shadow: 0 0 14px rgba(95,225,242,0.5); }
.job.cooled .fitting::after { background: ${C.cold}; }
.job-card .glass-body { padding: 28px 30px; }
.job-card.minor .glass-body { padding: 20px 28px; }
@media (max-width: 640px) { .job-card .glass-body, .job-card.minor .glass-body { padding: 20px 18px; } }
.job-meta { display: flex; flex-wrap: wrap; gap: 6px 18px; color: ${C.iceFaint}; font-size: 13px; margin-bottom: 8px; }
.job-role { font-stretch: 110%; font-weight: 700; font-size: clamp(21px, 2.4vw, 28px); letter-spacing: -0.02em; margin: 0; line-height: 1.1; }
.job-card.minor .job-role { font-size: clamp(18px, 2vw, 21px); }
.job-co { color: ${C.cold}; font-weight: 600; font-size: 15.5px; margin-top: 6px; }
.job-lead { color: ${C.iceDim}; font-size: 15.5px; margin: 10px 0 0; }
.job-list { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 28px; }
@media (max-width: 860px) { .job-list { grid-template-columns: 1fr; } }
.job-list li { position: relative; color: ${C.iceDim}; font-size: 14.5px; line-height: 1.6; padding: 10px 0 10px 16px; border-top: 1px solid ${C.line}; }
.job-list li::before { content: ""; position: absolute; left: 0; top: 19px; width: 5px; height: 5px; border-radius: 50%; background: ${C.cold}; }

/* fixes */
.fixes { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
@media (max-width: 860px) { .fixes { grid-template-columns: 1fr; } }
.fix { height: 100%; outline: none; transition: border-color 0.4s; }
.fix .glass-body { padding: 28px; }
@media (max-width: 640px) { .fix .glass-body { padding: 22px 18px; } }
.fix::after { content: ""; position: absolute; left: 28px; right: 28px; top: 0; height: 2px; z-index: 2; background: linear-gradient(90deg, ${C.warm}, transparent); transition: opacity 0.4s; }
.fix::before { content: ""; position: absolute; left: 28px; right: 28px; top: 0; height: 2px; z-index: 3; background: linear-gradient(90deg, ${C.cold}, transparent); opacity: 0; transition: opacity 0.4s; }
.fix:hover, .fix:focus-visible { border-color: rgba(95,225,242,0.4); }
.fix:hover::before, .fix:focus-visible::before { opacity: 1; }
.fix-top { display: flex; justify-content: space-between; gap: 12px; color: ${C.iceFaint}; font-size: 12.5px; }
.fix-title { font-stretch: 110%; font-weight: 700; font-size: 22px; letter-spacing: -0.015em; margin: 12px 0 18px; }
.fix-row { display: grid; grid-template-columns: 80px 1fr; gap: 12px; align-items: baseline; margin-bottom: 10px; }
.fix-row p { margin: 0; color: ${C.iceDim}; font-size: 14.5px; line-height: 1.55; }
.tag { font-stretch: 85%; font-weight: 700; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; }
.tag.hot { color: ${C.warm}; }
.tag.cold { color: ${C.cold}; }
.fix-result { display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px; margin-top: 18px; padding-top: 16px; border-top: 1px solid ${C.line}; }
.fix-num { font-stretch: 118%; font-weight: 750; font-size: 32px; letter-spacing: -0.03em; color: ${C.ice}; transition: color 0.4s; }
.fix:hover .fix-num, .fix:focus-visible .fix-num { color: ${C.cold}; }
.fix-unit { color: ${C.iceDim}; font-size: 14px; }

/* manifold */
.manifold-glass .glass-body { padding: 40px 28px 34px; }
.manifold { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
.manifold-pipe { position: absolute; left: 10%; right: 10%; top: 23px; height: 2px; background: rgba(235,250,255,0.12); }
.manifold-pipe span { position: absolute; inset: 0; background: linear-gradient(90deg, ${C.coldDeep}, ${C.cold}); transform: scaleX(0); transform-origin: left; transition: transform 1.6s cubic-bezier(.3,.7,.2,1); }
.manifold.open .manifold-pipe span { transform: scaleX(1); }
.gate { position: relative; text-align: center; }
.node { position: relative; width: 48px; height: 48px; margin: 0 auto; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: ${C.iceFaint};
  background: ${C.ink}; border: 1px solid rgba(235,250,255,0.3); transition: border-color 0.6s, color 0.6s, box-shadow 0.6s; }
.manifold.open .node { border-color: ${C.cold}; color: ${C.ice}; box-shadow: 0 0 18px rgba(95,225,242,0.3); }
.gate-k { margin-top: 16px; font-stretch: 110%; font-weight: 700; font-size: 19px; }
.gate-tools { margin-top: 6px; color: ${C.iceDim}; font-size: 14px; line-height: 1.7; }
@media (max-width: 860px) { .manifold { grid-template-columns: 1fr 1fr; row-gap: 30px; } .manifold-pipe { display: none; } }
.principles { margin-top: 18px; }
.principles .glass-body { padding: 8px 36px; }
@media (max-width: 640px) { .principles .glass-body { padding: 4px 18px; } }
.principle { display: grid; grid-template-columns: 1fr 1.3fr; gap: 24px; padding: 22px 0; border-bottom: 1px solid ${C.line}; }
.principle:last-child { border-bottom: none; }
@media (max-width: 720px) { .principle { grid-template-columns: 1fr; gap: 6px; } }
.principle-q { font-stretch: 110%; font-weight: 700; font-size: 20px; letter-spacing: -0.01em; }
.principle-a { color: ${C.iceDim}; font-size: 16px; line-height: 1.6; }

/* skills */
.skills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
@media (max-width: 1000px) { .skills { grid-template-columns: 1fr 1fr; } }
@media (max-width: 520px) { .skills { grid-template-columns: 1fr; } }
.panel { height: 100%; }
.panel .glass-body { padding: 26px 24px; }
.panel-title { font-stretch: 85%; font-weight: 700; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: ${C.cold}; margin-bottom: 12px; }
.panel-item { font-size: 15px; padding: 10px 0; border-top: 1px solid ${C.line}; }
.creds { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; }
@media (max-width: 760px) { .creds { grid-template-columns: 1fr; } }
.cred { padding: 12px 0; border-top: 1px solid ${C.line}; }
.cred-name { font-weight: 600; font-size: 16px; }
.cred-by { color: ${C.iceFaint}; font-size: 14px; margin-top: 3px; }

/* contact */
.contact { text-align: center; }
.contact .glass-body { padding: 60px 40px 54px; }
@media (max-width: 640px) { .contact .glass-body { padding: 38px 18px; } }
.h-contact { font-stretch: 122%; font-weight: 800; font-size: clamp(38px, 6.4vw, 80px); line-height: 0.98; letter-spacing: -0.035em; margin: 0 0 18px;
  background: linear-gradient(180deg, #FFFFFF 10%, #C9F3FA 60%, ${C.cold} 130%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.contact-mail { display: inline-block; font-stretch: 105%; font-weight: 600; font-size: clamp(18px, 2.8vw, 28px); text-decoration: none; border-bottom: 1px solid ${C.coldDeep}; padding-bottom: 4px; word-break: break-all; transition: border-color 0.2s, color 0.2s; }
.contact-mail:hover { color: ${C.cold}; border-color: ${C.cold}; }
.footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-top: 40px; padding-bottom: 40px; color: ${C.iceFaint}; font-size: 13.5px; }

/* scroll gauge */
.gauge { --level: 0; position: fixed; right: 24px; top: 50%; transform: translateY(-50%); z-index: 30; }
@media (max-width: 1100px) { .gauge { display: none; } }
.gauge-tube { position: relative; width: 3px; height: 160px; border-radius: 3px; background: rgba(235,250,255,0.12); overflow: hidden; }
.gauge-liquid { position: absolute; left: 0; right: 0; bottom: 0; height: calc(var(--level) * 100%); background: ${C.cold}; box-shadow: 0 0 8px ${C.cold}; }

/* ================================================================ */
/*  Readability: light frosted panels, dark text, one accent         */
/* ================================================================ */
.v7 { --ink: #0B1E3F; --ink2: #3A5074; --ink3: #6A7D9C; --rule: rgba(11, 30, 63, 0.12); --accent: #1D5FD0; --hot: #D4561C; }

/* quieter background so the content leads */
.bp-drawing { opacity: 0.6; }
.bp-crystal line { stroke: rgba(240, 250, 255, 0.6); }
.bp-pulse { opacity: 0.6; }

/* panels */
.glass {
  background: rgba(246, 250, 255, 0.9);
  backdrop-filter: blur(16px) saturate(120%); -webkit-backdrop-filter: blur(16px) saturate(120%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 1px 0 rgba(255,255,255,0.8) inset, 0 18px 50px rgba(6, 20, 50, 0.28);
  color: var(--ink);
}
.glass-frost { opacity: 0.12; mix-blend-mode: multiply; }
.glass .kicker { color: var(--accent); }
.glass .kicker::before { background: var(--accent); }
.glass .h2 { color: var(--ink); }
.glass .body, .glass .sub { color: var(--ink2); }

/* section headings on the blueprint stay white */
.head .kicker { color: #FFFFFF; }
.head .kicker::before { background: #FFFFFF; }
.head .h2 { color: #FFFFFF; text-shadow: 0 2px 20px rgba(6, 20, 50, 0.35); }
.head .sub { color: rgba(255, 255, 255, 0.85); }

/* nav */
.nav, .nav.solid { background: rgba(246, 250, 255, 0.92); border-color: rgba(255,255,255,0.9); box-shadow: 0 10px 30px rgba(6,20,50,0.25); }
.v7 .brand { color: var(--ink); }
.brand-dot { background: var(--accent); box-shadow: none; }
.nav-links a { color: var(--ink2); }
.nav-links a:hover { color: var(--accent); }

/* buttons */
.v7 .btn-cold { background: var(--ink); color: #FFFFFF; box-shadow: none; }
.v7 .btn-cold:hover { background: var(--accent); }
.v7 .btn-glass { background: transparent; color: var(--ink); border: 1.5px solid rgba(11,30,63,0.25); }
.v7 .btn-glass:hover { border-color: var(--accent); color: var(--accent); }

/* hero */
.hero-name { background: none; -webkit-background-clip: border-box; background-clip: border-box; color: var(--ink); }
.hero-rule { background: var(--rule); }
.hero-rule span { background: var(--accent); }
.hero-line { color: var(--ink2); }
.hero-line em { color: var(--accent); font-weight: 600; }

/* stats */
.stat-v { color: var(--ink); }
.stat-l { color: var(--ink2); }
.stat-level { background: var(--rule); }
.stat-level span { background: var(--accent); }

/* experience */
.career-tube { background: rgba(255,255,255,0.25); }
.career-liquid { background: #FFFFFF; box-shadow: 0 0 10px rgba(255,255,255,0.7); }
.fitting { background: ${C.bg}; border-color: rgba(255,255,255,0.6); }
.fitting::after { background: rgba(255,255,255,0.35); }
.job.cooled .fitting { border-color: #FFFFFF; box-shadow: 0 0 12px rgba(255,255,255,0.6); }
.job.cooled .fitting::after { background: #FFFFFF; }
.job-meta { color: var(--ink3); }
.job-role { color: var(--ink); }
.job-co { color: var(--accent); }
.job-lead { color: var(--ink2); }
.job-list li { color: var(--ink2); border-top-color: var(--rule); }
.job-list li::before { background: var(--accent); }

/* fixes */
.fix::after { background: var(--rule); left: 28px; right: 28px; }
.fix::before { background: var(--accent); }
.fix:hover, .fix:focus-visible { border-color: #FFFFFF; }
.fix-top { color: var(--ink3); }
.fix-title { color: var(--ink); }
.fix-row p { color: var(--ink2); }
.tag.hot { color: var(--hot); }
.tag.cold { color: var(--accent); }
.fix-result { border-top-color: var(--rule); }
.fix-num { color: var(--ink); }
.fix:hover .fix-num, .fix:focus-visible .fix-num { color: var(--accent); }
.fix-unit { color: var(--ink2); }

/* approach */
.manifold-pipe { background: var(--rule); }
.manifold-pipe span { background: var(--accent); }
.node { background: #FFFFFF; color: var(--ink3); border-color: var(--rule); }
.manifold.open .node { border-color: var(--accent); color: var(--accent); box-shadow: none; }
.gate-k { color: var(--ink); }
.gate-tools { color: var(--ink2); }
.principle { border-bottom-color: var(--rule); }
.principle-q { color: var(--ink); }
.principle-a { color: var(--ink2); }

/* skills & credentials */
.panel-title { color: var(--accent); }
.panel-item { border-top-color: var(--rule); color: var(--ink); }
.cred { border-top-color: var(--rule); }
.cred-name { color: var(--ink); }
.cred-by { color: var(--ink3); }

/* contact */
.h-contact { background: none; -webkit-background-clip: border-box; background-clip: border-box; color: var(--ink); }
.v7 .contact-mail { color: var(--accent); border-bottom-color: rgba(29,95,208,0.35); }
.v7 .contact-mail:hover { color: var(--ink); border-color: var(--ink); }

/* footer + gauge on the blueprint */
.footer { color: rgba(255,255,255,0.75); }
.gauge-tube { background: rgba(255,255,255,0.25); }
.gauge-liquid { background: #FFFFFF; box-shadow: none; }

/* intro */
.intro { background: rgba(246, 250, 255, 0.92); }
.intro-name { color: var(--ink); }
.intro-line { background: linear-gradient(90deg, transparent, var(--accent), transparent); }
.intro-role { color: var(--ink2); }

/* ================================================================ */
/*  See-through headings: the letters are filled with the same fixed */
/*  blueprint as the page background, so they read as cut-outs.      */
/* ================================================================ */
.v7 .hero-name,
.v7 .glass .h2,
.v7 .h-contact,
.v7 .stat-v,
.v7 .job-role,
.v7 .fix-title,
.v7 .fix-num,
.v7 .principle-q,
.v7 .gate-k,
.v7 .intro-name {
  color: transparent;
  -webkit-text-fill-color: transparent;
  background-color: ${C.bg};
  background-image:
    radial-gradient(ellipse 55% 45% at 12% 8%, rgba(170, 205, 250, 0.38), transparent 70%),
    radial-gradient(ellipse 70% 60% at 100% 100%, rgba(8, 24, 60, 0.5), transparent 70%),
    linear-gradient(rgba(195, 220, 255, 0.5) 1px, transparent 1px),
    linear-gradient(90deg, rgba(195, 220, 255, 0.5) 1px, transparent 1px),
    linear-gradient(rgba(180, 210, 255, 0.24) 1px, transparent 1px),
    linear-gradient(90deg, rgba(180, 210, 255, 0.24) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 135px 135px, 135px 135px, 27px 27px, 27px 27px;
  background-position: 0 0, 0 0, 40px 28px, 40px 28px, 40px 28px, 40px 28px;
  background-attachment: fixed;
  -webkit-background-clip: text;
  background-clip: text;
}
/* keep the hover accent on the fix numbers readable */
.v7 .fix:hover .fix-num, .v7 .fix:focus-visible .fix-num { -webkit-text-fill-color: var(--accent); }

/* ================================================================ */
/*  First screen: only the hero card. Stats wait below the fold.     */
/* ================================================================ */
.v7 .hero {
  min-height: 100vh; min-height: 100svh;
  display: flex; align-items: center;
  padding-top: 92px; padding-bottom: 56px;
}
.v7 .hero > .glass { width: 100%; }
.v7 .stat {
  opacity: 0; transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}
.v7 .stat.in { opacity: 1; transform: none; }

/* ================================================================ */
/*  Phones                                                           */
/* ================================================================ */
.v7 .nav-menu-btn { display: none; }
.v7 .menu-scrim, .v7 .mobile-menu { display: none; }
.v7 .job-lead { line-height: 1.5; }
.v7 section[id] { scroll-margin-top: 70px; }

@media (max-width: 800px) {
  .v7 .nav-menu-btn {
    display: inline-flex; align-items: center; gap: 8px; margin-left: auto;
    font: inherit; font-size: 14px; font-weight: 600; color: var(--ink);
    background: transparent; border: 1.5px solid rgba(11, 30, 63, 0.2); border-radius: 999px;
    padding: 8px 14px; cursor: pointer; -webkit-tap-highlight-color: transparent;
  }
  .v7 .nav-menu-icon { position: relative; width: 14px; height: 10px; }
  .v7 .nav-menu-icon i { position: absolute; left: 0; right: 0; height: 2px; border-radius: 2px; background: currentColor; transition: transform 0.3s ease, top 0.3s ease; }
  .v7 .nav-menu-icon i:first-child { top: 1px; }
  .v7 .nav-menu-icon i:last-child { top: 7px; }
  .v7 .nav-menu-btn.open .nav-menu-icon i:first-child { top: 4px; transform: rotate(45deg); }
  .v7 .nav-menu-btn.open .nav-menu-icon i:last-child { top: 4px; transform: rotate(-45deg); }
  .v7 .nav { gap: 10px; width: calc(100vw - 24px); justify-content: space-between; }

  .v7 .menu-scrim {
    display: block; position: fixed; inset: 0; z-index: 48; background: rgba(6, 20, 50, 0.35);
    opacity: 0; pointer-events: none; transition: opacity 0.3s ease;
  }
  .v7 .menu-scrim.open { opacity: 1; pointer-events: auto; }
  .v7 .mobile-menu {
    display: flex; flex-direction: column; position: fixed; z-index: 49;
    top: 78px; left: 12px; right: 12px; padding: 8px; border-radius: 24px;
    background: rgba(246, 250, 255, 0.96); border: 1px solid rgba(255,255,255,0.9);
    backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    box-shadow: 0 20px 50px rgba(6, 20, 50, 0.35);
    opacity: 0; transform: translateY(-8px); pointer-events: none;
    transition: opacity 0.25s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .v7 .mobile-menu.open { opacity: 1; transform: none; pointer-events: auto; }
  .v7 .mobile-menu a {
    display: flex; justify-content: space-between; align-items: center;
    padding: 15px 16px; border-radius: 0; text-decoration: none;
    color: var(--ink); font-size: 17px; font-weight: 600;
  }
  .v7 .mobile-menu a + a { border-top: 1px solid var(--rule); }
  .v7 .mobile-menu a span { color: var(--accent); }
  .v7 .mobile-menu a:active { background: rgba(29, 95, 208, 0.08); }
}

@media (max-width: 640px) {
  .v7 .nav { top: 12px; padding: 6px 6px 6px 16px; }
  .v7 .brand { font-size: 14px; }
  .v7 .btn-sm { padding: 8px 14px; font-size: 13px; }
  .v7 .kicker { letter-spacing: 0.14em; font-size: 11px; line-height: 1.5; align-items: flex-start; }
  .v7 .kicker::before { margin-top: 0.75em; flex: none; }
  .v7 .hero { padding-top: 80px; padding-bottom: 32px; }
  .v7 .hero-glass .glass-body { padding: 28px 20px 24px; }
  .v7 .hero-name { font-size: calc((100vw - 72px) / 6.6); }
  .v7 .hero-rule { margin: 24px 0 20px; }
  .v7 .hero-line { font-size: 16.5px; }
  .v7 .hero-cta { width: 100%; }
  .v7 .hero-cta .btn { flex: 1; justify-content: center; }
  .v7 .h2 { font-size: 30px; }
  .v7 .sub, .v7 .body { font-size: 15.5px; }

  /* symptom / fix labels above the text instead of in a side column */
  .v7 .fix-row { grid-template-columns: 1fr; gap: 4px; margin-bottom: 14px; }
  .v7 .fix-title { font-size: 20px; }
  .v7 .fix-num { font-size: 28px; }

  /* experience: slimmer timeline gutter */
  .v7 .career { padding-left: 30px; }
  .v7 .career-tube { left: 6px; }
  .v7 .fitting { left: -33px; width: 16px; height: 16px; }
  .v7 .job-list li { font-size: 14.5px; }

  /* skills as compact chips */
  .v7 .skills { grid-template-columns: 1fr; gap: 12px; }
  .v7 .panel .glass-body { padding: 20px 18px 14px; }
  .v7 .panel-item { display: inline-block; margin: 0 6px 8px 0; padding: 6px 12px; border: 1px solid var(--rule); border-radius: 999px; font-size: 14px; }
  .v7 .panel-title + .panel-item { margin-top: 2px; }
  .v7 .cred .cred-name { font-size: 15.5px; }

  .v7 .principle-q { font-size: 18px; }
  .v7 .contact .glass-body { padding: 34px 20px; }
  .v7 .contact-mail { font-size: 18px; }
  .v7 .footer { flex-direction: column; gap: 6px; padding-bottom: 56px; }
  .v7 .stat .glass-body { padding: 18px 16px 28px; }
  .v7 .stat-level { left: 16px; right: 16px; }
}
.v7 .mobile-menu-email { display: none !important; }
@media (max-width: 380px) {
  .v7 .nav > .btn-sm { display: none; }
  .v7 .mobile-menu-email { display: flex !important; }
  .v7 .brand { font-size: 13.5px; }
}

@media (prefers-reduced-motion: reduce) {
  .v7 *, .v7 *::before, .v7 *::after { animation: none !important; transition: none !important; }
  .reveal { opacity: 1; transform: none; }
  .v7 .stat { opacity: 1; transform: none; }
}
`;

export { STATS, JOBS, FIXES, GATES, PRINCIPLES, SKILLS, CERTS, EMAIL, LINKEDIN_URL };
