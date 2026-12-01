// VERSION 1 — blueprint grid + terminal console (first draft, kept for comparison)
import React, { useState, useEffect, useRef, useCallback } from "react";

const T = {
  bg: "#0A1A30",
  bgDeep: "#07131F",
  glass: "rgba(150, 190, 240, 0.06)",
  border: "rgba(190, 215, 250, 0.16)",
  borderStrong: "rgba(215, 232, 255, 0.42)",
  text: "#EEF4FF",
  textDim: "#A9BEDD",
  textFaint: "#6A84AA",
  amber: "#F4B740",
  amberDim: "#9E7A2E",
  cyan: "#8FD3FF",
  cyanDim: "#3B6E93",
  red: "#FF7A66",
  green: "#6EE7A8",
};

const MONO = "'IBM Plex Mono', monospace";
const SANS = "'IBM Plex Sans', sans-serif";

const EMAIL = "siddhaywork74@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/siddhay";
const RESUME_URL = "";
const WORKBENCH_IMG = `${import.meta.env.BASE_URL}workbench.jpg`;

const CORPUS = [
  {
    id: "DOC-1",
    title: "Current role — Quanta Manufacturing Nashville",
    keywords: ["quanta", "qmn", "google", "current", "role", "job", "nashville", "npi", "dvt", "pvt", "rack", "server", "liquid", "cooled", "work"],
    text:
      "Since Nov 2025 I've been a Manufacturing Quality Engineer at Quanta Manufacturing Nashville, supporting Google AI and cloud infrastructure programs. I own process quality through NPI, DVT and PVT for air-cooled and liquid-cooled servers and racks running at roughly 120 racks per week, and I drive the line's key quality KPIs.",
  },
  {
    id: "DOC-2",
    title: "RMA workflow built from scratch",
    keywords: ["rma", "return", "turnaround", "tat", "triage", "repair", "workflow", "intake", "closure", "days"],
    text:
      "I built QMN-Google's first RMA workflow from scratch, covering intake, triage, repair and closure controls. It cut average turnaround time from 75 days to 40 days.",
  },
  {
    id: "DOC-3",
    title: "8D and RCCA investigations",
    keywords: ["8d", "rcca", "rca", "root", "cause", "corrective", "action", "5", "why", "fishbone", "nvidia", "vendor", "firmware", "escape", "escapes"],
    text:
      "I've closed 23 8Ds through Root Cause and Corrective Action investigations into assembly, test and vendor-related failures, most rooted in hardware failures and firmware issues. I work cross-functionally with NVIDIA, Google and vendor teams using 5-Why and Fishbone analysis to reduce recurring defects and production escapes.",
  },
  {
    id: "DOC-4",
    title: "Busbar cable pinching — thermal events",
    keywords: ["busbar", "cable", "pinching", "thermal", "amphenol", "doe", "trial", "trials", "experiment", "containment"],
    text:
      "A busbar cable pinching issue was causing thermal events on racks. Together with Amphenol and Google, I contained it, ran DOEs and assembly trials to validate the fix, and closed the 8D.",
  },
  {
    id: "DOC-5",
    title: "PFMEA, SPC, MSA and Control Plans",
    keywords: ["pfmea", "fmea", "spc", "msa", "control", "plan", "plans", "capability", "failure", "modes", "safety", "process", "flow", "detection", "gage"],
    text:
      "I led cross-functional PFMEA reviews across assembly stations that surfaced 22+ failure modes, including safety-critical risks. I applied SPC and MSA to validate process capability, then turned the findings into Control Plans, process flows, safety-critical fixes and station-level detection controls that closed gaps before ramp.",
  },
  {
    id: "DOC-6",
    title: "Yield, FPY and cost recovery",
    keywords: ["yield", "fpy", "first", "pass", "repair", "metrics", "kpi", "cbc", "saved", "savings", "520", "cost", "money", "improvement"],
    text:
      "I track FPY, cumulative FPY, repair yield and process performance daily, and the corrective actions from that work improved yields by 16% within 5 months. I also saved $520,000 in CBC damages by setting up a post-incident inspection process for the test rack and a repair process that recovered 80% of the CBCs at fault.",
  },
  {
    id: "DOC-7",
    title: "AOI poka-yoke and incoming inspection",
    keywords: ["aoi", "optical", "vision", "poka", "yoke", "automation", "inspection", "incoming", "ipc", "610", "skip", "lot", "sop", "iso", "9001", "esd"],
    text:
      "I deployed Automated Optical Inspection poka-yoke vision systems across 9 stations, automating defect detection and sharply reducing reliance on manual inspection. For incoming QA, I benchmarked inspection criteria against IPC-A-610 and prior program data, analyzed a 5-week failure-mode trend, and introduced skip-lot criteria, while maintaining SOPs and metrics under ISO 9001.",
  },
  {
    id: "DOC-8",
    title: "Supply chain analytics — ImEx Cargo",
    keywords: ["imex", "supply", "chain", "power", "bi", "dashboard", "sql", "tableau", "erp", "crm", "supplier", "scorecard", "on-time", "delivery", "inventory", "boston", "analyst"],
    text:
      "At ImEx Cargo in Boston (co-op Sep 2024 to Apr 2025, analyst Sep 2025 to Nov 2025) I built real-time Power BI dashboards from ERP and CRM data tracking on-time delivery, PO compliance, lead-time variance and cost savings. I wrote supplier scorecards and incoming material quality SOPs, and piloted RCA and CAPA on supply chain failures and inventory discrepancies using SQL, Tableau and transaction-level audit trails.",
  },
  {
    id: "DOC-9",
    title: "Education and certifications",
    keywords: ["education", "degree", "northeastern", "mumbai", "masters", "ms", "engineering", "management", "certification", "certificate", "six", "sigma", "lean", "lai", "background", "university"],
    text:
      "I hold an MS in Engineering Management from Northeastern University (Aug 2025), concentrating in Industrial Engineering and Supply Chain Management, and a BE in Electronics and Telecommunication from the University of Mumbai (May 2023). I'm certified in 8D and Root Cause Analysis (Six Sigma, Mar 2026) and hold the LAI Lean Graduate Certificate in Lean Six Sigma (Dec 2024).",
  },
  {
    id: "DOC-10",
    title: "Tools and lean toolkit",
    keywords: ["skills", "tools", "minitab", "excel", "autocad", "solidworks", "ansys", "fusion", "gd&t", "gdt", "cmm", "fai", "5s", "vsm", "gemba", "kaizen", "lean", "time", "study", "ict", "fct", "software"],
    text:
      "My lean toolkit covers RCCA, PFMEA, continuous improvement, 5S, value stream mapping, time studies, control charts, Gemba walks and Gage R&R. On the technical side I work with server and rack assembly, ICT/FCT test, CMM, FAI, GD&T and ESD controls, using Minitab, Excel, AutoCAD, SolidWorks, Ansys and Fusion 360.",
  },
];

const CASES = [
  { id: 1, name: "RMA workflow, built from zero", org: "QMN × Google", metric: "75 → 40 days", metricLabel: "avg. turnaround", tagline: "The program had no RMA process. I designed intake, triage, repair and closure controls end to end.", flow: ["INTAKE", "TRIAGE", "FAILURE ANALYSIS", "REPAIR", "CLOSURE CONTROLS"], tags: ["RMA", "FA", "Process design"] },
  { id: 2, name: "Busbar cable pinching → thermal events", org: "QMN × Amphenol × Google", metric: "8D closed", metricLabel: "fix validated by DOE", tagline: "A pinched busbar cable was causing thermal events. Contained, root-caused and fixed with the supplier and customer.", flow: ["CONTAINMENT", "5-WHY / FISHBONE", "DOE + ASSEMBLY TRIALS", "VALIDATE FIX", "CLOSE 8D"], tags: ["8D", "DOE", "RCCA", "Supplier quality"] },
  { id: 3, name: "Post-incident CBC recovery", org: "QMN — test rack", metric: "$520K", metricLabel: "damages saved", tagline: "A post-incident inspection process for the test rack plus a repair process that recovered 80% of the CBCs at fault.", flow: ["INCIDENT", "POST-INCIDENT INSPECTION", "REPAIR PROCESS", "RE-TEST", "RECOVERED (80%)"], tags: ["Inspection", "Repair", "Cost recovery"] },
  { id: 4, name: "PFMEA ahead of ramp", org: "QMN — assembly stations", metric: "22+", metricLabel: "failure modes surfaced", tagline: "Cross-functional PFMEA reviews, including safety-critical risks, turned into Control Plans before ramp.", flow: ["PROCESS FLOW", "PFMEA REVIEW", "SPC + MSA", "CONTROL PLAN", "STATION DETECTION CONTROLS"], tags: ["PFMEA", "SPC", "MSA", "Control Plan"] },
  { id: 5, name: "Yield recovery", org: "QMN — production line", metric: "+16%", metricLabel: "yield in 5 months", tagline: "Daily FPY, cumulative FPY and repair-yield tracking feeding straight into corrective actions.", flow: ["DAILY FPY / REPAIR YIELD", "PARETO OF FAILURE MODES", "RCCA", "CORRECTIVE ACTION", "TREND VERIFIED"], tags: ["FPY", "Pareto", "RCCA", "KPIs"] },
  { id: 6, name: "AOI poka-yoke vision", org: "QMN — 9 stations", metric: "9", metricLabel: "stations automated", tagline: "Automated optical inspection gates that catch defects at the station instead of relying on manual checks.", flow: ["STATION BUILD", "AOI VISION CHECK", "PASS / FAIL GATE", "DEFECT LOGGED"], tags: ["AOI", "Poka-yoke", "Automation"] },
  { id: 7, name: "Incoming QA & skip-lot", org: "QMN — incoming components", metric: "IPC-A-610", metricLabel: "benchmarked criteria", tagline: "Inspection criteria checked against IPC-A-610 and prior program data, then skip-lot rules from a 5-week trend.", flow: ["IPC-A-610 BENCHMARK", "5-WEEK FAILURE TREND", "SKIP-LOT CRITERIA", "SOPs UNDER ISO 9001"], tags: ["IPC-A-610", "ISO 9001", "SOPs"] },
  { id: 8, name: "Supplier KPI dashboards", org: "ImEx Cargo — Boston", metric: "5+", metricLabel: "KPIs tracked live", tagline: "Real-time Power BI dashboards from ERP and CRM data, plus supplier scorecards and RCA/CAPA pilots.", flow: ["ERP + CRM DATA", "SQL", "POWER BI", "SUPPLIER SCORECARDS", "RCA / CAPA"], tags: ["Power BI", "SQL", "Tableau", "Supplier quality"] },
];

const STATS = [
  { v: "~120", l: "racks / week supported" },
  { v: "23", l: "8Ds closed" },
  { v: "$520K", l: "damages saved" },
  { v: "75→40", l: "days RMA turnaround" },
  { v: "+16%", l: "yield in 5 months" },
  { v: "9", l: "AOI stations deployed" },
];

const GATES = [
  { k: "NPI", tools: ["Process flows", "PFMEA"] },
  { k: "DVT", tools: ["DOE", "MSA / Gage R&R"] },
  { k: "PVT", tools: ["SPC", "Control Plans"] },
  { k: "RAMP", tools: ["FPY tracking", "AOI poka-yoke"] },
  { k: "SUSTAIN", tools: ["8D / RCCA", "RMA"] },
];

const METHOD_NOTES = [
  { q: "Why PFMEA before ramp?", a: "A failure mode is cheapest to remove on paper, before it's built into a hundred racks a week." },
  { q: "Why MSA before SPC?", a: "A capability number means nothing if the gauge behind it can't be trusted." },
  { q: "Why 8D for escapes?", a: "Containment protects the customer today; verified root cause is what stops the repeat." },
  { q: "Why DOE for the fix?", a: "An assembly fix has to hold up under real variation, not just on one good build." },
  { q: "Why poka-yoke over more inspectors?", a: "People get tired by the end of a shift. A vision gate checks every unit the same way." },
  { q: "Why skip-lot inspection?", a: "When the data shows a part is stable, inspection hours should go where the risk actually is." },
];

const SKILL_GROUPS = [
  { label: "quality systems", items: ["8D", "RCCA", "CAPA", "PFMEA", "Control Plans", "SPC", "MSA", "Gage R&R", "QMS", "ISO 9001", "IPC-A-610", "FAI"] },
  { label: "manufacturing", items: ["NPI", "DVT / PVT", "Server & rack assembly", "Liquid-cooled racks", "ICT / FCT test", "Failure analysis", "RMA", "ESD", "CMM", "GD&T"] },
  { label: "lean & ci", items: ["Lean Six Sigma", "5-Why", "Fishbone", "DOE", "5S", "VSM", "Time study", "Gemba walks", "Poka-yoke", "Control charts"] },
  { label: "data", items: ["Power BI", "SQL", "Tableau", "Minitab", "Excel", "Python", "SAP"] },
  { label: "cad & simulation", items: ["AutoCAD", "SolidWorks", "Ansys", "Fusion 360"] },
];

const CERTS = [
  { name: "8D and Root Cause Analysis", by: "Six Sigma", date: "Mar 2026" },
  { name: "Graduate Certificate in Lean Six Sigma", by: "LAI Lean", date: "Dec 2024" },
  { name: "Supply Chain Foundations", by: "LinkedIn Learning", date: "" },
];

const LINE_STATUS = [["PROGRAM", "Google AI / cloud"], ["PRODUCT", "Servers + racks"], ["COOLING", "Air + liquid"], ["THROUGHPUT", "~120 racks/wk"], ["STANDARD", "ISO 9001"], ["WORKMANSHIP", "IPC-A-610"]];

const RAIL = {
  hero: { left: { title: "INSPECTION.LOG", variant: "log", items: ["npi.gate", "pfmea.review", "spc.monitor", "aoi.station", "8d.closure"] }, right: { title: "LINE STATUS", rows: LINE_STATUS } },
  about: { left: { title: "PROFILE", variant: "plain", items: ["MFG QUALITY ENG.", "NASHVILLE, TN", "MS ENG. MGMT"] }, right: { title: "LINE STATUS", rows: LINE_STATUS } },
  experience: { left: { title: "CAREER.LOG", variant: "log", items: ["quanta.qmn", "imex.cargo", "northeastern", "gruhshobha"] }, right: { title: "QUALITY KPIs", rows: [["FPY", "+16% / 5 mo"], ["RMA TAT", "75 → 40 days"], ["8Ds CLOSED", "23"], ["SAVED", "$520K"]] } },
  process: { left: { title: "GATES", variant: "log", items: ["npi", "dvt", "pvt", "ramp", "sustain"] }, right: null },
  cases: { left: { title: "CASE FILES", variant: "log", items: ["rma.workflow", "busbar.8d", "cbc.recovery", "pfmea.ramp", "yield.recovery", "aoi.pokayoke", "incoming.qa", "supplier.kpis"] }, right: null },
  skills: { left: null, right: null },
  credentials: { left: { title: "EDUCATION", variant: "plain", items: ["MS ENG. MGMT", "BE E&TC"] }, right: null },
  contact: { left: { title: "STATUS", variant: "plain", items: ["OPEN TO TALK", "QUALITY / NPI"] }, right: null },
};

const NAV = ["about", "experience", "process", "cases", "skills", "credentials", "contact"];

function tokenize(str) {
  return str.toLowerCase().replace(/[^a-z0-9&\s-]/g, " ").split(/[\s-]+/).filter(Boolean);
}

const STOP = new Set(["the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "with", "you", "your", "is", "are", "what", "how", "do", "did", "have", "has", "i", "me", "my", "about", "tell", "can", "at", "it", "this", "that", "any", "does"]);

function scoreChunks(query) {
  const q = tokenize(query).filter((t) => !STOP.has(t));
  if (q.length === 0) return [];
  return CORPUS.map((chunk) => {
    const body = tokenize(chunk.text + " " + chunk.title);
    const kw = new Set(chunk.keywords);
    let raw = 0;
    q.forEach((qt) => {
      if (kw.has(qt)) raw += 2.2;
      raw += body.filter((bt) => bt === qt).length;
      chunk.keywords.forEach((k) => {
        if (k !== qt && k.includes(qt) && qt.length > 3) raw += 0.6;
      });
    });
    return { ...chunk, raw: raw / Math.sqrt(body.length + chunk.keywords.length) };
  })
    .filter((c) => c.raw > 0)
    .sort((a, b) => b.raw - a.raw)
    .slice(0, 3)
    .map((c, i, arr) => ({ ...c, score: Math.min(0.98, 0.55 + (c.raw / arr[0].raw) * 0.4 - i * 0.03) }));
}

function firstSentences(text, n) {
  const s = text.match(/[^.]+(\.(?!\d)|$)/g) || [text];
  return s.slice(0, n).join("").trim();
}

function localAnswer(scored) {
  if (scored.length === 0) return "Nothing in my résumé matched that. Try one of the suggestions below, type help, or reach out directly through the contact section.";
  const [top, second] = scored;
  let out = `${firstSentences(top.text, 2)} [${top.id}]`;
  if (second) out += ` ${firstSentences(second.text, 1)} [${second.id}]`;
  return out;
}

function renderAnswer(text) {
  return text.split(/(\[DOC-\d+\])/g).map((p, i) =>
    /^\[DOC-\d+\]$/.test(p) ? (
      <span key={i} style={{ color: T.cyan, border: `1px solid ${T.cyanDim}`, borderRadius: 4, padding: "0 5px", fontSize: 11.5, fontFamily: MONO, marginLeft: 2, whiteSpace: "nowrap" }}>
        {p}
      </span>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

function useInView(threshold = 0.3) {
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
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView(0.12);
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(16px)", transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms` }}>
      {children}
    </div>
  );
}

function Crosshair({ size = 14, color = T.borderStrong, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true" style={style}>
      <path d="M7 0V14M0 7H14" stroke={color} strokeWidth="1" />
    </svg>
  );
}

function Glass({ children, style, className = "", corners = false }) {
  return (
    <div className={`glass ${className}`} style={{ position: "relative", ...style }}>
      {corners && (
        <>
          <Crosshair style={{ position: "absolute", top: -7, left: -7 }} />
          <Crosshair style={{ position: "absolute", bottom: -7, right: -7 }} />
        </>
      )}
      {children}
    </div>
  );
}

function SectionLabel({ n, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
      <span style={{ fontFamily: MONO, fontSize: 11.5, color: T.amber }}>{n}</span>
      <span style={{ fontFamily: MONO, fontSize: 12, color: T.cyan, letterSpacing: "0.18em", textTransform: "uppercase" }}>{children}</span>
      <span className="dim-line" aria-hidden="true" />
    </div>
  );
}

function Tag({ children }) {
  return (
    <span style={{ display: "inline-block", border: `1px solid ${T.border}`, color: T.textDim, fontFamily: MONO, fontSize: 11.5, padding: "3px 10px", borderRadius: 999, marginRight: 6, marginBottom: 6, background: "rgba(10, 26, 48, 0.35)" }}>
      {children}
    </span>
  );
}

function FlowDiagram({ steps, compact }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {steps.map((s, i) => (
        <div key={s}>
          <div className="flow-node" style={{ fontFamily: MONO, fontSize: compact ? 11 : 11.5, color: T.textDim, border: `1px solid ${T.border}`, borderRadius: 999, padding: compact ? "4px 10px" : "5px 12px", display: "inline-block", animationDelay: `${i * 90}ms` }}>
            {s}
          </div>
          {i < steps.length - 1 && <div style={{ color: T.textFaint, fontFamily: MONO, fontSize: 11, padding: "1px 0 1px 14px" }}>│</div>}
        </div>
      ))}
    </div>
  );
}

const SPC_POINTS = [0.1, -0.4, 0.3, 0.6, -0.2, 0.4, -0.6, 0.2, 0.7, 0.9, 0.5, 1.1, 1.3, 1.0, 1.6, 3.4, 0.2, -0.1, 0.25, -0.2, 0.1, -0.15, 0.2, 0.05, -0.1, 0.15, -0.05, 0.1];
const OOC_INDEX = 15;
const CAPA_INDEX = 16;

function ControlChart() {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 300);
    return () => clearTimeout(t);
  }, []);
  const W = 640, H = 230, padL = 46, padR = 18, top = 26, bottom = 196;
  const y = (v) => top + ((3.9 - v) / 7.8) * (bottom - top);
  const x = (i) => padL + (i / (SPC_POINTS.length - 1)) * (W - padL - padR);
  const path = SPC_POINTS.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const line = (v, label, color, dash) => (
    <g key={label}>
      <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} stroke={color} strokeWidth="1" strokeDasharray={dash} opacity="0.75" />
      <text x={padL - 8} y={y(v) + 3.5} textAnchor="end" fontFamily={MONO} fontSize="10" fill={color}>{label}</text>
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="Illustrative control chart">
      {line(3, "UCL", T.red, "5 4")}
      {line(0, "CL", T.textFaint, "0")}
      {line(-3, "LCL", T.red, "5 4")}
      <line x1={x(CAPA_INDEX) - 8} x2={x(CAPA_INDEX) - 8} y1={top - 8} y2={bottom + 6} stroke={T.green} strokeDasharray="3 4" opacity={drawn ? 0.8 : 0} style={{ transition: "opacity 0.5s ease 2.1s" }} />
      <text x={x(CAPA_INDEX) - 2} y={bottom + 4} fontFamily={MONO} fontSize="10" fill={T.green} opacity={drawn ? 1 : 0} style={{ transition: "opacity 0.5s ease 2.2s" }}>8D / CAPA in place →</text>
      <path d={path} fill="none" stroke={T.cyan} strokeWidth="1.6" strokeLinejoin="round" strokeDasharray="1400" strokeDashoffset={drawn ? 0 : 1400} style={{ transition: "stroke-dashoffset 2.2s ease" }} />
      {SPC_POINTS.map((v, i) => {
        const ooc = i === OOC_INDEX;
        return <circle key={i} cx={x(i)} cy={y(v)} r={ooc ? 4.5 : 2.6} fill={ooc ? T.red : T.bg} stroke={ooc ? T.red : T.cyan} strokeWidth="1.3" opacity={drawn ? 1 : 0} style={{ transition: `opacity 0.25s ease ${(i / SPC_POINTS.length) * 2.1}s` }} />;
      })}
      <g opacity={drawn ? 1 : 0} style={{ transition: "opacity 0.4s ease 1.4s" }}>
        <circle cx={x(OOC_INDEX)} cy={y(SPC_POINTS[OOC_INDEX])} r="10" fill="none" stroke={T.red} opacity="0.6" className="pulse" />
        <text x={x(OOC_INDEX) - 10} y={y(SPC_POINTS[OOC_INDEX]) - 4} textAnchor="end" fontFamily={MONO} fontSize="10" fill={T.red}>out of control → RCCA</text>
      </g>
    </svg>
  );
}

const BOOT_LINES = [
  { prompt: "$", text: "whoami", speed: 30, pause: 300 },
  { text: "siddhay deshmukh — manufacturing quality engineer", color: T.text, pause: 120 },
  { text: "npi → dvt → pvt → ramp · ai & cloud server racks · nashville, tn", color: T.textDim, pause: 320 },
  { prompt: "$", text: "help", speed: 30, pause: 300 },
  { text: "type a command, or ask a question about my work.", color: T.textDim, pause: 400 },
];

const HELP_TEXT = ["about          who I am", "experience     work history", "metrics        headline quality numbers", "cases          list case files", "case <n>       open a case file", "skills         quality & lean toolkit", "certs          certifications & education", "run 8d         walk the 8D discipline", "contact        get in touch", "clear          clear the console", "", "or just ask a question in plain english."].join("\n");

const SUGGESTIONS = ["help", "metrics", "How did you cut RMA turnaround?", "sudo hire siddhay"];

function TypedLines({ lines, onDone }) {
  const [rendered, setRendered] = useState([]);
  useEffect(() => {
    let cancelled = false, li = 0, ci = 0, current = [], timer;
    function step() {
      if (cancelled) return;
      if (li >= lines.length) {
        onDone && onDone();
        return;
      }
      const line = lines[li];
      if (ci <= line.text.length) {
        current = [...current];
        current[li] = { ...line, text: line.text.slice(0, ci) };
        setRendered(current);
        ci += 1;
        timer = setTimeout(step, line.speed || 12);
      } else {
        li += 1;
        ci = 0;
        timer = setTimeout(step, line.pause || 200);
      }
    }
    timer = setTimeout(step, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [lines]);
  return rendered.map((l, i) => (
    <div key={i} style={{ color: l.color || T.text, fontFamily: MONO, fontSize: 13, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
      {l.prompt && <span style={{ color: T.amber }}>{l.prompt} </span>}
      {l.text}
    </div>
  ));
}

function ScoreBar({ value }) {
  return (
    <div style={{ width: 60, height: 4, background: "rgba(143,211,255,0.15)", borderRadius: 2, overflow: "hidden", flexShrink: 0 }}>
      <div style={{ width: `${Math.round(value * 100)}%`, height: "100%", background: T.cyan }} />
    </div>
  );
}

function Console() {
  const [booted, setBooted] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState([]);
  const scrollRef = useRef(null);
  const idRef = useRef(0);

  const push = useCallback((entry) => {
    idRef.current += 1;
    const id = idRef.current;
    setHistory((h) => [...h, { id, ...entry }]);
  }, []);

  const ask = useCallback(
    async (q) => {
      setBusy(true);
      const scored = scoreChunks(q);
      await new Promise((r) => setTimeout(r, 450));
      if (scored.length) push({ kind: "retrieval", items: scored });
      await new Promise((r) => setTimeout(r, 350));
      push({ kind: "answer", text: localAnswer(scored) });
      setBusy(false);
    },
    [push]
  );

  const run = useCallback(
    (raw) => {
      const trimmed = raw.trim();
      if (!trimmed) return;
      push({ kind: "cmd", text: trimmed });
      const lower = trimmed.toLowerCase();
      const [cmd, arg] = lower.split(/\s+/);
      const say = (text, color) => push({ kind: "text", text, color });
      if (cmd === "help") say(HELP_TEXT);
      else if (cmd === "clear") setHistory([]);
      else if (cmd === "about") say("Manufacturing Quality Engineer at Quanta Manufacturing Nashville. I own process quality from NPI through ramp for Google AI and cloud infrastructure programs — PFMEA, Control Plans, process flows and RCCA to prevent defects, close customer issues and improve yield.");
      else if (cmd === "experience")
        say(["Manufacturing Quality Engineer — Quanta Manufacturing Nashville (Nov 2025–Present)", "  npi/dvt/pvt for air- & liquid-cooled servers and racks", "Supply Chain Analyst — ImEx Cargo LLC (co-op Sep 2024–Apr 2025, analyst Sep–Nov 2025)", "  power bi kpis, supplier scorecards, rca/capa", "Graduate Teaching Assistant — Northeastern University (2024–2025)", "Supply Chain Coordinator — Northeastern University (Dec 2023–May 2024)", "Junior Quality Engineer — Gruhshobha Industries (May 2020–Aug 2021)"].join("\n"));
      else if (cmd === "metrics") say(STATS.map((s) => `${s.v.padEnd(8)} ${s.l}`).join("\n"), T.cyan);
      else if (cmd === "cases" || cmd === "projects") say(CASES.map((c) => `[0${c.id}] ${c.name}`).join("\n") + "\n\ntype: case <n> to open one");
      else if ((cmd === "case" || cmd === "project") && arg) {
        const c = CASES.find((p) => p.id === parseInt(arg.replace(/\D/g, ""), 10));
        if (c) push({ kind: "case", c });
        else say(`no case ${arg} — try: cases`, T.red);
      } else if (cmd === "skills") say(SKILL_GROUPS.map((g) => `${g.label.padEnd(18)}${g.items.slice(0, 6).join(", ")}`).join("\n"));
      else if (cmd === "certs" || cmd === "education") say([...CERTS.map((c) => `✓ ${c.name} — ${c.by}${c.date ? ` (${c.date})` : ""}`), "", "MS Engineering Management — Northeastern University (Aug 2025)", "BE Electronics & Telecommunication — University of Mumbai (May 2023)"].join("\n"));
      else if (cmd === "contact") say(`${EMAIL}\nlinkedin.com/in/siddhay`);
      else if (cmd === "resume") say(`resume available on request — ${EMAIL}`);
      else if (lower === "run 8d" || lower === "8d") say(["D1  form the team", "D2  describe the problem", "D3  contain it — protect the customer now", "D4  find & verify the root cause", "D5  choose permanent corrective actions", "D6  implement & validate", "D7  prevent recurrence — update PFMEA, Control Plan, SOPs", "D8  recognise the team", "", "23 of these closed so far."].join("\n"), T.cyan);
      else if (lower === "sudo hire siddhay") say(["running incoming inspection...", "✓ PFMEA", "✓ 8D / RCCA", "✓ SPC + MSA", "✓ NPI → ramp", "✓ yield +16%", "", "lot accepted. permission granted."].join("\n"), T.green);
      else ask(trimmed);
    },
    [push, ask]
  );

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history, busy]);

  return (
    <Glass style={{ borderRadius: 18, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 16px", borderBottom: `1px solid ${T.border}` }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, boxShadow: `0 0 8px ${T.green}` }} />
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.textDim }}>siddhay@qe-console:~$</span>
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 10.5, color: T.textFaint, letterSpacing: "0.12em" }}>RÉSUMÉ-GROUNDED</span>
      </div>
      <div ref={scrollRef} className="term-scroll" style={{ padding: "18px 20px", minHeight: 250, maxHeight: 440, overflowY: "auto" }}>
        <TypedLines lines={BOOT_LINES} onDone={() => setBooted(true)} />
        {booted && (
          <div style={{ marginTop: 14 }}>
            {history.map((e) => {
              if (e.kind === "cmd") return <div key={e.id} style={{ fontFamily: MONO, fontSize: 13, color: T.amber, margin: "10px 0 4px" }}>$ {e.text}</div>;
              if (e.kind === "text") return <div key={e.id} style={{ fontFamily: MONO, fontSize: 12.5, color: e.color || T.textDim, whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{e.text}</div>;
              if (e.kind === "retrieval")
                return (
                  <div key={e.id} style={{ margin: "4px 0" }}>
                    <div style={{ color: T.textFaint, fontFamily: MONO, fontSize: 10.5, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>trace — matched records</div>
                    {e.items.map((c) => (
                      <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "3px 0", fontFamily: MONO, fontSize: 12 }}>
                        <span style={{ color: T.cyan, minWidth: 56 }}>{c.id}</span>
                        <ScoreBar value={c.score} />
                        <span style={{ color: T.textDim }}>{c.title}</span>
                      </div>
                    ))}
                  </div>
                );
              if (e.kind === "answer") return <div key={e.id} style={{ margin: "8px 0 10px", color: T.text, fontFamily: SANS, fontSize: 14.5, lineHeight: 1.75 }}>{renderAnswer(e.text)}</div>;
              if (e.kind === "case")
                return (
                  <div key={e.id} style={{ margin: "8px 0 12px" }}>
                    <div style={{ color: T.text, fontSize: 14, fontWeight: 600 }}>{e.c.name}</div>
                    <div style={{ color: T.textFaint, fontFamily: MONO, fontSize: 11.5, marginBottom: 4 }}>{e.c.org}</div>
                    <div style={{ color: T.amber, fontFamily: MONO, fontSize: 12, marginBottom: 10 }}>{e.c.metric} · {e.c.metricLabel}</div>
                    <FlowDiagram steps={e.c.flow} compact />
                  </div>
                );
              return null;
            })}
            {busy && <div style={{ color: T.amber, fontFamily: MONO, fontSize: 12.5, margin: "6px 0" }}>tracing records...</div>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "12px 0" }}>
              {SUGGESTIONS.map((s) => (
                <button key={s} className="chip" onClick={() => run(s)} disabled={busy}>{s}</button>
              ))}
            </div>
            <form onSubmit={(ev) => { ev.preventDefault(); if (!input.trim() || busy) return; run(input); setInput(""); }} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: T.amber, fontFamily: MONO, fontSize: 13 }}>$</span>
              <input value={input} onChange={(ev) => setInput(ev.target.value)} placeholder="type help, or ask a question..." disabled={busy} aria-label="Console input" style={{ flex: 1, minWidth: 0, background: "transparent", border: "none", outline: "none", color: T.text, fontFamily: MONO, fontSize: 13 }} />
              <button type="submit" className="btn-amber" disabled={busy}>run</button>
            </form>
          </div>
        )}
      </div>
    </Glass>
  );
}

function useActiveSection(ids, fallback) {
  const [active, setActive] = useState(fallback);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -50% 0px" });
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids.join(",")]);
  return active;
}

function LeftRail({ config }) {
  if (!config) return null;
  return (
    <div key={config.title} className="hide-narrow rail-fade" style={{ position: "fixed", left: 28, top: "50%", transform: "translateY(-50%)", width: 150, zIndex: 10 }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.textFaint, letterSpacing: "0.12em", marginBottom: 10 }}>{config.title}</div>
      {config.items.map((item, i) =>
        config.variant === "log" ? (
          <div key={item} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
            <span style={{ color: T.amber, fontFamily: MONO, fontSize: 10 }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: T.textDim }}>{item}</span>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: T.green, marginLeft: "auto", flexShrink: 0 }} />
          </div>
        ) : (
          <div key={item} style={{ fontFamily: MONO, fontSize: 11.5, color: T.textDim, marginBottom: 7, letterSpacing: "0.04em" }}>{item}</div>
        )
      )}
    </div>
  );
}

function RightRail({ config }) {
  if (!config) return null;
  return (
    <div key={config.title} className="hide-narrow rail-fade" style={{ position: "fixed", right: 28, top: "50%", transform: "translateY(-50%)", width: 160, zIndex: 10 }}>
      <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.textFaint, letterSpacing: "0.12em", marginBottom: 10 }}>{config.title}</div>
      {config.rows.map(([k, v]) => (
        <div key={k} style={{ marginBottom: 9 }}>
          <div style={{ fontFamily: MONO, fontSize: 9.5, color: T.textFaint }}>{k}</div>
          <div style={{ fontFamily: MONO, fontSize: 11.5, color: T.textDim }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

function ExperienceCard({ role, company, dates, location, subtitle, bullets = [], tags = [], current }) {
  return (
    <div style={{ position: "relative", paddingLeft: 28, marginBottom: 18 }}>
      <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 22, width: 11, height: 11, borderRadius: "50%", background: T.bg, border: `2px solid ${current ? T.amber : T.borderStrong}`, boxShadow: current ? `0 0 10px ${T.amber}88` : "none", zIndex: 1 }} />
      <Glass style={{ borderRadius: 18, padding: "20px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
          <div style={{ fontSize: 16.5, fontWeight: 600, color: T.text }}>
            {role} <span style={{ color: T.textDim, fontWeight: 400 }}>· {company}</span>
          </div>
          <div style={{ fontFamily: MONO, fontSize: 11.5, color: T.textFaint }}>{dates}</div>
        </div>
        {location && <div style={{ fontFamily: MONO, fontSize: 11.5, color: T.textFaint, marginBottom: 6 }}>{location}</div>}
        {subtitle && <div style={{ fontFamily: MONO, fontSize: 12.5, color: T.cyan, marginBottom: bullets.length ? 12 : 0 }}>{subtitle}</div>}
        {bullets.length > 0 && (
          <ul style={{ margin: 0, paddingLeft: 18, color: T.textDim, fontSize: 14, lineHeight: 1.7 }}>
            {bullets.map((b, i) => (
              <li key={i} style={{ marginBottom: 6 }}>{b}</li>
            ))}
          </ul>
        )}
        {tags.length > 0 && (
          <div style={{ marginTop: 12 }}>
            {tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </Glass>
    </div>
  );
}

function GateNode({ gate, index, last }) {
  const [ref, inView] = useInView(0.5);
  return (
    <div ref={ref} className="gate">
      <div style={{ fontFamily: MONO, fontSize: 13, letterSpacing: "0.12em", textAlign: "center", padding: "10px 0", borderRadius: 999, border: `1px solid ${inView ? T.amberDim : T.border}`, color: inView ? T.amber : T.textFaint, background: inView ? "rgba(244,183,64,0.06)" : "transparent", transition: `all 0.5s ease ${index * 120}ms` }}>
        {gate.k}
      </div>
      {!last && <span className="gate-arrow" aria-hidden="true">→</span>}
      <div style={{ marginTop: 12, textAlign: "center" }}>
        {gate.tools.map((t) => (
          <div key={t} style={{ fontFamily: MONO, fontSize: 11.5, color: T.textDim, marginBottom: 4 }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

function CaseFile({ c }) {
  return (
    <Glass className="case" style={{ borderRadius: 18, padding: "20px 22px", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.textFaint, letterSpacing: "0.1em" }}>CASE {String(c.id).padStart(2, "0")}</span>
        <span style={{ fontFamily: MONO, fontSize: 11, color: T.textFaint, textAlign: "right" }}>{c.org}</span>
      </div>
      <div style={{ fontSize: 16.5, fontWeight: 600, color: T.text, margin: "8px 0 2px" }}>{c.name}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, margin: "10px 0 8px" }}>
        <span style={{ fontFamily: MONO, fontSize: 24, color: T.amber, fontWeight: 500 }}>{c.metric}</span>
        <span style={{ fontFamily: MONO, fontSize: 11.5, color: T.textFaint }}>{c.metricLabel}</span>
      </div>
      <p style={{ color: T.textDim, fontSize: 14, lineHeight: 1.65, margin: "0 0 16px" }}>{c.tagline}</p>
      <FlowDiagram steps={c.flow} />
      <div style={{ marginTop: 14 }}>
        {c.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </Glass>
  );
}

export default function PortfolioV1() {
  const [navSolid, setNavSolid] = useState(false);
  const active = useActiveSection(NAV, "hero");
  const rail = RAIL[active] || RAIL.hero;

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        html { scroll-behavior: smooth; }
        body { background: ${T.bg}; }
        .page {
          min-height: 100vh; color: ${T.text}; font-family: ${SANS}; background-color: ${T.bg};
          background-image:
            radial-gradient(ellipse 70% 50% at 20% 0%, rgba(120,170,240,0.18), transparent 70%),
            radial-gradient(ellipse 60% 40% at 90% 60%, rgba(80,140,220,0.10), transparent 70%),
            linear-gradient(rgba(140,180,240,0.13) 1px, transparent 1px),
            linear-gradient(90deg, rgba(140,180,240,0.13) 1px, transparent 1px),
            linear-gradient(rgba(140,180,240,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(140,180,240,0.05) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 120px 120px, 120px 120px, 24px 24px, 24px 24px;
          background-attachment: fixed; overflow-x: hidden;
        }
        ::selection { background: ${T.amberDim}; color: ${T.bgDeep}; }
        input::placeholder { color: ${T.textFaint}; }
        a { color: inherit; }
        .wrap { max-width: 880px; margin: 0 auto; padding-left: 32px; padding-right: 32px; }
        @media (max-width: 600px) { .wrap { padding-left: 16px; padding-right: 16px; } }
        .glass { background: ${T.glass}; border: 1px solid ${T.border}; backdrop-filter: blur(14px) saturate(120%); -webkit-backdrop-filter: blur(14px) saturate(120%); box-shadow: 0 20px 60px rgba(2, 8, 20, 0.35), inset 0 1px 0 rgba(255,255,255,0.06); }
        .dim-line { flex: 1; height: 1px; background: ${T.border}; position: relative; }
        .dim-line::after { content: ""; position: absolute; right: 0; top: -4px; width: 1px; height: 9px; background: ${T.borderStrong}; }
        .chip { background: transparent; border: 1px solid ${T.border}; color: ${T.textDim}; font-family: ${MONO}; font-size: 11.5px; padding: 5px 11px; border-radius: 999px; cursor: pointer; transition: border-color 0.2s, color 0.2s; }
        .chip:hover:not(:disabled) { border-color: ${T.cyanDim}; color: ${T.cyan}; }
        .chip:disabled, .btn-amber:disabled { opacity: 0.5; cursor: default; }
        .btn-amber { background: transparent; border: 1px solid ${T.amberDim}; color: ${T.amber}; font-family: ${MONO}; font-size: 12px; padding: 5px 14px; border-radius: 999px; cursor: pointer; text-decoration: none; white-space: nowrap; transition: background 0.2s; }
        .btn-amber:hover:not(:disabled) { background: rgba(244,183,64,0.1); }
        a.link { color: ${T.cyan}; text-decoration: none; border-bottom: 1px solid ${T.cyanDim}; word-break: break-all; }
        a.link:hover { border-color: ${T.cyan}; }
        a.nav { color: ${T.textDim}; text-decoration: none; font-family: ${MONO}; font-size: 12.5px; transition: color 0.2s; }
        a.nav:hover, a.nav.on { color: ${T.text}; }
        @media (max-width: 1440px) { .hide-narrow { display: none !important; } }
        @media (max-width: 860px) { .hide-mobile { display: none !important; } }
        .about-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 36px; align-items: center; }
        @media (max-width: 720px) { .about-grid { grid-template-columns: 1fr; } }
        .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: ${T.border}; border-radius: 18px; overflow: hidden; margin-top: 34px; }
        .stats > div { background: rgba(10, 26, 48, 0.82); padding: 18px 18px 16px; }
        @media (max-width: 600px) { .stats { grid-template-columns: repeat(2, 1fr); } }
        .gates { display: grid; grid-template-columns: repeat(5, 1fr); gap: 22px; }
        .gate { position: relative; }
        .gate-arrow { position: absolute; right: -17px; top: 9px; color: ${T.textFaint}; font-family: ${MONO}; font-size: 13px; }
        @media (max-width: 720px) { .gates { grid-template-columns: 1fr 1fr; } .gate-arrow { display: none; } }
        .notes { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-top: 34px; }
        .cases { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        @media (max-width: 760px) { .cases { grid-template-columns: 1fr; } }
        .creds { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        @media (max-width: 720px) { .creds { grid-template-columns: 1fr; } }
        .titleblock { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; border: 1px solid ${T.border}; border-radius: 14px; overflow: hidden; }
        .titleblock > div { padding: 10px 14px; border-right: 1px solid ${T.border}; }
        .titleblock > div:last-child { border-right: none; }
        @media (max-width: 600px) { .titleblock { grid-template-columns: 1fr 1fr; } .titleblock > div { border-bottom: 1px solid ${T.border}; } }
        .term-scroll::-webkit-scrollbar { width: 6px; }
        .term-scroll::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 4px; }
        .term-scroll { scrollbar-width: thin; scrollbar-color: ${T.border} transparent; }
        @keyframes railFade { from { opacity: 0; } to { opacity: 1; } }
        .rail-fade { animation: railFade 0.5s ease; }
        @keyframes flowIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .flow-node { opacity: 0; animation: flowIn 0.4s ease forwards; transition: border-color 0.2s, color 0.2s; }
        .case:hover .flow-node { border-color: ${T.amberDim}; color: ${T.amber}; }
        @keyframes pulse { 0% { r: 6; opacity: 0.8; } 100% { r: 16; opacity: 0; } }
        .pulse { animation: pulse 1.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } .flow-node { opacity: 1; } }
      `}</style>

      <LeftRail config={rail.left} />
      <RightRail config={rail.right} />

      <nav style={{ position: "sticky", top: 0, zIndex: 20, borderBottom: `1px solid ${navSolid ? T.border : "transparent"}`, background: navSolid ? "rgba(8, 20, 38, 0.72)" : "transparent", backdropFilter: navSolid ? "blur(14px)" : "none", WebkitBackdropFilter: navSolid ? "blur(14px)" : "none", transition: "all 0.25s ease" }}>
        <div className="wrap" style={{ maxWidth: 1100, display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, paddingBottom: 14 }}>
          <a href="#top" style={{ fontFamily: MONO, fontSize: 14, color: T.text, display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <Crosshair size={13} color={T.amber} />
            siddhay<span style={{ color: T.amber }}>.</span>qe
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div className="hide-mobile" style={{ display: "flex", gap: 20 }}>
              {NAV.map((s) => (
                <a key={s} href={`#${s}`} className={`nav ${active === s ? "on" : ""}`}>{s}</a>
              ))}
            </div>
            <a href="#contact" className="btn-amber">contact →</a>
          </div>
        </div>
      </nav>

      <header id="top" className="wrap" style={{ paddingTop: 56, paddingBottom: 40 }}>
        <div style={{ fontFamily: MONO, fontSize: 12, color: T.textFaint, marginBottom: 12, letterSpacing: "0.06em" }}>manufacturing quality engineer · quanta manufacturing nashville</div>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 600, margin: "0 0 14px", lineHeight: 1.15, letterSpacing: "-0.01em" }}>
          <span style={{ color: T.cyan, textShadow: `0 0 18px ${T.cyan}40` }}>Siddhay Deshmukh</span> keeps defects out of AI infrastructure before they ship.
        </h1>
        <p style={{ color: T.textDim, fontSize: 15.5, lineHeight: 1.7, maxWidth: 660, margin: 0 }}>
          I own process quality from NPI through DVT, PVT and production ramp for Google AI and cloud server and rack programs, using PFMEA, Control Plans, SPC and RCCA to prevent defects, close customer issues and lift yield.
        </p>
        <Glass corners style={{ borderRadius: 18, padding: "16px 16px 10px", marginTop: 30 }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6, fontFamily: MONO, fontSize: 10.5, color: T.textFaint, letterSpacing: "0.1em", marginBottom: 6 }}>
            <span>X̄ CHART — PROCESS UNDER CONTROL</span>
            <span>ILLUSTRATIVE</span>
          </div>
          <ControlChart />
        </Glass>
        <div style={{ marginTop: 22 }}>
          <Console />
        </div>
      </header>

      <section id="about" className="wrap" style={{ paddingTop: 60, paddingBottom: 60 }}>
        <SectionLabel n="01">about</SectionLabel>
        <div className="about-grid">
          <Reveal>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 28px)", fontWeight: 600, lineHeight: 1.25, margin: "0 0 16px" }}>Quality is designed into the line, not inspected in at the end.</h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: T.textDim, margin: "0 0 14px" }}>
              At Quanta I support air- and liquid-cooled server and rack builds for Google's AI and cloud programs, running at roughly 120 racks a week. Built GB200, building GB300. My days move between PFMEA reviews, 8D investigations with NVIDIA, Google and suppliers, and the daily FPY numbers that tell me where to look next.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: T.textDim, margin: 0 }}>
              Before that I worked on the supply side, building supplier KPI dashboards and quality SOPs in Boston, and I trained in electronics and telecommunication, so I'm comfortable going from a failing board to the process that built it.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <Glass corners style={{ borderRadius: 22, padding: 8 }}>
              <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", aspectRatio: "4 / 5" }}>
                <img src={WORKBENCH_IMG} alt="Engineering workbench with circuit boards, schematics and test equipment" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "saturate(0.75) hue-rotate(-8deg)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,26,48,0) 50%, rgba(10,26,48,0.85) 100%)" }} />
                <Crosshair size={28} color="rgba(255,255,255,0.7)" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
                <div style={{ position: "absolute", left: 14, bottom: 12, fontFamily: MONO, fontSize: 10.5, color: T.textDim, letterSpacing: "0.12em" }}>FA BENCH · ROOT CAUSE FIRST</div>
              </div>
            </Glass>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <div className="stats">
            {STATS.map((s) => (
              <div key={s.l}>
                <div style={{ fontFamily: MONO, fontSize: 24, color: T.amber, fontWeight: 500 }}>{s.v}</div>
                <div style={{ fontFamily: MONO, fontSize: 11, color: T.textFaint, marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="experience" className="wrap" style={{ paddingTop: 20, paddingBottom: 60 }}>
        <SectionLabel n="02">experience</SectionLabel>
        <div style={{ position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: 5, top: 24, bottom: 24, width: 1, background: T.border }} />
          <Reveal>
            <ExperienceCard
              current
              role="Manufacturing Quality Engineer"
              company="Quanta Manufacturing Nashville"
              dates="Nov 2025 — Present"
              location="Nashville, TN"
              subtitle="Google AI & cloud programs · air- and liquid-cooled servers and racks"
              bullets={[
                "Own process quality through NPI, DVT and PVT at ~120 racks/week; led cross-functional PFMEA reviews that surfaced 22+ failure modes (including safety-critical risks), validated capability with SPC and MSA, and turned findings into Control Plans, process flows and station-level detection controls before ramp.",
                "Built QMN-Google's first RMA workflow from scratch (intake, triage, repair, closure controls), cutting average turnaround from 75 to 40 days.",
                "Closed 23 8Ds through RCCA on assembly, test and vendor failures with NVIDIA, Google and supplier teams using 5-Why and Fishbone; with Amphenol and Google, contained a busbar cable pinching issue causing thermal events and validated the fix with DOEs and assembly trials.",
                "Saved $520K in CBC damages with a post-incident inspection process for the test rack and a repair process that recovered 80% of the CBCs at fault.",
                "Drove daily FPY, cumulative FPY and repair-yield metrics into corrective actions that improved yields by 16% in 5 months; deployed AOI poka-yoke vision systems across 9 stations.",
                "Benchmarked incoming inspection against IPC-A-610 and prior program data, introduced skip-lot criteria from a 5-week failure trend, and maintained incoming QA and repair SOPs under ISO 9001.",
              ]}
              tags={["PFMEA", "Control Plans", "8D / RCCA", "SPC", "MSA", "DOE", "AOI", "IPC-A-610", "ISO 9001"]}
            />
          </Reveal>
          <Reveal>
            <ExperienceCard
              role="Supply Chain Analyst"
              company="ImEx Cargo LLC"
              dates="Co-op Sep 2024 — Apr 2025 · Analyst Sep — Nov 2025"
              location="Boston, MA"
              subtitle="Supplier performance, KPI dashboards and quality SOPs"
              bullets={[
                "Built real-time Power BI dashboards from ERP and CRM data tracking 5+ KPIs — on-time delivery, PO compliance, lead-time variance and cost savings — and wrote supplier scorecards and incoming material quality SOPs that standardized supplier evaluation and vendor audits.",
                "Analyzed shipment and inventory data in SQL and Tableau, and piloted RCA and CAPA on supply chain failures and inventory discrepancies using 5-Why and transaction-level audit trails.",
              ]}
              tags={["Power BI", "SQL", "Tableau", "Supplier scorecards", "RCA / CAPA"]}
            />
          </Reveal>
          <Reveal>
            <ExperienceCard role="Graduate Teaching Assistant" company="Northeastern University" dates="2024 — 2025" location="Boston, MA" subtitle="Course: Engineering Project Management" />
          </Reveal>
          <Reveal>
            <ExperienceCard role="Supply Chain Coordinator" company="Northeastern University" dates="Dec 2023 — May 2024" location="Boston, MA" />
          </Reveal>
          <Reveal>
            <ExperienceCard role="Junior Quality Engineer" company="Gruhshobha Industries" dates="May 2020 — Aug 2021" />
          </Reveal>
        </div>
      </section>

      <section id="process" className="wrap" style={{ paddingTop: 20, paddingBottom: 60 }}>
        <SectionLabel n="03">process</SectionLabel>
        <Reveal>
          <p style={{ color: T.textDim, fontSize: 14.5, lineHeight: 1.7, margin: "0 0 28px", maxWidth: 640 }}>The same loop on every program: build the controls before the volume arrives, then let the data say where the next fix is.</p>
          <Glass corners style={{ borderRadius: 18, padding: "26px 22px" }}>
            <div className="gates">
              {GATES.map((g, i) => (
                <GateNode key={g.k} gate={g} index={i} last={i === GATES.length - 1} />
              ))}
            </div>
          </Glass>
          <div className="notes">
            {METHOD_NOTES.map((d) => (
              <div key={d.q}>
                <div style={{ fontFamily: MONO, fontSize: 13, color: T.amber, marginBottom: 4 }}>{d.q}</div>
                <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.6 }}>→ {d.a}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="cases" className="wrap" style={{ paddingTop: 20, paddingBottom: 60 }}>
        <SectionLabel n="04">case files</SectionLabel>
        <div className="cases">
          {CASES.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 80}>
              <CaseFile c={c} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills" className="wrap" style={{ paddingTop: 20, paddingBottom: 60 }}>
        <SectionLabel n="05">skills</SectionLabel>
        <Reveal>
          {SKILL_GROUPS.map((g, i) => (
            <div key={g.label} style={{ padding: "18px 0", borderTop: i ? `1px solid ${T.border}` : "none" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 10 }}>
                <span style={{ fontFamily: MONO, fontSize: 11.5, color: T.amber }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontSize: 14.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{g.label}</span>
              </div>
              <div style={{ paddingLeft: 30 }}>
                {g.items.map((it) => (
                  <Tag key={it}>{it}</Tag>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section id="credentials" className="wrap" style={{ paddingTop: 20, paddingBottom: 60 }}>
        <SectionLabel n="06">credentials</SectionLabel>
        <Reveal>
          <div className="creds">
            <Glass style={{ borderRadius: 18, padding: "20px 22px" }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.textFaint, letterSpacing: "0.12em", marginBottom: 14 }}>EDUCATION</div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 15.5, fontWeight: 600 }}>MS, Engineering Management</div>
                <div style={{ color: T.textDim, fontSize: 13.5, margin: "2px 0" }}>Northeastern University · Boston, MA</div>
                <div style={{ fontFamily: MONO, fontSize: 11.5, color: T.textFaint }}>Industrial Engineering & Supply Chain Mgmt · Aug 2025</div>
              </div>
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 600 }}>BE, Electronics & Telecommunication</div>
                <div style={{ color: T.textDim, fontSize: 13.5, margin: "2px 0" }}>University of Mumbai</div>
                <div style={{ fontFamily: MONO, fontSize: 11.5, color: T.textFaint }}>May 2023</div>
              </div>
            </Glass>
            <Glass style={{ borderRadius: 18, padding: "20px 22px" }}>
              <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.textFaint, letterSpacing: "0.12em", marginBottom: 14 }}>CERTIFICATIONS & HONORS</div>
              {CERTS.map((c) => (
                <div key={c.name} style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                  <span style={{ color: T.green, fontFamily: MONO, fontSize: 13 }}>✓</span>
                  <div>
                    <div style={{ fontSize: 14.5, fontWeight: 500 }}>{c.name}</div>
                    <div style={{ fontFamily: MONO, fontSize: 11.5, color: T.textFaint }}>
                      {c.by}
                      {c.date && ` · ${c.date}`}
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 10 }}>
                <span style={{ color: T.amber, fontFamily: MONO, fontSize: 13 }}>★</span>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 500 }}>Accident Alarm System</div>
                  <div style={{ fontFamily: MONO, fontSize: 11.5, color: T.textFaint }}>Honor / award</div>
                </div>
              </div>
            </Glass>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <SectionLabel n="07">contact</SectionLabel>
        <Reveal>
          <Glass corners style={{ borderRadius: 18, padding: "26px 24px" }}>
            <p style={{ fontSize: 15, color: T.textDim, margin: "0 0 18px", lineHeight: 1.7 }}>Open to conversations about manufacturing quality, NPI and supplier quality roles, and hard root-cause problems in hardware.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontFamily: MONO, fontSize: 13.5 }}>
              <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a className="link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">linkedin.com/in/siddhay</a>
            </div>
          </Glass>
        </Reveal>
      </section>

      <footer className="wrap" style={{ paddingBottom: 48 }}>
        <div className="titleblock" style={{ fontFamily: MONO }}>
          {[["TITLE", "Portfolio — Manufacturing Quality"], ["DRAWN BY", "S. Deshmukh"], ["REV", "A · 2026"], ["SHEET", "1 of 1"]].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 9.5, color: T.textFaint, letterSpacing: "0.12em" }}>{k}</div>
              <div style={{ fontSize: 12, color: T.textDim, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
