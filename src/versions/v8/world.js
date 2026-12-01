// VERSION 8 — 3D data-centre logistics floor. You drive an AGV (automated guided vehicle)
// between stations: rack aisles (experience), inspection pads (fixes), quality gates (approach),
// parts shelving (skills) and the loading dock (contact).
import * as THREE from "three";
import * as CANNON from "cannon-es";

const P = {
  floor: 0x1d3f78,
  ice: 0xeef5ff,
  frost: 0xd8e8fb,
  steel: 0x9db3d6,
  navy: 0x152f5c,
  dark: 0x0c2350,
  cold: 0x8eebff,
  warm: 0xffae73,
  pass: 0x8df3c1,
  carton: 0xd9c4a3,
};
const FONT = "Archivo, system-ui, sans-serif";

/* -------------------------------------------------------------- */
/*  Layout                                                        */
/* -------------------------------------------------------------- */

// Where the AGV is placed when a station is picked from the menu (h = heading, PI = facing north).
export const STATIONS = [
  { id: "start", label: "Start", x: 0, z: 6, h: Math.PI },
  { id: "experience", label: "Experience", x: -10, z: -21.5, h: -Math.PI / 2 },
  { id: "fixes", label: "Fixes", x: 24.5, z: -10.5, h: Math.PI },
  { id: "approach", label: "Approach", x: -23, z: 24, h: Math.PI / 2 },
  { id: "skills", label: "Skills", x: -17, z: 12.5, h: -Math.PI / 2 },
  { id: "contact", label: "Contact", x: 30, z: 10.5, h: Math.PI },
];

const ZONES = [
  { id: "experience", minX: -42, maxX: -8, minZ: -32, maxZ: -11 },
  { id: "fixes", minX: 9, maxX: 41, minZ: -32, maxZ: -9 },
  { id: "approach", minX: -26, maxX: 26, minZ: 19, maxZ: 30 },
  { id: "skills", minX: -43, maxX: -11, minZ: 2, maxZ: 16 },
  { id: "contact", minX: 19, maxX: 41, minZ: 1, maxZ: 18 },
];

const PAD_X = [14, 21, 28, 35];
const PAD_Z = [-26, -16];
const GATE_X = [-16, -8, 0, 8, 16];
const GATE_Z = 24;
const BOUNDS = { minX: -46, maxX: 46, minZ: -36, maxZ: 34 };

/* -------------------------------------------------------------- */
/*  Canvas text helpers                                           */
/* -------------------------------------------------------------- */

function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// Shrinks the font until the text fits maxW.
function fitText(g, text, size, weight, maxW) {
  let s = size;
  do {
    g.font = `${weight} ${s}px ${FONT}`;
    s -= 2;
  } while (g.measureText(text).width > maxW && s > 10);
}

function gridTexture() {
  const t = canvasTexture(1024, 1024, (g, w) => {
    g.fillStyle = "#1d3f78";
    g.fillRect(0, 0, w, w);
    const minor = w / 10;
    g.strokeStyle = "rgba(214,233,255,0.07)";
    g.lineWidth = 2;
    for (let i = 0; i <= 10; i++) {
      g.beginPath();
      g.moveTo(i * minor, 0);
      g.lineTo(i * minor, w);
      g.moveTo(0, i * minor);
      g.lineTo(w, i * minor);
      g.stroke();
    }
    g.strokeStyle = "rgba(214,233,255,0.18)";
    g.lineWidth = 3;
    for (const p of [0, w / 2]) {
      g.beginPath();
      g.moveTo(p, 0);
      g.lineTo(p, w);
      g.moveTo(0, p);
      g.lineTo(w, p);
      g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(20, 20); // 200 units / 10 units per tile
  return t;
}

/* -------------------------------------------------------------- */
/*  World                                                         */
/* -------------------------------------------------------------- */

export function createWorld(canvas, { fixes, gates, skills, email, onZone, onGates, onReady }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(P.floor);
  scene.fog = new THREE.Fog(P.floor, 60, 110);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 300);

  scene.add(new THREE.HemisphereLight(0xe6f0ff, 0x2a4f8e, 2.0));
  const sun = new THREE.DirectionalLight(0xffffff, 1.3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 40, bottom: -40, near: 1, far: 100 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);

  const physics = new CANNON.World({ gravity: new CANNON.Vec3(0, -22, 0) });
  physics.defaultContactMaterial.friction = 0.35;
  physics.defaultContactMaterial.restitution = 0.15;
  physics.addBody(new CANNON.Body({ type: CANNON.Body.STATIC, shape: new CANNON.Plane(), quaternion: new CANNON.Quaternion().setFromEuler(-Math.PI / 2, 0, 0) }));

  const mats = {
    ice: new THREE.MeshStandardMaterial({ color: P.ice, roughness: 0.85 }),
    frost: new THREE.MeshStandardMaterial({ color: P.frost, roughness: 0.9 }),
    steel: new THREE.MeshStandardMaterial({ color: P.steel, roughness: 0.6, metalness: 0.3 }),
    navy: new THREE.MeshStandardMaterial({ color: P.navy, roughness: 0.7 }),
    dark: new THREE.MeshStandardMaterial({ color: P.dark, roughness: 0.6 }),
    cold: new THREE.MeshStandardMaterial({ color: P.cold, emissive: P.cold, emissiveIntensity: 0.8 }),
    warm: new THREE.MeshStandardMaterial({ color: P.warm, emissive: P.warm, emissiveIntensity: 0.7 }),
    carton: new THREE.MeshStandardMaterial({ color: P.carton, roughness: 0.95 }),
    coneMat: new THREE.MeshStandardMaterial({ color: P.warm, roughness: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: P.cold, transparent: true, opacity: 0.55, roughness: 0.15 }),
  };

  const box = (w, h, d, mat, x, y, z, parent = scene) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // Static obstacles: an AABB for the AGV plus a cannon body so props bounce off them.
  const statics = [];
  const addStatic = (x, z, w, d, h = 2) => {
    statics.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
    const b = new CANNON.Body({ type: CANNON.Body.STATIC, shape: new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2)) });
    b.position.set(x, h / 2, z);
    physics.addBody(b);
  };

  // The camera looks down at ~49°, which squashes the floor vertically; floor lettering is
  // stretched by the same amount so it reads with normal proportions.
  const FLOOR_STRETCH = 1.33;
  const decal = (tex, w, h, x, z, stretch = true) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, stretch ? h * FLOOR_STRETCH : h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.02, z);
    m.renderOrder = 1;
    scene.add(m);
    return m;
  };

  const sign = (tex, w, h, x, y, z, parent = scene) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  /* ---------- floor ---------- */
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ map: gridTexture(), roughness: 1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Painted boundary of the hall.
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xd6e9ff, transparent: true, opacity: 0.5 });
  const { minX, maxX, minZ, maxZ } = BOUNDS;
  for (const [w, d, x, z] of [
    [maxX - minX, 0.15, 0, minZ], [maxX - minX, 0.15, 0, maxZ],
    [0.15, maxZ - minZ, minX, (minZ + maxZ) / 2], [0.15, maxZ - minZ, maxX, (minZ + maxZ) / 2],
  ]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lineMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.015, z);
    scene.add(m);
  }

  // Hall wall: low frosted barrier around the edge (keeps cartons in, reads as the hall boundary).
  for (const [w, d, x, z] of [
    [maxX - minX + 2, 1, 0, minZ - 1.5], [maxX - minX + 2, 1, 0, maxZ + 1.5],
    [1, maxZ - minZ + 2, minX - 1.5, (minZ + maxZ) / 2], [1, maxZ - minZ + 2, maxX + 1.5, (minZ + maxZ) / 2],
  ]) {
    box(w, 0.6, d, mats.frost, x, 0.3, z);
    addStatic(x, z, w, d, 0.6);
  }

  /* ---------- floor lettering ---------- */
  const nameTex = canvasTexture(2048, 560, (g, w, h) => {
    g.textAlign = "center";
    g.fillStyle = "rgba(142,235,255,0.95)";
    g.font = `700 64px ${FONT}`;
    g.letterSpacing = "18px";
    g.fillText("MANUFACTURING QUALITY ENGINEER", w / 2, 90);
    g.letterSpacing = "0px";
    g.fillStyle = "rgba(240,247,255,0.94)";
    fitText(g, "SIDDHAY DESHMUKH", 260, 900, w - 80);
    g.fillText("SIDDHAY DESHMUKH", w / 2, 340);
  });
  decal(nameTex, 20, 5.45, 0, -1.0);

  const zoneLabel = (title, sub, x, z, w = 12) => {
    const tex = canvasTexture(1024, 220, (g, cw) => {
      g.textAlign = "left";
      g.fillStyle = "rgba(240,247,255,0.9)";
      fitText(g, title, 110, 900, cw - 20);
      g.fillText(title, 10, 110);
      g.fillStyle = "rgba(142,235,255,0.9)";
      g.font = `700 46px ${FONT}`;
      g.fillText(sub, 12, 190);
    });
    decal(tex, w, w * 0.215, x, z);
  };
  zoneLabel("EXPERIENCE", "RACK LINE", -33, -9.5, 10);
  zoneLabel("FIXES", "INSPECTION PADS", 13, -7.6, 8);
  zoneLabel("APPROACH", "QUALITY GATES", -16, 31.4, 10);
  zoneLabel("SKILLS", "PARTS SHELVING", -39, 14.6, 8);
  zoneLabel("CONTACT", "LOADING DOCK", 22, 16.6, 8);

  /* ---------- experience: rack line ---------- */
  const anim = []; // per-frame callbacks for the few moving parts
  const ledMat = new THREE.MeshBasicMaterial({ color: P.cold });
  const ledWarm = new THREE.MeshBasicMaterial({ color: P.pass });
  const rack = (x, z, facing) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = facing;
    box(1.9, 3.4, 1.5, mats.navy, 0, 1.7, 0, g);
    box(1.95, 0.18, 1.55, mats.frost, 0, 3.45, 0, g); // frost cap
    for (let i = 0; i < 9; i++) {
      const sled = box(1.6, 0.22, 0.04, mats.dark, 0, 0.5 + i * 0.32, 0.76, g);
      sled.castShadow = false;
      const led = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.06), i % 4 === 1 ? ledWarm : ledMat);
      led.position.set(0.62, 0.5 + i * 0.32, 0.79);
      g.add(led);
    }
    scene.add(g);
  };
  for (let i = 0; i < 10; i++) {
    const x = -36 + i * 2.1;
    rack(x, -26, 0);
    rack(x, -17, Math.PI);
  }
  addStatic(-26.55, -26, 21.2, 1.6, 3.4);
  addStatic(-26.55, -17, 21.2, 1.6, 3.4);

  // CDU (coolant distribution unit) at the far end of the aisle, with a slowly turning impeller.
  box(2.4, 3, 3.6, mats.ice, -39.5, 1.5, -21.5);
  addStatic(-39.5, -21.5, 2.4, 3.6, 3);
  const fan = new THREE.Group();
  fan.position.set(-38.27, 1.9, -21.5);
  fan.rotation.y = Math.PI / 2;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.07, 8, 32), mats.steel);
  fan.add(ring);
  const blades = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.66, 0.04), mats.dark);
    b.position.y = 0.33;
    const arm = new THREE.Group();
    arm.rotation.z = (i / 5) * Math.PI * 2;
    arm.add(b);
    blades.add(arm);
  }
  fan.add(blades);
  scene.add(fan);
  anim.push((dt) => (blades.rotation.z -= dt * 1.4));

  // Coolant lines along both rows with a slow flow pattern.
  const flowTex = canvasTexture(256, 32, (g, w, h) => {
    g.fillStyle = "#4fb6d6";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#d6f9ff";
    g.fillRect(0, 0, w * 0.35, h);
  });
  flowTex.wrapS = flowTex.wrapT = THREE.RepeatWrapping;
  flowTex.repeat.set(26, 1);
  const flowMat = new THREE.MeshStandardMaterial({ map: flowTex, emissiveMap: flowTex, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.3 });
  const pipe = (pts) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, "catmullrom", 0.05);
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.16, 10, false), flowMat);
    m.castShadow = true;
    scene.add(m);
  };
  pipe([[-38.2, 1.0, -21.0], [-37, 0.2, -20.2], [-36.5, 0.2, -19.7], [-15, 0.2, -19.7]]);
  pipe([[-38.2, 1.0, -22.0], [-37, 0.2, -22.8], [-36.5, 0.2, -23.3], [-15, 0.2, -23.3]]);
  anim.push((dt) => (flowTex.offset.x -= dt * 0.5));

  /* ---------- fixes: inspection pads ---------- */
  const pads = [];
  const padTex = canvasTexture(256, 256, (g, w) => {
    g.fillStyle = "rgba(214,233,255,0.16)";
    g.fillRect(0, 0, w, w);
    g.strokeStyle = "rgba(240,247,255,0.85)";
    g.lineWidth = 10;
    g.strokeRect(8, 8, w - 16, w - 16);
    g.setLineDash([18, 14]);
    g.lineWidth = 5;
    g.strokeStyle = "rgba(255,174,115,0.9)";
    g.strokeRect(34, 34, w - 68, w - 68);
  });
  fixes.slice(0, 8).forEach((f, i) => {
    const x = PAD_X[i % 4];
    const z = PAD_Z[Math.floor(i / 4)];
    const pad = decal(padTex, 3.6, 3.6, x, z, false);
    pads.push({ i, x, z, mesh: pad });
    // Sign behind the pad: the result in big type, readable from the camera.
    const tex = canvasTexture(640, 400, (g, w, h) => {
      g.fillStyle = "rgba(244,249,255,0.96)";
      roundRect(g, 0, 0, w, h, 34);
      g.fill();
      g.textAlign = "left";
      g.fillStyle = "#1D5FD0";
      g.font = `700 30px ${FONT}`;
      g.fillText(`0${i + 1}  ·  ${f.where.toUpperCase()}`.slice(0, 40), 36, 64);
      g.fillStyle = "#0C2350";
      fitText(g, f.result, 150, 900, w - 72);
      g.fillText(f.result, 32, 210);
      g.fillStyle = "#3A4E73";
      fitText(g, f.unit, 34, 600, w - 72);
      g.fillText(f.unit, 36, 262);
      g.fillStyle = "#0C2350";
      fitText(g, f.title, 42, 800, w - 72);
      g.fillText(f.title, 36, 350);
    });
    box(0.18, 2.6, 0.18, mats.steel, x - 1.3, 1.3, z - 2.1);
    box(0.18, 2.6, 0.18, mats.steel, x + 1.3, 1.3, z - 2.1);
    sign(tex, 3.2, 2, x, 2.75, z - 2.0);
    addStatic(x, z - 2.1, 2.9, 0.3, 2.6);
  });

  /* ---------- approach: quality gates ---------- */
  const gateLamps = [];
  const gateLampMat = () => new THREE.MeshStandardMaterial({ color: P.warm, emissive: P.warm, emissiveIntensity: 0.9 });
  // Painted lane through the gates.
  for (const dz of [-2.6, 2.6]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(44, 0.14), lineMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.016, GATE_Z + dz);
    scene.add(m);
  }
  gates.forEach((gate, i) => {
    const x = GATE_X[i];
    box(0.5, 3.6, 0.5, mats.ice, x, 1.8, GATE_Z - 2.9);
    box(0.5, 3.6, 0.5, mats.ice, x, 1.8, GATE_Z + 2.9);
    box(0.6, 0.5, 6.3, mats.ice, x, 3.85, GATE_Z);
    addStatic(x, GATE_Z - 2.9, 0.5, 0.5, 3.6);
    addStatic(x, GATE_Z + 2.9, 0.5, 0.5, 3.6);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), gateLampMat());
    lamp.position.set(x, 4.35, GATE_Z);
    scene.add(lamp);
    gateLamps.push(lamp);
    const tex = canvasTexture(512, 300, (g, w, h) => {
      g.fillStyle = "rgba(244,249,255,0.96)";
      roundRect(g, 0, 0, w, h, 30);
      g.fill();
      g.textAlign = "center";
      g.fillStyle = "#1D5FD0";
      g.font = `700 34px ${FONT}`;
      g.fillText(`GATE ${i + 1}`, w / 2, 64);
      g.fillStyle = "#0C2350";
      fitText(g, gate.k.toUpperCase(), 110, 900, w - 40);
      g.fillText(gate.k.toUpperCase(), w / 2, 175);
      g.fillStyle = "#3A4E73";
      fitText(g, gate.tools.join(" · "), 32, 600, w - 40);
      g.fillText(gate.tools.join(" · "), w / 2, 250);
    });
    sign(tex, 3.8, 2.23, x, 2.0, GATE_Z + 3.3);
  });

  /* ---------- skills: parts shelving ---------- */
  const binColors = [0x8eebff, 0xd8e8fb, 0xffae73, 0x8df3c1];
  skills.forEach((s, i) => {
    const x = -38 + i * 6;
    const z = 8;
    box(0.14, 3.2, 1.3, mats.steel, x - 2.3, 1.6, z);
    box(0.14, 3.2, 1.3, mats.steel, x + 2.3, 1.6, z);
    for (let l = 0; l < 3; l++) {
      box(4.7, 0.1, 1.3, mats.steel, x, 0.35 + l * 1.05, z);
      for (let b = 0; b < 4; b++) {
        const bin = box(0.95, 0.55, 1, new THREE.MeshStandardMaterial({ color: binColors[(b + l + i) % 4], roughness: 0.8 }), x - 1.6 + b * 1.07, 0.68 + l * 1.05, z + 0.1);
        bin.castShadow = false;
      }
    }
    addStatic(x, z, 4.8, 1.4, 3.2);
    const tex = canvasTexture(640, 170, (g, w, h) => {
      g.fillStyle = "rgba(244,249,255,0.96)";
      roundRect(g, 0, 0, w, h, 26);
      g.fill();
      g.textAlign = "center";
      g.fillStyle = "#0C2350";
      fitText(g, s.label.toUpperCase(), 64, 900, w - 40);
      g.fillText(s.label.toUpperCase(), w / 2, 92);
      g.fillStyle = "#1D5FD0";
      g.font = `700 28px ${FONT}`;
      g.fillText(`${s.items.length} SKILLS`, w / 2, 140);
    });
    sign(tex, 4.2, 1.12, x, 3.85, z + 0.7);
  });

  /* ---------- contact: loading dock ---------- */
  box(14, 0.8, 4, mats.frost, 30, 0.4, 4);
  box(14, 4.6, 0.6, mats.ice, 30, 2.3, 1.8);
  addStatic(30, 3.3, 14, 4.4, 4.6);
  for (const dx of [-5, 0, 5]) box(1.2, 0.6, 0.3, mats.dark, 30 + dx, 0.5, 6.1); // dock bumpers
  const contactTex = canvasTexture(1400, 440, (g, w, h) => {
    g.fillStyle = "rgba(244,249,255,0.97)";
    roundRect(g, 0, 0, w, h, 40);
    g.fill();
    g.textAlign = "center";
    g.fillStyle = "#1D5FD0";
    g.font = `700 54px ${FONT}`;
    g.fillText("LOADING DOCK · SHIP A MESSAGE", w / 2, 90);
    g.fillStyle = "#0C2350";
    fitText(g, "LET'S TALK", 190, 900, w - 60);
    g.fillText("LET'S TALK", w / 2, 270);
    g.fillStyle = "#3A4E73";
    fitText(g, email, 64, 700, w - 60);
    g.fillText(email, w / 2, 380);
  });
  sign(contactTex, 11.4, 3.58, 30, 2.65, 2.12);

  /* ---------- movable props: cartons and cones ---------- */
  const props = [];
  const cartonTex = canvasTexture(128, 128, (g, w) => {
    g.fillStyle = "#d9c4a3";
    g.fillRect(0, 0, w, w);
    g.fillStyle = "#c2a982";
    g.fillRect(w * 0.42, 0, w * 0.16, w);
    g.strokeStyle = "rgba(12,35,80,0.25)";
    g.lineWidth = 4;
    g.strokeRect(2, 2, w - 4, w - 4);
  });
  const cartonMat = new THREE.MeshStandardMaterial({ map: cartonTex, roughness: 0.95 });
  const addCarton = (x, y, z, s = 0.9) => {
    const mesh = box(s, s, s, cartonMat, x, y, z);
    const body = new CANNON.Body({ mass: 0.5, shape: new CANNON.Box(new CANNON.Vec3(s / 2, s / 2, s / 2)) });
    body.position.set(x, y, z);
    body.linearDamping = 0.2;
    body.angularDamping = 0.3;
    body.allowSleep = true;
    physics.addBody(body);
    props.push({ mesh, body, home: [x, y, z] });
  };
  const pyramid = (cx, cz) => {
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 3 - row; i++) addCarton(cx + (i - (2 - row) / 2) * 0.95, 0.45 + row * 0.9, cz);
    }
  };
  pyramid(-13, 0);
  pyramid(13, 0);

  physics.allowSleep = true;

  /* ---------- the AGV ---------- */
  const agv = new THREE.Group();
  box(1.7, 0.42, 2.6, mats.ice, 0, 0.42, 0, agv);
  box(1.74, 0.12, 2.64, mats.dark, 0, 0.2, 0, agv); // bumper skirt
  box(1.5, 0.08, 2.2, mats.frost, 0, 0.67, 0, agv); // deck
  // Coolant tote on the deck.
  const tote = box(1.1, 0.55, 1.1, mats.glass, 0, 0.98, -0.35, agv);
  tote.castShadow = false;
  box(1.14, 0.08, 1.14, mats.steel, 0, 1.27, -0.35, agv);
  // Lidar mast + beacon.
  box(0.12, 0.7, 0.12, mats.steel, 0.55, 1.0, 0.9, agv);
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.2, 16), mats.warm);
  beacon.position.set(0.55, 1.45, 0.9);
  agv.add(beacon);
  box(0.36, 0.14, 0.36, mats.dark, 0, 0.78, 1.05, agv); // lidar puck
  // Headlights (front = +z of the model).
  for (const dx of [-0.55, 0.55]) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.04), mats.cold);
    l.position.set(dx, 0.48, 1.31);
    agv.add(l);
  }
  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.18, 18);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const [dx, dz] of [[-0.86, 0.85], [0.86, 0.85], [-0.86, -0.85], [0.86, -0.85]]) {
    const w = new THREE.Mesh(wheelGeo, mats.dark);
    w.position.set(dx, 0.22, dz);
    w.castShadow = true;
    agv.add(w);
    wheels.push(w);
  }
  scene.add(agv);

  const agvBody = new CANNON.Body({ type: CANNON.Body.KINEMATIC, shape: new CANNON.Box(new CANNON.Vec3(0.88, 0.55, 1.32)) });
  physics.addBody(agvBody);

  /* -------------------------------------------------------------- */
  /*  Controls                                                      */
  /* -------------------------------------------------------------- */

  const car = { x: 0, z: 6, h: Math.PI, speed: 0 };
  const keys = { up: false, down: false, left: false, right: false, brake: false };
  const stick = { x: 0, y: 0, active: false };
  const KEYMAP = {
    ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
    ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", Space: "brake",
  };
  const isTyping = (e) => /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || "");
  const onKey = (down) => (e) => {
    if (isTyping(e)) return;
    const k = KEYMAP[e.code];
    if (k) {
      keys[k] = down;
      e.preventDefault();
    } else if (down && e.code === "KeyR") {
      teleport(currentZone === "start" ? "start" : currentZone.replace(/^fix-\d$/, "fixes"));
    }
  };
  const kd = onKey(true);
  const ku = onKey(false);
  const blur = () => Object.keys(keys).forEach((k) => (keys[k] = false));
  window.addEventListener("keydown", kd);
  window.addEventListener("keyup", ku);
  window.addEventListener("blur", blur);

  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- mouse / tap: click the floor or a station and the AGV drives there ---------- */
  const auto = { x: 0, z: 0, h: null, active: false, stuck: 0, queue: [] };
  const marker = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.8, 40),
    new THREE.MeshBasicMaterial({ color: P.cold, transparent: true, opacity: 0.9, depthWrite: false })
  );
  marker.rotation.x = -Math.PI / 2;
  marker.position.y = 0.04;
  marker.visible = false;
  scene.add(marker);

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const propMeshes = new Set(props.map((p) => p.mesh));
  const ignored = (o) => {
    for (let n = o; n; n = n.parent) if (n === agv || n === marker || propMeshes.has(n)) return true;
    return false;
  };
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    for (const h of raycaster.intersectObjects(scene.children, true)) if (!ignored(h.object)) return h.point;
    return null;
  }
  // Turns a picked point into a destination: a pad, a station, or just that spot on the floor.
  function destination(p, snap = true) {
    if (snap) {
      for (const pad of pads) {
        if (Math.abs(p.x - pad.x) < 1.9 && p.z > pad.z - 3 && p.z < pad.z + 1.9) return { x: pad.x, z: pad.z, h: Math.PI, station: true };
      }
      if (p.y > 0.1) {
        const zn = ZONES.find((zz) => p.x > zz.minX && p.x < zz.maxX && p.z > zz.minZ && p.z < zz.maxZ);
        const st = zn && STATIONS.find((s) => s.id === zn.id);
        if (st) return { x: st.x, z: st.z, h: st.h, station: true };
      }
    }
    return {
      x: clamp(p.x, BOUNDS.minX + 1.5, BOUNDS.maxX - 1.5),
      z: clamp(p.z, BOUNDS.minZ + 1.5, BOUNDS.maxZ - 1.5),
      h: null,
      station: false,
    };
  }
  // The approach station is a lane: arriving there carries on through all five gates.
  const GATE_RUN = [{ x: GATE_X[GATE_X.length - 1] + 6, z: GATE_Z, h: Math.PI / 2 }];
  function driveTo(d, queue = []) {
    if (d.station && d.x === STATIONS.find((st) => st.id === "approach").x && d.z === GATE_Z) queue = GATE_RUN;
    Object.assign(auto, { x: d.x, z: d.z, h: queue.length ? null : d.h, active: true, stuck: 0, queue: [...queue] });
    marker.position.x = d.x;
    marker.position.z = d.z;
    marker.visible = true;
  }

  let holding = false;
  const onDown = (e) => {
    if (e.button !== 0) return;
    const p = pick(e);
    if (!p) return;
    holding = true;
    canvas.setPointerCapture?.(e.pointerId);
    driveTo(destination(p));
  };
  let hoverQueued = false;
  const onMove = (e) => {
    if (holding) {
      // Hold the button and move: the AGV follows the cursor.
      const p = pick(e);
      if (p) driveTo(destination(p, false));
      return;
    }
    if (hoverQueued || e.pointerType !== "mouse") return;
    hoverQueued = true;
    requestAnimationFrame(() => {
      hoverQueued = false;
      const p = pick(e);
      canvas.style.cursor = p && destination(p).station ? "pointer" : "crosshair";
    });
  };
  const onUp = () => (holding = false);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  // Autopilot: AGVs turn on the spot, so it turns to face the target, then drives and slows in.
  function autopilot(dt) {
    const dx = auto.x - car.x;
    const dz = auto.z - car.z;
    const dist = Math.hypot(dx, dz);
    if (dist < (auto.queue.length ? 1.2 : 0.35)) {
      car.speed *= Math.exp(-dt * 10);
      if (auto.queue.length) {
        const n = auto.queue.shift();
        Object.assign(auto, { x: n.x, z: n.z, h: auto.queue.length ? null : n.h ?? null, stuck: 0 });
        marker.position.x = n.x;
        marker.position.z = n.z;
        return;
      }
      if (auto.h == null || Math.abs(wrap(auto.h - car.h)) < 0.03) {
        auto.active = false;
        marker.visible = false;
        return;
      }
      car.h = wrap(car.h + clamp(wrap(auto.h - car.h) * 5, -3.2, 3.2) * dt);
      return;
    }
    const diff = wrap(Math.atan2(dx, dz) - car.h);
    car.h = wrap(car.h + clamp(diff * 5, -3.2, 3.2) * dt);
    const want = Math.min(13, 0.6 + dist * 2.4) * Math.max(0, Math.cos(diff)) ** 2;
    car.speed = car.speed < want ? Math.min(want, car.speed + 26 * dt) : Math.max(want, car.speed - 34 * dt);
    // Give up if something is in the way.
    auto.stuck = Math.abs(diff) < 0.4 && car.speed < 0.6 ? auto.stuck + dt : 0;
    if (auto.stuck > 1.2) {
      auto.active = false;
      marker.visible = false;
    }
  }

  function drive(dt) {
    let throttle = (keys.up ? 1 : 0) - (keys.down ? 1 : 0);
    let steer = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
    const mag = Math.hypot(stick.x, stick.y);
    if (throttle || steer || (stick.active && mag > 0.15)) {
      auto.active = false;
      marker.visible = false;
    }
    if (stick.active && mag > 0.15) {
      // Joystick: push the stick the way you want to go on screen; the AGV turns to face it.
      const target = Math.atan2(stick.x, stick.y);
      const diff = wrap(target - car.h);
      steer = Math.max(-1, Math.min(1, diff * 2.2));
      throttle = Math.min(1, mag) * (Math.abs(diff) > 2.4 ? 0.35 : 1);
    }
    const max = 15;
    if (auto.active) {
      autopilot(dt);
      throttle = 0;
      steer = 0;
    } else if (throttle > 0) car.speed += throttle * (car.speed < 0 ? 40 : 24) * dt;
    else if (throttle < 0) car.speed += throttle * (car.speed > 0 ? 40 : 16) * dt;
    else if (!auto.active) car.speed *= Math.exp(-dt * 2.2);
    if (keys.brake) car.speed *= Math.exp(-dt * 8);
    car.speed = Math.max(-6, Math.min(max, car.speed));
    if (Math.abs(car.speed) < 0.02 && !throttle && !auto.active) car.speed = 0;

    const grip = Math.max(-1, Math.min(1, car.speed / 5));
    car.h = wrap(car.h + steer * 2.5 * grip * dt);
    car.x += Math.sin(car.h) * car.speed * dt;
    car.z += Math.cos(car.h) * car.speed * dt;

    // Static obstacles (circle vs boxes).
    const r = 1.15;
    let hit = false;
    for (const b of statics) {
      const cx = Math.max(b.minX, Math.min(car.x, b.maxX));
      const cz = Math.max(b.minZ, Math.min(car.z, b.maxZ));
      let dx = car.x - cx;
      let dz = car.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      let d = Math.sqrt(d2);
      if (d < 1e-4) {
        dx = -Math.sin(car.h) * Math.sign(car.speed || 1);
        dz = -Math.cos(car.h) * Math.sign(car.speed || 1);
        d = 1;
      }
      car.x += (dx / d) * (r - Math.sqrt(d2));
      car.z += (dz / d) * (r - Math.sqrt(d2));
      hit = true;
    }
    if (hit) car.speed *= 0.6;
  }

  /* -------------------------------------------------------------- */
  /*  Zones and gates                                               */
  /* -------------------------------------------------------------- */

  let currentZone = "start";
  const passed = gates.map(() => false);
  const passMat = new THREE.MeshStandardMaterial({ color: P.pass, emissive: P.pass, emissiveIntensity: 1 });

  function zoneAt(x, z) {
    for (const p of pads) if (Math.abs(x - p.x) < 1.8 && Math.abs(z - p.z) < 1.8) return `fix-${p.i}`;
    for (const zn of ZONES) if (x > zn.minX && x < zn.maxX && z > zn.minZ && z < zn.maxZ) return zn.id;
    return "start";
  }

  function checkZones() {
    const z = zoneAt(car.x, car.z);
    if (z !== currentZone) {
      currentZone = z;
      onZone?.(z);
    }
    let changed = false;
    GATE_X.forEach((gx, i) => {
      if (!passed[i] && Math.abs(car.x - gx) < 0.7 && Math.abs(car.z - GATE_Z) < 2.6) {
        passed[i] = true;
        gateLamps[i].material = passMat;
        changed = true;
      }
    });
    if (changed) onGates?.(passed.slice());
  }

  function teleport(id) {
    const pad = id.startsWith("fix-") && pads[Number(id.slice(4))];
    const s = pad ? { x: pad.x, z: pad.z, h: Math.PI } : STATIONS.find((st) => st.id === id);
    if (!s) return;
    auto.active = false;
    marker.visible = false;
    Object.assign(car, { x: s.x, z: s.z, h: s.h, speed: 0 });
    if (id === "approach") driveTo({ x: s.x, z: s.z, h: s.h, station: true });
    if (id === "start") {
      // Rebuild the carton stacks so there's always something to knock over.
      props.forEach(({ body, home }) => {
        body.position.set(...home);
        body.velocity.setZero();
        body.angularVelocity.setZero();
        body.quaternion.set(0, 0, 0, 1);
        body.wakeUp();
      });
    }
  }

  /* -------------------------------------------------------------- */
  /*  Loop                                                          */
  /* -------------------------------------------------------------- */

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const offset = new THREE.Vector3();
  const camDist = 1;

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    // Orthographic: no perspective convergence, so floor lettering and signs read straight.
    // Narrow screens see a taller slice of floor so the width stays usable.
    const viewH = aspect < 1 ? Math.min(52, 25 / aspect ** 0.75) : 26;
    camera.top = viewH / 2;
    camera.bottom = -viewH / 2;
    camera.left = (-viewH * aspect) / 2;
    camera.right = (viewH * aspect) / 2;
    // On wide screens the info panel covers the right; centre the AGV in the space that's left.
    if (w > 900) camera.setViewOffset(w, h, 200, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function placeCamera(dt, snap) {
    offset.set(0, 34, 30).multiplyScalar(camDist);
    const lead = Math.max(-2, Math.min(4, car.speed * 0.25));
    const tx = car.x + Math.sin(car.h) * lead;
    const tz = car.z + Math.cos(car.h) * lead;
    const k = snap ? 1 : 1 - Math.exp(-dt * 3.2);
    camLook.x += (tx - camLook.x) * k;
    camLook.z += (tz - camLook.z) * k;
    camLook.y = 0.5;
    camPos.set(camLook.x + offset.x, offset.y, camLook.z + offset.z);
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    sun.position.set(camLook.x - 18, 40, camLook.z + 12);
    sun.target.position.set(camLook.x, 0, camLook.z);
  }
  placeCamera(0, true);

  const clock = new THREE.Clock();
  let raf = 0;
  let t = 0;
  const forward = new CANNON.Vec3();
  function frame() {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    drive(dt);
    car.x = Math.max(BOUNDS.minX + 1, Math.min(BOUNDS.maxX - 1, car.x));
    car.z = Math.max(BOUNDS.minZ + 1, Math.min(BOUNDS.maxZ - 1, car.z));

    agv.position.set(car.x, 0, car.z);
    agv.rotation.y = car.h;
    wheels.forEach((w) => (w.rotation.x += (car.speed * dt) / 0.22));
    beacon.material.emissiveIntensity = car.speed !== 0 ? 0.6 + 0.4 * Math.sin(t * 8) : 0.5;

    forward.set(Math.sin(car.h) * car.speed, 0, Math.cos(car.h) * car.speed);
    agvBody.position.set(car.x, 0.55, car.z);
    agvBody.velocity.copy(forward);
    agvBody.quaternion.setFromEuler(0, car.h, 0);
    physics.step(1 / 60, dt, 3);
    for (const { mesh, body } of props) {
      mesh.position.copy(body.position);
      mesh.quaternion.copy(body.quaternion);
    }

    anim.forEach((fn) => fn(dt));
    if (marker.visible) marker.scale.setScalar(1 + 0.12 * Math.sin(t * 6));
    checkZones();
    placeCamera(dt, false);
    renderer.render(scene, camera);
  }
  frame();
  onZone?.(currentZone);
  onReady?.();

  return {
    teleport,
    setStick(x, y, active) {
      stick.x = x;
      stick.y = y;
      stick.active = active;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      window.removeEventListener("blur", blur);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      scene.traverse((o) => {
        o.geometry?.dispose();
        const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        ms.forEach((m) => {
          m.map?.dispose();
          m.dispose();
        });
      });
      renderer.dispose();
    },
  };
}
