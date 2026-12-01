// VERSION 8 — drive an AGV around a 3D data-centre logistics floor. Each station opens its section.
import React, { useEffect, useRef, useState } from "react";
import { STATS, JOBS, FIXES, GATES, PRINCIPLES, SKILLS, CERTS, EMAIL, LINKEDIN_URL } from "./V7.jsx";
import { createWorld, STATIONS } from "./v8/world.js";

const FONT_URL = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

async function loadFont() {
  if (!document.querySelector(`link[href="${FONT_URL}"]`)) {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_URL;
    document.head.appendChild(l);
  }
  try {
    await Promise.race([
      Promise.all(["900 100px Archivo", "800 40px Archivo", "700 40px Archivo", "600 40px Archivo"].map((f) => document.fonts.load(f))),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch {
    /* fall back to system font */
  }
}

/* -------------------------------------------------------------- */
/*  Panel content per zone                                        */
/* -------------------------------------------------------------- */

function Job({ j, open, onToggle }) {
  const more = j.bullets.length > 0;
  return (
    <div className={`job${open ? " open" : ""}`}>
      <button className="job-head" onClick={more ? onToggle : undefined} aria-expanded={more ? open : undefined} disabled={!more}>
        <span className="job-top">
          <b>{j.role}</b>
          <span>{j.dates}</span>
        </span>
        <span className="job-co">{j.company}{j.place ? ` · ${j.place}` : ""}</span>
        {more && <i aria-hidden="true">{open ? "−" : "+"}</i>}
      </button>
      {open && (
        <div className="job-body">
          {j.lead && <p className="job-lead">{j.lead}</p>}
          <ul>
            {j.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <p className="k">Rack line · Experience</p>
      <h2>Where I've worked</h2>
      {JOBS.map((j, i) => (
        <Job key={j.company + j.role} j={j} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </>
  );
}

function ZoneContent({ zone, passed, go }) {
  if (zone.startsWith("fix-")) {
    const i = Number(zone.slice(4));
    const f = FIXES[i];
    return (
      <>
        <p className="k">Fix {String(i + 1).padStart(2, "0")} · {f.where}</p>
        <h2>{f.title}</h2>
        <div className="result">
          <b>{f.result}</b>
          <span>{f.unit}</span>
        </div>
        <dl>
          <dt>Symptom</dt>
          <dd>{f.symptom}</dd>
          <dt>Fix</dt>
          <dd>{f.fix}</dd>
        </dl>
      </>
    );
  }
  switch (zone) {
    case "experience":
      return <Experience />;
    case "fixes":
      return (
        <>
          <p className="k">Inspection pads · Fixes</p>
          <h2>Problems I've closed</h2>
          <p>Pick one, or park the AGV on its pad, to read the symptom, the fix and the result.</p>
          <ol className="fix-list">
            {FIXES.map((f, i) => (
              <li key={f.title}>
                <button onClick={() => go(`fix-${i}`)}>
                  <b>{f.result}</b> <span>{f.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </>
      );
    case "approach":
      return (
        <>
          <p className="k">Quality gates · Approach</p>
          <h2>Quality is built into the line</h2>
          <div className="gates">
            {GATES.map((g, i) => (
              <div key={g.k} className={`gate${passed[i] ? " ok" : ""}`}>
                <b>{g.k}</b>
                <span>{g.tools.join(" · ")}</span>
                <i>{passed[i] ? "Passed" : "Drive through"}</i>
              </div>
            ))}
          </div>
          {PRINCIPLES.map((p) => (
            <p key={p.q} className="principle">
              <b>{p.q}</b> {p.a}
            </p>
          ))}
        </>
      );
    case "skills":
      return (
        <>
          <p className="k">Parts shelving · Skills</p>
          <h2>Toolkit</h2>
          {SKILLS.map((s) => (
            <div key={s.label} className="skill">
              <b>{s.label}</b>
              <div className="chips">
                {s.items.map((it) => <span key={it}>{it}</span>)}
              </div>
            </div>
          ))}
          <div className="skill">
            <b>Certifications</b>
            {CERTS.map((c) => (
              <p key={c.name} className="cert">
                {c.name} <span>{c.by}</span>
              </p>
            ))}
          </div>
        </>
      );
    case "contact":
      return (
        <>
          <p className="k">Loading dock · Contact</p>
          <h2>Let's talk</h2>
          <p>Open to manufacturing quality, NPI and hardware reliability roles.</p>
          <div className="ctas">
            <a className="btn primary" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </>
      );
    default:
      return (
        <>
          <p className="k">Manufacturing Quality Engineer</p>
          <h2>Siddhay Deshmukh</h2>
          <p>
            I keep AI infrastructure cool and defect-free — owning process quality from NPI through DVT, PVT and ramp
            for Google's air- and liquid-cooled server racks at Quanta Manufacturing Nashville.
          </p>
          <div className="stats">
            {STATS.map((s) => (
              <div key={s.l}>
                <b>{s.v}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </>
      );
  }
}

const zoneTitle = (z) =>
  z.startsWith("fix-") ? FIXES[Number(z.slice(4))].title : { start: "Siddhay Deshmukh", experience: "Experience", fixes: "Fixes", approach: "Approach", skills: "Skills", contact: "Contact" }[z];

// Previous / next stop, so every section can be read in order without driving.
const ORDER = ["start", "experience", "fixes", "approach", "skills", "contact"];
const LABEL = { start: "Start", experience: "Experience", fixes: "Fixes", approach: "Approach", skills: "Skills", contact: "Contact" };
function neighbours(zone) {
  if (zone.startsWith("fix-")) {
    const i = Number(zone.slice(4));
    return [
      i > 0 ? { id: `fix-${i - 1}`, label: `Fix ${i}` } : { id: "fixes", label: "All fixes" },
      i < FIXES.length - 1 ? { id: `fix-${i + 1}`, label: `Fix ${i + 2}` } : { id: "approach", label: "Approach" },
    ];
  }
  const k = ORDER.indexOf(zone);
  const prev = k > 0 ? { id: ORDER[k - 1], label: LABEL[ORDER[k - 1]] } : null;
  const next = zone === "fixes" ? { id: "fix-0", label: "Fix 1" } : k < ORDER.length - 1 ? { id: ORDER[k + 1], label: LABEL[ORDER[k + 1]] } : null;
  return [prev, next];
}

/* -------------------------------------------------------------- */
/*  Joystick                                                      */
/* -------------------------------------------------------------- */

function Joystick({ world }) {
  const ref = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const R = 46;
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2);
    let dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    if (d > R) {
      dx = (dx / d) * R;
      dy = (dy / d) * R;
    }
    setKnob({ x: dx, y: dy });
    world.current?.setStick(dx / R, dy / R, true);
  };
  const end = () => {
    setKnob({ x: 0, y: 0 });
    world.current?.setStick(0, 0, false);
  };
  return (
    <div
      ref={ref}
      className="stick"
      aria-label="Drive joystick"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={(e) => e.buttons && move(e)}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div className="knob" style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
    </div>
  );
}

/* -------------------------------------------------------------- */
/*  Page                                                          */
/* -------------------------------------------------------------- */

export default function PortfolioV8() {
  const canvasRef = useRef(null);
  const world = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zone, setZone] = useState("start");
  const [passed, setPassed] = useState(GATES.map(() => false));
  const [sheet, setSheet] = useState(false);
  const [touch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const openNext = useRef(false);

  useEffect(() => {
    if (!hasWebGL()) {
      setFailed(true);
      return;
    }
    let disposed = false;
    loadFont().then(() => {
      if (disposed) return;
      try {
        world.current = createWorld(canvasRef.current, {
          fixes: FIXES,
          gates: GATES,
          skills: SKILLS,
          email: EMAIL,
          onZone: (z) => {
            setZone(z);
            setSheet(openNext.current);
            openNext.current = false;
          },
          onGates: setPassed,
          onReady: () => setTimeout(() => setReady(true), 150),
        });
      } catch (err) {
        console.error(err);
        setFailed(true);
      }
    });
    return () => {
      disposed = true;
      world.current?.dispose();
      world.current = null;
    };
  }, []);

  // Jumping from a menu opens the reading sheet straight away on small screens.
  const go = (id) => {
    const narrow = window.innerWidth <= 900;
    openNext.current = narrow;
    setSheet(narrow);
    world.current?.teleport(id);
    if (!narrow) canvasRef.current?.focus({ preventScroll: true });
  };
  const [prev, next] = neighbours(zone);
  const activeStation = zone.startsWith("fix-") ? "fixes" : zone;

  if (failed) {
    return (
      <div className="v8">
        <style>{CSS}</style>
        <div className="fallback">
          <p>This view needs WebGL, which isn't available in this browser.</p>
          <a className="btn primary" href="?v=7">Open the classic site</a>
        </div>
      </div>
    );
  }

  return (
    <div className="v8">
      <style>{CSS}</style>
      <canvas ref={canvasRef} className="scene" tabIndex={0} aria-label="3D data-centre floor. Click the floor or a station to drive there, or use W A S D and the arrow keys." />

      <header className="bar">
        <span className="brand"><i />Siddhay Deshmukh</span>
        <nav className="stations" aria-label="Stations">
          {STATIONS.map((s) => (
            <button key={s.id} className={activeStation === s.id ? "on" : ""} onClick={() => go(s.id)}>
              {s.label}
            </button>
          ))}
        </nav>
        <a className="classic" href="?v=7">Classic site</a>
      </header>

      <aside className={`panel${sheet ? " open" : ""}`} aria-live="polite">
        <div className="panel-peek">
          <span>{zoneTitle(zone)}</span>
          <button onClick={() => setSheet((s) => !s)}>{sheet ? "Close" : "Read"}</button>
        </div>
        <div className="panel-body" key={zone}>
          <ZoneContent zone={zone} passed={passed} go={go} />
          <div className="panel-nav">
            {prev ? <button onClick={() => go(prev.id)}>← {prev.label}</button> : <span />}
            {next && <button className="next" onClick={() => go(next.id)}>{next.label} →</button>}
          </div>
        </div>
      </aside>

      {touch ? (
        <Joystick world={world} />
      ) : (
        <div className="keys" aria-hidden="true">
          <span><kbd>Click</kbd> the floor or a station to drive · hold to steer</span>
          <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> also work</span>
        </div>
      )}

      <div className={`loader${ready ? " done" : ""}`}>
        <p className="k">Manufacturing Quality Engineer</p>
        <p className="name">Siddhay Deshmukh</p>
        <div className="track"><div /></div>
        <p className="sub">Powering up the floor</p>
      </div>
    </div>
  );
}

const CSS = `
.v8{position:fixed;inset:0;overflow:hidden;background:#1d3f78;font-family:Archivo,system-ui,sans-serif;color:#0C2350;-webkit-font-smoothing:antialiased}
.v8 *{box-sizing:border-box}
.v8 .scene{position:absolute;inset:0;width:100%;height:100%;display:block;outline:none;touch-action:none}
.v8 a{color:inherit}

/* top bar */
.v8 .bar{position:absolute;top:16px;left:16px;right:16px;display:flex;align-items:center;gap:12px;pointer-events:none}
.v8 .bar > *{pointer-events:auto}
.v8 .brand,.v8 .stations,.v8 .classic{background:rgba(244,249,255,.88);backdrop-filter:blur(14px) saturate(1.3);-webkit-backdrop-filter:blur(14px) saturate(1.3);border:1px solid rgba(255,255,255,.7);box-shadow:0 8px 28px rgba(8,24,60,.22);border-radius:999px}
.v8 .brand{display:flex;align-items:center;gap:9px;padding:10px 16px;font-weight:800;font-size:15px;white-space:nowrap}
.v8 .brand i{width:8px;height:8px;border-radius:50%;background:#1D5FD0}
.v8 .stations{display:flex;gap:2px;padding:4px;margin:0 auto;overflow-x:auto;scrollbar-width:none}
.v8 .stations::-webkit-scrollbar{display:none}
.v8 .stations button{font:600 14px Archivo,system-ui,sans-serif;color:#3A4E73;background:none;border:0;border-radius:999px;padding:8px 14px;cursor:pointer;white-space:nowrap}
.v8 .stations button:hover{color:#0C2350;background:rgba(29,95,208,.08)}
.v8 .stations button.on{background:#0C2350;color:#F2F8FF}
.v8 .classic{padding:10px 16px;font-weight:600;font-size:14px;text-decoration:none;white-space:nowrap}

/* zone panel */
.v8 .panel{position:absolute;top:84px;right:16px;width:420px;max-height:calc(100% - 168px);display:flex;flex-direction:column;background:rgba(247,250,255,.96);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.8);border-radius:20px;box-shadow:0 18px 50px rgba(8,24,60,.28)}
.v8 .panel-peek{display:none}
.v8 .panel-body{overflow:auto;padding:26px 28px 20px;animation:v8in .3s ease both;scrollbar-width:thin}
@keyframes v8in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.v8 .k{margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#1D5FD0}
.v8 h2{margin:0 0 14px;font-size:30px;line-height:1.05;font-weight:900;font-stretch:88%;letter-spacing:-.01em}
.v8 .panel p{font-size:15px;line-height:1.55;color:#3A4E73;margin:0 0 12px}
.v8 .panel .hint{font-size:13px;color:#5d6f90;margin-top:14px}
.v8 .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}
.v8 .stats div{background:#fff;border:1px solid #dbe5f3;border-radius:12px;padding:10px}
.v8 .stats b{display:block;font-size:19px;font-weight:900;font-stretch:90%}
.v8 .stats span{font-size:11.5px;color:#5d6f90;line-height:1.3;display:block}
.v8 .job{border-top:1px solid #e2e9f4}
.v8 .job-head{position:relative;display:block;width:100%;text-align:left;background:none;border:0;padding:14px 30px 14px 0;font:inherit;color:inherit;cursor:pointer}
.v8 .job-head:disabled{cursor:default;color:inherit}
.v8 .job-head i{position:absolute;right:2px;top:14px;font-style:normal;font-size:20px;line-height:1;color:#1D5FD0}
.v8 .job-top{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.v8 .job-top b{font-size:16px}
.v8 .job-top span{font-size:12px;color:#5d6f90;text-align:right;flex:none;max-width:45%}
.v8 .job-co{display:block;margin-top:3px;font-size:13.5px;font-weight:600;color:#1D5FD0}
.v8 .job-body{padding:0 0 14px}
.v8 .panel .job-lead{margin:0 0 8px;font-size:14px}
.v8 .job ul{margin:0;padding-left:18px;color:#3A4E73;font-size:14px;line-height:1.55}
.v8 .job li{margin:5px 0}
.v8 .result{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:2px 0 14px}
.v8 .result b{font-size:40px;font-weight:900;font-stretch:88%;color:#1D5FD0;line-height:1}
.v8 .result span{font-size:14px;color:#3A4E73}
.v8 dl{margin:0}
.v8 dt{font-size:11.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#5d6f90;margin-top:10px}
.v8 dd{margin:3px 0 0;font-size:15px;line-height:1.5;color:#0C2350}
.v8 .fix-list{margin:0;padding:0;list-style:none}
.v8 .fix-list li{border-top:1px solid #e2e9f4}
.v8 .fix-list button{display:flex;gap:12px;align-items:baseline;width:100%;text-align:left;padding:11px 4px;background:none;border:0;border-radius:8px;font:inherit;font-size:14.5px;color:#3A4E73;cursor:pointer}
.v8 .fix-list button:hover{background:rgba(29,95,208,.06);color:#0C2350}
.v8 .fix-list b{min-width:84px;color:#1D5FD0;font-weight:800}
.v8 .gates{display:grid;gap:6px;margin-bottom:14px}
.v8 .gate{display:grid;grid-template-columns:70px 1fr auto;gap:8px;align-items:center;background:#fff;border:1px solid #dbe5f3;border-radius:12px;padding:9px 12px;font-size:13px;color:#3A4E73}
.v8 .gate b{color:#0C2350;font-size:15px}
.v8 .gate i{font-style:normal;font-size:11.5px;font-weight:700;color:#b06a2c}
.v8 .gate.ok{border-color:#8DF3C1;background:#f0fff7}
.v8 .gate.ok i{color:#1c8a55}
.v8 .panel .principle{font-size:14px}
.v8 .principle b{color:#0C2350}
.v8 .skill{padding:10px 0;border-top:1px solid #dbe5f3}
.v8 .skill > b{display:block;font-size:14px;margin-bottom:7px}
.v8 .chips{display:flex;flex-wrap:wrap;gap:6px}
.v8 .chips span{font-size:12.5px;background:#fff;border:1px solid #dbe5f3;border-radius:999px;padding:4px 10px;color:#3A4E73}
.v8 .panel .cert{margin:0 0 6px;font-size:14px;color:#0C2350}
.v8 .cert span{display:block;font-size:12px;color:#5d6f90}
.v8 .ctas{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.v8 .panel-nav{display:flex;justify-content:space-between;gap:10px;margin-top:22px;padding-top:16px;border-top:1px solid #e2e9f4}
.v8 .panel-nav button{font:700 13.5px Archivo,system-ui,sans-serif;padding:10px 14px;border-radius:999px;border:1px solid #d3deee;background:#fff;color:#0C2350;cursor:pointer}
.v8 .panel-nav button.next{background:#0C2350;color:#F2F8FF;border-color:#0C2350;margin-left:auto}
.v8 .panel-nav button:hover{filter:brightness(1.08)}
.v8 .btn{display:block;text-align:center;padding:13px 16px;border-radius:12px;border:1px solid #c9d6ea;background:#fff;font-weight:700;font-size:14.5px;text-decoration:none;color:#0C2350;word-break:break-all}
.v8 .btn.primary{background:#0C2350;color:#F2F8FF;border-color:#0C2350}

/* controls */
.v8 .keys{position:absolute;left:16px;bottom:16px;display:flex;gap:16px;flex-wrap:wrap;padding:10px 14px;border-radius:14px;background:rgba(12,35,80,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#E6F0FF;font-size:13px}
.v8 kbd{display:inline-block;min-width:22px;text-align:center;font:700 11.5px Archivo,system-ui,sans-serif;padding:3px 5px;margin-right:3px;border-radius:6px;background:rgba(244,249,255,.92);color:#0C2350}
.v8 .stick{position:absolute;left:20px;bottom:24px;width:124px;height:124px;border-radius:50%;background:rgba(244,249,255,.28);border:1px solid rgba(255,255,255,.6);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:grid;place-items:center;touch-action:none;z-index:3}
.v8 .knob{width:54px;height:54px;border-radius:50%;background:rgba(244,249,255,.95);box-shadow:0 6px 18px rgba(8,24,60,.3);pointer-events:none}

/* loader */
.v8 .loader{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:#EAF2FD;transition:opacity .7s ease,visibility .7s}
.v8 .loader.done{opacity:0;visibility:hidden}
.v8 .loader .name{margin:0;font-size:clamp(34px,7vw,64px);font-weight:900;font-stretch:85%;letter-spacing:-.02em}
.v8 .loader .track{width:180px;height:3px;border-radius:3px;background:#d3e0f2;overflow:hidden;margin:14px 0 6px}
.v8 .loader .track div{height:100%;width:40%;background:#1D5FD0;border-radius:3px;animation:v8load 1.1s ease-in-out infinite}
@keyframes v8load{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
.v8 .loader .sub{margin:0;font-size:13px;color:#5d6f90}
.v8 .fallback{position:absolute;inset:0;display:grid;place-content:center;gap:16px;text-align:center;padding:24px;background:#EAF2FD}

/* tablets and phones */
@media (max-width:900px){
  .v8 .bar{flex-wrap:wrap;top:12px;left:12px;right:12px;gap:8px}
  .v8 .brand{order:1}
  .v8 .classic{order:2;margin-left:auto}
  .v8 .stations{order:3;width:100%;margin:0}
  .v8 .panel{top:auto;bottom:16px;right:12px;left:160px;width:auto;max-height:none}
  .v8 .panel-peek{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 12px 12px 16px;font-weight:800;font-size:15px}
  .v8 .panel-peek span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .v8 .panel-peek button{flex:none;font:700 13px Archivo,system-ui,sans-serif;border:0;border-radius:999px;padding:8px 14px;background:#0C2350;color:#F2F8FF;cursor:pointer}
  .v8 .panel-body{display:none;padding-top:4px}
  .v8 .panel.open{left:12px;max-height:calc(100% - 140px);z-index:5}
  .v8 .panel.open .panel-body{display:block;flex:1}
  .v8 .keys{display:none}
  .v8 .stick{bottom:16px;left:16px}
}
@media (max-width:900px) and (pointer:fine){
  .v8 .panel{left:12px}
}
@media (max-width:420px){
  .v8 .brand{font-size:14px;padding:9px 13px}
  .v8 .classic{font-size:13px;padding:9px 13px}
  .v8 .stations button{font-size:13px;padding:7px 11px}
  .v8 .panel{left:152px}
  .v8 .stick{width:116px;height:116px}
  .v8 h2{font-size:24px}
}
@media (prefers-reduced-motion:reduce){
  .v8 .panel-body,.v8 .loader .track div{animation:none}
}
`;
