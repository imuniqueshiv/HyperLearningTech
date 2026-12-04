import * as THREE from "three";

export type ModelQuality = "standard" | "low";

export interface ModelModeOption {
  id: string;
  label: string;
}

export interface LabModelMetadata {
  subject: string;
  title: string;
  figure: string;
  formula: string;
  note: string;
  facts: readonly [string, string][];
  parts: readonly [string, string][];
  modes: readonly ModelModeOption[];
  defaultMode: string;
  camera: {
    position: readonly [number, number, number];
    target: readonly [number, number, number];
    orbitSpeed: number;
  };
}

export interface BuiltModel {
  root: THREE.Group;
  update: (
    time: number,
    transition: number,
    mode: string,
    modeNonce: number,
    dt: number
  ) => void;
  rotating: boolean;
  getCameraTarget?: (mode: string) => {
    position: readonly [number, number, number];
    target: readonly [number, number, number];
  } | null;
}

export const LAB_MODELS: readonly LabModelMetadata[] = [
  {
    subject: "Chemistry",
    title: "Carbon-12 atom",
    figure: "Atomic structure",
    formula: "¹²C · 6p⁺ + 6n⁰ · Probability cloud schematic",
    note: "Schematic electron-density cloud (1s / 2s–2p), not classical orbits; nucleus enlarged for visibility.",
    facts: [
      ["Protons", "6 (Z = 6)"],
      ["Neutrons", "6 (N = 6)"],
      ["Electrons", "6 (2, 4)"],
    ],
    parts: [
      [
        "Nucleus",
        "Six protons and six neutrons bind in a compact cluster via the strong nuclear force. Enlarged for visibility.",
      ],
      [
        "Protons (6)",
        "Six positively charged nucleons (Z = 6) uniquely define carbon and its chemical identity.",
      ],
      [
        "Neutrons (6)",
        "Six electrically neutral nucleons stabilize the carbon-12 nucleus against electrostatic repulsion.",
      ],
      [
        "Electron cloud",
        "Qualitative 1s and 2s/2p probability-cloud schematic illustrating radial density rather than literal trajectories.",
      ],
    ],
    modes: [
      { id: "full", label: "Full Atom" },
      { id: "nucleus", label: "Nucleus Focus" },
    ],
    defaultMode: "full",
    camera: {
      position: [3.4, 2.25, 5.75],
      target: [0, 0.08, 0],
      orbitSpeed: 0.09,
    },
  },
  {
    subject: "Mathematics",
    title: "Trefoil knot",
    figure: "Computational geometry",
    formula: "Parametric (2, 3) torus knot · γ(u)",
    note: "Closed tubular manifold with coordinate axes and isoparametric wireframe sampling.",
    facts: [
      ["Genus / Type", "(2, 3) Torus"],
      ["Crossing no.", "3"],
      ["Manifold", "Closed 1D → 3D"],
    ],
    parts: [
      [
        "Surface",
        "Smooth tubular surface swept along the nontrivial closed (2, 3) trefoil curve in ℝ³.",
      ],
      [
        "Wireframe",
        "Isoparametric mesh sampling longitudinal parameter u and cross-sectional angle v.",
      ],
      [
        "Axes & Grid",
        "Orthogonal X, Y, Z reference axes and base plane grounding the spatial embedding.",
      ],
    ],
    modes: [
      { id: "hybrid", label: "Hybrid" },
      { id: "solid", label: "Solid" },
      { id: "wireframe", label: "Wireframe" },
    ],
    defaultMode: "hybrid",
    camera: {
      position: [3.55, 2.45, 5.95],
      target: [0, 0.05, 0],
      orbitSpeed: 0.14,
    },
  },
  {
    subject: "Physics",
    title: "Electromagnetic wave",
    figure: "Field dynamics",
    formula: "E(x,t) ⟂ B(x,t) ⟂ S = E × B",
    note: "Transverse plane wave with orthogonal electric (E) and magnetic (B) field vectors in phase.",
    facts: [
      ["E field", "Vertical (Y)"],
      ["B field", "Horizontal (Z)"],
      ["Phase", "In phase (+X)"],
    ],
    parts: [
      [
        "Electric field (E)",
        "Electric field vector E(x,t) oscillates along Y, perpendicular to both B and propagation.",
      ],
      [
        "Magnetic field (B)",
        "Magnetic field vector B(x,t) oscillates along Z, remaining in phase and orthogonal to E.",
      ],
      [
        "Propagation (+X)",
        "Energy flows along the +X propagation axis given by the Poynting vector S = E × B.",
      ],
    ],
    modes: [
      { id: "standard", label: "Standard f" },
      { id: "high", label: "High f" },
      { id: "high_amp", label: "High A" },
    ],
    defaultMode: "standard",
    camera: {
      position: [3.05, 2.35, 6.2],
      target: [0, 0.08, 0],
      orbitSpeed: 0.05,
    },
  },
  {
    subject: "Computer science",
    title: "Silicon processor",
    figure: "Semiconductor architecture",
    formula: "Conceptual multi-layer IC package",
    note: "Conceptual package model showing thermal spreader, die logic arrays, substrate traces, and pins.",
    facts: [
      ["Layers", "4-tier stack"],
      ["Logic blocks", "20 tiles"],
      ["Contacts", "120-pin array"],
    ],
    parts: [
      [
        "Heat spreader",
        "Brushed metallic lid conducts thermal energy away from the underlying silicon die.",
      ],
      [
        "Silicon die",
        "Schematic compute cores, cache blocks, and high-density interconnects etched on silicon.",
      ],
      [
        "Substrate",
        "Multi-layer package substrate carrying signal pathways between the die and contact pins.",
      ],
      [
        "Contacts",
        "120-pin contact array interfacing the semiconductor package with the system board.",
      ],
    ],
    modes: [
      { id: "exploded", label: "Exploded" },
      { id: "assembled", label: "Assembled" },
    ],
    defaultMode: "exploded",
    camera: {
      position: [3.65, 2.75, 5.95],
      target: [0, 0.08, 0],
      orbitSpeed: 0.12,
    },
  },
  {
    subject: "Quantum computing",
    title: "Bloch sphere",
    figure: "Qubit state space",
    formula: "|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩",
    note: "Unit sphere representation of a pure single-qubit state; gate buttons perform exact SU(2) rotations.",
    facts: [
      ["System", "1 Qubit"],
      ["Norm", "‖ψ‖ = 1"],
      ["Gates", "X, Y, Z, H"],
    ],
    parts: [
      [
        "State vector |ψ⟩",
        "Bloch vector on the unit sphere; click X, Y, Z, or H above to apply unitary gate rotations.",
      ],
      [
        "Basis & axes",
        "Vertical poles |0⟩ and |1⟩ form the Z computational basis alongside equatorial X and Y axes.",
      ],
      [
        "Relative phase φ",
        "Azimuth angle φ in the X–Y plane represents relative quantum phase between |0⟩ and |1⟩.",
      ],
    ],
    modes: [
      { id: "precess", label: "Precess" },
      { id: "x", label: "X Gate" },
      { id: "y", label: "Y Gate" },
      { id: "z", label: "Z Gate" },
      { id: "h", label: "H Gate" },
    ],
    defaultMode: "precess",
    camera: {
      position: [3.35, 2.2, 5.75],
      target: [0, 0.05, 0],
      orbitSpeed: 0.06,
    },
  },
  {
    subject: "Space science",
    title: "Saturn",
    figure: "Planetary systems",
    formula: "Obliquity 26.7° · A, B & C rings",
    note: "Schematic astronomical scale; atmospheric bands and ring radii are illustrative.",
    facts: [
      ["Body", "Gas giant"],
      ["Obliquity", "26.7° tilt"],
      ["Gap", "Cassini div."],
    ],
    parts: [
      [
        "Atmosphere",
        "Oblate hydrogen-helium gas giant exhibiting banded zonal winds and axial rotation.",
      ],
      [
        "Ring system",
        "C, B, and A rings composed predominantly of water-ice particles orbiting the equatorial plane.",
      ],
      [
        "Cassini division",
        "Prominent 4,800 km orbital resonance gap separating the dense B ring from the outer A ring.",
      ],
    ],
    modes: [
      { id: "orbit", label: "Oblique View" },
      { id: "rings", label: "Ring Profile" },
    ],
    defaultMode: "orbit",
    camera: {
      position: [2.25, 2.95, 6.55],
      target: [0, 0.05, 0],
      orbitSpeed: 0.08,
    },
  },
  {
    subject: "Mechanical",
    title: "Spur gear train",
    figure: "Kinematic transmission",
    formula: "N₁ : N₂ = 18 : 30 · ω₂ = −0.6 ω₁",
    note: "Meshed external spur pair with opposing rotation; simplified tooth profile for clear kinematics.",
    facts: [
      ["Driver (N₁)", "18 teeth"],
      ["Driven (N₂)", "30 teeth"],
      ["Ratio", "5 : 3 rev."],
    ],
    parts: [
      [
        "Driver (18T)",
        "Smaller input pinion (r₁ = 0.72) drives the gear train at angular speed ω₁.",
      ],
      [
        "Driven (30T)",
        "Larger output wheel (r₂ = 1.20) rotates in the opposite direction at 60% speed (ω₂ = −0.6 ω₁).",
      ],
      [
        "Pitch & Ratio",
        "Tangent pitch circles at center distance r₁ + r₂ = 1.92 ensure synchronized meshing.",
      ],
    ],
    modes: [
      { id: "meshed", label: "Meshed" },
      { id: "exploded", label: "Exploded" },
    ],
    defaultMode: "meshed",
    camera: {
      position: [0.35, 1.45, 7.25],
      target: [0, 0.05, 0],
      orbitSpeed: 0.04,
    },
  },
] as const;

const TAU = Math.PI * 2;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};

const mat = (color: number, metalness = 0.12, roughness = 0.48) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness });

function addMesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  part: number,
  x = 0,
  y = 0,
  z = 0
) {
  const obj = new THREE.Mesh(geometry, material);
  obj.position.set(x, y, z);
  obj.userData.part = part;
  parent.add(obj);
  return obj;
}

function addLine(
  parent: THREE.Object3D,
  points: THREE.Vector3[],
  color: number,
  part: number,
  opacity = 1
) {
  const obj = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({
      color,
      transparent: opacity < 1,
      opacity,
    })
  );
  obj.userData.part = part;
  parent.add(obj);
  return obj;
}

function addCircleRing(
  parent: THREE.Object3D,
  r: number,
  color: number,
  part: number,
  tilt = 0,
  opacity = 0.6,
  segments = 128
) {
  const points = Array.from({ length: segments + 1 }, (_, i) => {
    const a = (i * TAU) / segments;
    return new THREE.Vector3(
      r * Math.cos(a),
      r * Math.sin(a) * Math.cos(tilt),
      r * Math.sin(a) * Math.sin(tilt)
    );
  });
  return addLine(parent, points, color, part, opacity);
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createSoftDotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.35, "rgba(255,255,255,0.72)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTextSprite(
  text: string,
  color = "#d9e0da",
  scale = 0.34
): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 160;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 160, 96);
    ctx.font = "600 44px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(text, 80, 48);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(scale * 1.65, scale, 1);
  return sprite;
}

function createSaturnTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, "#7f8786");
    grad.addColorStop(0.08, "#9b937a");
    grad.addColorStop(0.18, "#bca983");
    grad.addColorStop(0.28, "#cbb88d");
    grad.addColorStop(0.38, "#b79e72");
    grad.addColorStop(0.47, "#dfd0a6");
    grad.addColorStop(0.52, "#e5d8b2");
    grad.addColorStop(0.58, "#cbb588");
    grad.addColorStop(0.68, "#ad9267");
    grad.addColorStop(0.78, "#c2ab7e");
    grad.addColorStop(0.9, "#9a8e74");
    grad.addColorStop(1.0, "#787f7e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle zonal atmospheric bands
    for (let y = 0; y < 256; y += 2) {
      const ny = y / 256;
      const alpha =
        0.045 * Math.abs(Math.sin(ny * 44)) +
        0.025 * Math.abs(Math.cos(ny * 95));
      ctx.fillStyle =
        Math.sin(ny * 30) > 0
          ? `rgba(255,244,218,${alpha})`
          : `rgba(62,48,32,${alpha})`;
      ctx.fillRect(0, y, 512, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createSaturnRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 8;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    for (let x = 0; x < 1024; x++) {
      const u = x / 1023; // 0 = inner (1.02), 1 = outer (1.98)
      let alpha = 0;
      let lum = 180;
      if (u < 0.16) {
        // C ring (translucent inner)
        alpha = 0.16 + 0.14 * Math.sin(u * 40);
        lum = 135;
      } else if (u < 0.48) {
        // B ring (bright dense icy bands)
        alpha = 0.72 + 0.22 * Math.sin(u * 120) * Math.cos(u * 35);
        lum = 214 + Math.round(24 * Math.sin(u * 85));
      } else if (u < 0.56) {
        // Cassini division
        alpha = 0.04;
        lum = 85;
      } else if (u < 0.96) {
        // A ring with subtle Encke gap near u = 0.87
        const encke = Math.abs(u - 0.87) < 0.014 ? 0.1 : 1;
        alpha = (0.48 + 0.16 * Math.cos(u * 95)) * encke;
        lum = 190 + Math.round(16 * Math.cos(u * 70));
      } else {
        // Soft outer taper (F ring edge)
        alpha = 0.22 * (1 - (u - 0.96) / 0.04);
        lum = 170;
      }
      const r = Math.min(255, Math.round(lum * 1.03));
      const g = Math.min(255, Math.round(lum * 0.98));
      const b = Math.min(255, Math.round(lum * 0.87));
      ctx.fillStyle = `rgba(${r},${g},${b},${clamp01(alpha)})`;
      ctx.fillRect(x, 0, 1, 8);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildRadialRingGeometry(
  innerRadius: number,
  outerRadius: number,
  thetaSegments: number
): THREE.RingGeometry {
  const geom = new THREE.RingGeometry(
    innerRadius,
    outerRadius,
    thetaSegments,
    1
  );
  const pos = geom.attributes.position;
  const uv = geom.attributes.uv;
  const span = outerRadius - innerRadius;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const r = Math.hypot(x, y);
    const u = clamp01((r - innerRadius) / span);
    uv.setXY(i, u, 0.5);
  }
  uv.needsUpdate = true;
  return geom;
}

function buildGearGeometry(
  teeth: number,
  pitchRadius: number,
  quality: ModelQuality
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const addendum = 0.078;
  const dedendum = 0.088;
  const outer = pitchRadius + addendum;
  const rootR = pitchRadius - dedendum;
  const step = TAU / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.16;
    const a2 = a0 + step * 0.3;
    const a3 = a0 + step * 0.52;
    const a4 = a0 + step * 0.66;

    const p0x = rootR * Math.cos(a0);
    const p0y = rootR * Math.sin(a0);
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(rootR * Math.cos(a1), rootR * Math.sin(a1));
    shape.lineTo(outer * Math.cos(a2), outer * Math.sin(a2));
    shape.lineTo(outer * Math.cos(a3), outer * Math.sin(a3));
    shape.lineTo(rootR * Math.cos(a4), rootR * Math.sin(a4));
  }
  shape.closePath();

  const bore = new THREE.Path();
  bore.absarc(0, 0, pitchRadius * 0.24, 0, TAU, true);
  shape.holes.push(bore);

  const cutouts = teeth > 22 ? 6 : 5;
  const innerCut = pitchRadius * 0.38;
  const outerCut = pitchRadius * 0.69;
  for (let i = 0; i < cutouts; i++) {
    const cStart = (i * TAU) / cutouts + 0.14;
    const cEnd = ((i + 1) * TAU) / cutouts - 0.14;
    const hole = new THREE.Path();
    hole.absarc(0, 0, innerCut, cStart, cEnd, false);
    hole.absarc(0, 0, outerCut, cEnd, cStart, true);
    hole.closePath();
    shape.holes.push(hole);
  }

  const g = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: quality === "low" ? 1 : 2,
    curveSegments: quality === "low" ? 18 : 28,
  });
  g.translate(0, 0, -0.09);
  return g;
}

export function buildModel(
  index: number,
  quality: ModelQuality = "standard"
): BuiltModel {
  const root = new THREE.Group();
  let update: BuiltModel["update"] = () => {};
  let rotating = true;
  let getCameraTarget: BuiltModel["getCameraTarget"];

  switch (index) {
    // ── 0. Chemistry: Carbon-12 Atom ──────────────────────────────────────
    case 0: {
      const nucleus = new THREE.Group();
      root.add(nucleus);

      const segs = quality === "low" ? 20 : 30;
      const sphereGeo = new THREE.SphereGeometry(
        0.22,
        segs,
        Math.round(segs * 0.75)
      );
      const protonMat = mat(0xc47b66, 0.08, 0.42);
      const neutronMat = mat(0x7d97a6, 0.12, 0.46);

      // Inner tetrahedron (2 protons, 2 neutrons) + outer 8-nucleon shell (4 protons, 4 neutrons)
      const innerDirs = [
        new THREE.Vector3(1, 1, 1),
        new THREE.Vector3(-1, -1, 1),
        new THREE.Vector3(-1, 1, -1),
        new THREE.Vector3(1, -1, -1),
      ].map((v) => v.normalize());

      const nucleons: {
        mesh: THREE.Mesh;
        rest: THREE.Vector3;
        dir: THREE.Vector3;
      }[] = [];

      innerDirs.forEach((dir, i) => {
        const rest = dir.clone().multiplyScalar(0.21);
        const m = addMesh(
          nucleus,
          sphereGeo,
          i % 2 === 0 ? protonMat : neutronMat,
          i % 2 === 0 ? 1 : 2,
          rest.x,
          rest.y,
          rest.z
        );
        nucleons.push({ mesh: m, rest, dir });
      });

      for (let i = 0; i < 8; i++) {
        const y = 1 - (2 * (i + 0.5)) / 8;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const a = i * 2.399963 + 0.4;
        const dir = new THREE.Vector3(
          r * Math.cos(a),
          y,
          r * Math.sin(a)
        ).normalize();
        const rest = dir.clone().multiplyScalar(0.48);
        const isProton = i % 2 === 0;
        const m = addMesh(
          nucleus,
          sphereGeo,
          isProton ? protonMat : neutronMat,
          isProton ? 1 : 2,
          rest.x,
          rest.y,
          rest.z
        );
        nucleons.push({ mesh: m, rest, dir });
      }

      const count = quality === "low" ? 1900 : 3800;
      const innerCount = Math.floor(count * 0.26);
      const random = seeded(42);
      const points: number[] = [];
      const cloudColors: number[] = [];
      const color = new THREE.Color();

      for (let i = 0; i < count; i++) {
        const y = 2 * random() - 1;
        const a = random() * TAU;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const isInner = i < innerCount;
        // Box-Muller-like soft radial falloff around 1s (0.86) and 2s/2p (1.55)
        const spread = (random() + random() - 1) * (isInner ? 0.24 : 0.42);
        const radius = (isInner ? 0.88 : 1.56) + spread;
        points.push(
          radius * r * Math.cos(a),
          radius * y,
          radius * r * Math.sin(a)
        );
        color
          .set(isInner ? 0xb8d4cc : 0x8fb6c4)
          .multiplyScalar(0.68 + random() * 0.32);
        cloudColors.push(color.r, color.g, color.b);
      }

      const cloudGeo = new THREE.BufferGeometry();
      cloudGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(points, 3)
      );
      cloudGeo.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(cloudColors, 3)
      );
      const dotTex = createSoftDotTexture();
      const cloudMat = new THREE.PointsMaterial({
        size: 0.056,
        map: dotTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      const cloud = new THREE.Points(cloudGeo, cloudMat);
      cloud.userData.part = 3;
      root.add(cloud);

      const shell1 = addCircleRing(root, 0.92, 0x82958b, 3, 0.52, 0.18);
      const shell2 = addCircleRing(root, 1.62, 0x82958b, 3, 1.18, 0.18);

      getCameraTarget = (mode) =>
        mode === "nucleus"
          ? { position: [1.75, 1.05, 2.75], target: [0, 0, 0] }
          : { position: [3.4, 2.25, 5.75], target: [0, 0.08, 0] };

      update = (t, transition, mode) => {
        const eased = smoothstep(transition);
        const expand = (1 - eased) * 0.95;
        const breathe = 1 + 0.018 * Math.sin(t * 2.1);
        for (let i = 0; i < nucleons.length; i++) {
          const n = nucleons[i];
          n.mesh.position
            .copy(n.rest)
            .multiplyScalar(breathe)
            .addScaledVector(n.dir, expand);
          n.mesh.scale.setScalar(0.55 + 0.45 * eased);
        }
        nucleus.rotation.y = t * 0.24;
        nucleus.rotation.x = Math.sin(t * 0.18) * 0.12;
        cloud.rotation.y = -t * 0.075;
        cloud.rotation.z = Math.sin(t * 0.12) * 0.08;
        const cloudFocusScale = mode === "nucleus" ? 0.22 : 1;
        cloudMat.opacity = 0.72 * eased * cloudFocusScale;
        cloud.scale.setScalar(0.84 + 0.16 * eased);
        (shell1.material as THREE.LineBasicMaterial).opacity =
          0.18 * eased * cloudFocusScale;
        (shell2.material as THREE.LineBasicMaterial).opacity =
          0.18 * eased * cloudFocusScale;
      };
      break;
    }

    // ── 1. Mathematics: Trefoil Knot ──────────────────────────────────────
    case 1: {
      const tubularSegs = quality === "low" ? 112 : 168;
      const radialSegs = quality === "low" ? 16 : 24;
      const geometry = new THREE.TorusKnotGeometry(
        1.0,
        0.24,
        tubularSegs,
        radialSegs,
        2,
        3
      );
      const totalIndices = geometry.index
        ? geometry.index.count
        : geometry.attributes.position.count;

      const solidMat = new THREE.MeshStandardMaterial({
        color: 0x7e978b,
        metalness: 0.22,
        roughness: 0.42,
        transparent: true,
        opacity: 0.92,
      });
      const solidMesh = addMesh(root, geometry, solidMat, 0);

      const wireGeo = new THREE.WireframeGeometry(geometry);
      const wireCount = wireGeo.attributes.position.count;
      const wireMat = new THREE.LineBasicMaterial({
        color: 0xd8e2d5,
        transparent: true,
        opacity: 0.28,
      });
      const wire = new THREE.LineSegments(wireGeo, wireMat);
      wire.userData.part = 1;
      root.add(wire);

      // Coordinate reference axes & mathematical plane
      const axesGroup = new THREE.Group();
      root.add(axesGroup);
      addLine(
        axesGroup,
        [new THREE.Vector3(-1.85, 0, 0), new THREE.Vector3(1.85, 0, 0)],
        0x99a9a1,
        2,
        0.38
      );
      addLine(
        axesGroup,
        [new THREE.Vector3(0, -1.65, 0), new THREE.Vector3(0, 1.65, 0)],
        0x99a9a1,
        2,
        0.38
      );
      addLine(
        axesGroup,
        [new THREE.Vector3(0, 0, -1.85), new THREE.Vector3(0, 0, 1.85)],
        0x99a9a1,
        2,
        0.38
      );
      addCircleRing(
        axesGroup,
        1.55,
        0x6f7f77,
        2,
        Math.PI / 2,
        0.2,
        72
      ).position.y = -1.35;

      // Parametric curve tracer sphere showing u-parameter traversal
      const tracer = addMesh(
        root,
        new THREE.SphereGeometry(0.085, 16, 12),
        mat(0xdcc692, 0.35, 0.3),
        0
      );

      let solidMix = 0.92;
      let wireMix = 0.28;

      update = (t, transition, mode, _nonce, dt) => {
        const eased = smoothstep(transition);
        const drawCount = Math.max(3, Math.floor(totalIndices * eased));
        geometry.setDrawRange(0, drawCount);
        const wireDraw = Math.max(2, Math.floor(wireCount * eased));
        wireGeo.setDrawRange(0, wireDraw);

        const targetSolid =
          mode === "wireframe" ? 0.14 : mode === "solid" ? 1.0 : 0.92;
        const targetWire =
          mode === "wireframe" ? 0.72 : mode === "solid" ? 0.06 : 0.28;
        const lerpAlpha = Math.min(1, (dt || 0.016) * 8);
        solidMix += (targetSolid - solidMix) * lerpAlpha;
        wireMix += (targetWire - wireMix) * lerpAlpha;

        solidMat.opacity = solidMix * eased;
        solidMat.depthWrite = solidMix > 0.6;
        wireMat.opacity = wireMix * eased;
        solidMesh.scale.setScalar(1 + 0.015 * Math.sin(t * 1.4));
        wire.scale.copy(solidMesh.scale);

        // Exact Three.js TorusKnotGeometry centerline (p=2, q=3, radius=1.0)
        const u = (t * 0.55) % (TAU * 2);
        const quOverP = 1.5 * u;
        const r = 0.5 * (2 + Math.cos(quOverP));
        tracer.position.set(
          r * Math.cos(u),
          r * Math.sin(u),
          0.5 * Math.sin(quOverP)
        );
        tracer.scale.setScalar(eased);
      };
      break;
    }

    // ── 2. Physics: Electromagnetic Wave ──────────────────────────────────
    case 2: {
      rotating = false;
      const n = quality === "low" ? 84 : 116;
      const vecCount = 21;

      const electric = addLine(
        root,
        Array.from({ length: n }, () => new THREE.Vector3()),
        0x9cc0d4,
        0
      );
      const magnetic = addLine(
        root,
        Array.from({ length: n }, () => new THREE.Vector3()),
        0xd0af7c,
        1
      );

      const fieldE = new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(vecCount * 6), 3)
        ),
        new THREE.LineBasicMaterial({
          color: 0x9cc0d4,
          transparent: true,
          opacity: 0.55,
        })
      );
      const fieldB = new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(vecCount * 6), 3)
        ),
        new THREE.LineBasicMaterial({
          color: 0xd0af7c,
          transparent: true,
          opacity: 0.55,
        })
      );
      fieldE.userData.part = 0;
      fieldB.userData.part = 1;
      root.add(fieldE, fieldB);

      // Instanced vector arrowheads for E and B fields
      const coneGeo = new THREE.ConeGeometry(0.036, 0.1, 8);
      const eTips = new THREE.InstancedMesh(
        coneGeo,
        mat(0x9cc0d4, 0.1, 0.4),
        vecCount
      );
      const bTips = new THREE.InstancedMesh(
        coneGeo,
        mat(0xd0af7c, 0.1, 0.4),
        vecCount
      );
      eTips.userData.part = 0;
      bTips.userData.part = 1;
      root.add(eTips, bTips);

      // Propagation axis +X
      const axis = new THREE.ArrowHelper(
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(-1.95, 0, 0),
        3.95,
        0x98a29c,
        0.16,
        0.08
      );
      axis.userData.part = 2;
      root.add(axis);

      const xLabel = createTextSprite("+X (S)", "#a8b4ad", 0.25);
      xLabel.position.set(2.15, 0.18, 0);
      xLabel.userData.part = 2;
      root.add(xLabel);

      const eLabel = createTextSprite("E", "#9cc0d4", 0.26);
      eLabel.position.set(-1.95, 0.92, 0);
      eLabel.userData.part = 0;
      root.add(eLabel);

      const bLabel = createTextSprite("B", "#d0af7c", 0.26);
      bLabel.position.set(-1.95, 0.1, 0.92);
      bLabel.userData.part = 1;
      root.add(bLabel);

      const dummy = new THREE.Object3D();
      let curK = 4.6;
      let curA = 0.74;

      update = (t, transition, mode, _nonce, dt) => {
        const eased = smoothstep(transition);
        const targetK = mode === "high" ? 7.6 : 4.6;
        const targetA =
          mode === "high_amp" ? 0.96 : mode === "high" ? 0.68 : 0.74;
        const alpha = Math.min(1, (dt || 0.016) * 6);
        curK += (targetK - curK) * alpha;
        curA += (targetA - curA) * alpha;

        const ePos = electric.geometry.getAttribute("position");
        const bPos = magnetic.geometry.getAttribute("position");
        for (let i = 0; i < n; i++) {
          const frac = i / (n - 1);
          const x = -1.8 + 3.6 * frac;
          const envelope = clamp01((eased * 1.25 - frac) * 4.5);
          const y = curA * envelope * Math.sin(x * curK - t * 2.3);
          ePos.setXYZ(i, x, y, 0);
          bPos.setXYZ(i, x, 0, y);
        }
        ePos.needsUpdate = bPos.needsUpdate = true;

        const eStems = fieldE.geometry.getAttribute("position");
        const bStems = fieldB.geometry.getAttribute("position");
        for (let i = 0; i < vecCount; i++) {
          const frac = i / (vecCount - 1);
          const x = -1.8 + 3.6 * frac;
          const envelope = clamp01((eased * 1.25 - frac) * 4.5);
          const val = curA * envelope * Math.sin(x * curK - t * 2.3);

          eStems.setXYZ(i * 2, x, 0, 0);
          eStems.setXYZ(i * 2 + 1, x, val, 0);
          bStems.setXYZ(i * 2, x, 0, 0);
          bStems.setXYZ(i * 2 + 1, x, 0, val);

          const tipScale =
            Math.abs(val) < 0.08 ? 0 : Math.min(1, Math.abs(val) * 3);
          dummy.position.set(x, val, 0);
          dummy.rotation.set(val >= 0 ? 0 : Math.PI, 0, 0);
          dummy.scale.setScalar(tipScale);
          dummy.updateMatrix();
          eTips.setMatrixAt(i, dummy.matrix);

          dummy.position.set(x, 0, val);
          dummy.rotation.set(val >= 0 ? Math.PI / 2 : -Math.PI / 2, 0, 0);
          dummy.scale.setScalar(tipScale);
          dummy.updateMatrix();
          bTips.setMatrixAt(i, dummy.matrix);
        }
        eStems.needsUpdate = bStems.needsUpdate = true;
        eTips.instanceMatrix.needsUpdate = true;
        bTips.instanceMatrix.needsUpdate = true;
      };

      electric.frustumCulled =
        magnetic.frustumCulled =
        fieldE.frustumCulled =
        fieldB.frustumCulled =
          false;
      break;
    }

    // ── 3. Computer Science: Silicon Processor ────────────────────────────
    case 3: {
      const boardGroup = new THREE.Group();
      root.add(boardGroup);
      const board = addMesh(
        boardGroup,
        new THREE.BoxGeometry(2.5, 0.16, 2.1),
        mat(0x415648, 0.08, 0.68),
        2
      );
      board.position.y = 0;

      const traceCoords: {
        x1: number;
        z1: number;
        x2: number;
        z2: number;
        z3: number;
      }[] = [];
      for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 0.13;
        addLine(
          boardGroup,
          [
            new THREE.Vector3(x, 0.085, -0.96),
            new THREE.Vector3(x, 0.085, -0.78),
            new THREE.Vector3(x * 0.62, 0.085, -0.48),
          ],
          0xc2ad7c,
          2,
          0.82
        );
        addLine(
          boardGroup,
          [
            new THREE.Vector3(x, 0.085, 0.96),
            new THREE.Vector3(x, 0.085, 0.78),
            new THREE.Vector3(x * 0.62, 0.085, 0.48),
          ],
          0xc2ad7c,
          2,
          0.82
        );
        traceCoords.push({
          x1: x,
          z1: -0.96,
          x2: x * 0.62,
          z2: -0.78,
          z3: -0.48,
        });
        traceCoords.push({ x1: x, z1: 0.96, x2: x * 0.62, z2: 0.78, z3: 0.48 });
      }

      // Animated signal pulses along substrate traces (1 InstancedMesh draw call)
      const pulseMesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.021, 8, 6),
        mat(0xe7d6a5, 0.25, 0.2),
        traceCoords.length
      );
      pulseMesh.userData.part = 2;
      boardGroup.add(pulseMesh);

      const die = new THREE.Group();
      root.add(die);
      addMesh(
        die,
        new THREE.BoxGeometry(1.57, 0.12, 1.33),
        mat(0x3a4d57, 0.42, 0.22),
        1
      );
      const blockGeo = new THREE.BoxGeometry(0.27, 0.036, 0.26);
      const blockMaterials = [
        mat(0x7c9c8c, 0.25, 0.35),
        mat(0x9ea296, 0.3, 0.32),
        mat(0x698891, 0.28, 0.32),
      ];
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 4; j++) {
          addMesh(
            die,
            blockGeo,
            blockMaterials[(i + j) % 3],
            1,
            (i - 2) * 0.29,
            0.078,
            (j - 1.5) * 0.3
          );
        }
      }

      const lid = new THREE.Group();
      root.add(lid);
      addMesh(
        lid,
        new THREE.BoxGeometry(2.18, 0.19, 1.86),
        mat(0xb2b9bc, 0.72, 0.28),
        0
      );
      addMesh(
        lid,
        new THREE.BoxGeometry(1.78, 0.06, 1.44),
        mat(0x8a9295, 0.62, 0.34),
        0,
        0,
        0.115
      );

      const pinGroup = new THREE.Group();
      root.add(pinGroup);
      const pinGeo = new THREE.SphereGeometry(0.038, 10, 8);
      const pinMat = mat(0xc7af72, 0.78, 0.28);
      const pins = new THREE.InstancedMesh(pinGeo, pinMat, 120);
      const matrix = new THREE.Matrix4();
      for (let i = 0; i < 12; i++) {
        for (let j = 0; j < 10; j++) {
          matrix.makeTranslation((i - 5.5) * 0.195, 0, (j - 4.5) * 0.195);
          pins.setMatrixAt(i * 10 + j, matrix);
        }
      }
      pins.userData.part = 3;
      pinGroup.add(pins);

      const dummy = new THREE.Object3D();
      let explodeFactor = 1;

      update = (t, transition, mode, _nonce, dt) => {
        const eased = smoothstep(transition);
        const targetExplode = mode === "assembled" ? 0.05 : 1.0;
        explodeFactor +=
          (targetExplode - explodeFactor) * Math.min(1, (dt || 0.016) * 6);

        const breath =
          mode === "assembled"
            ? 0
            : 0.12 * (0.5 + 0.5 * Math.sin(t * 0.75 - Math.PI / 2));
        const sep = explodeFactor + breath;
        const entryLift = (1 - eased) * 0.85;

        // Sequential tier placement
        pinGroup.position.y = -0.82 - sep * 0.16 - entryLift * 0.6;
        boardGroup.position.y = -0.68 - sep * 0.04 - entryLift * 0.3;
        die.position.y = -0.45 + sep * 0.36;
        lid.position.y = -0.22 + sep * 0.96 + entryLift * 0.75;

        // Animate signal pulses along substrate traces
        for (let i = 0; i < traceCoords.length; i++) {
          const tr = traceCoords[i];
          const p = (t * 0.55 + (i % 8) * 0.125) % 1;
          let px: number;
          let pz: number;
          if (p < 0.45) {
            const s = p / 0.45;
            px = tr.x1;
            pz = THREE.MathUtils.lerp(tr.z1, tr.z2, s);
          } else {
            const s = (p - 0.45) / 0.55;
            px = THREE.MathUtils.lerp(tr.x1, tr.x2, s);
            pz = THREE.MathUtils.lerp(tr.z2, tr.z3, s);
          }
          dummy.position.set(px, 0.092, pz);
          dummy.scale.setScalar(eased * (explodeFactor > 0.25 ? 1 : 0.4));
          dummy.updateMatrix();
          pulseMesh.setMatrixAt(i, dummy.matrix);
        }
        pulseMesh.instanceMatrix.needsUpdate = true;
      };
      break;
    }

    // ── 4. Quantum Computing: Bloch Sphere ────────────────────────────────
    case 4: {
      const R = 1.24;
      rotating = false;

      const sphere = addMesh(
        root,
        new THREE.SphereGeometry(R, quality === "low" ? 32 : 48, 28),
        new THREE.MeshStandardMaterial({
          color: 0x849b91,
          transparent: true,
          opacity: 0.09,
          depthWrite: false,
          roughness: 0.75,
        }),
        2
      );
      sphere.renderOrder = 1;

      const ringSegs = quality === "low" ? 64 : 96;
      for (let i = 1; i < 6; i++) {
        const a = (Math.PI * i) / 6;
        addLine(
          root,
          Array.from(
            { length: ringSegs + 1 },
            (_, j) =>
              new THREE.Vector3(
                R * Math.sin(a) * Math.cos((j * TAU) / ringSegs),
                R * Math.cos(a),
                R * Math.sin(a) * Math.sin((j * TAU) / ringSegs)
              )
          ),
          0x91aaa0,
          2,
          i === 3 ? 0.46 : 0.22
        );
      }
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 6;
        addLine(
          root,
          Array.from(
            { length: ringSegs + 1 },
            (_, j) =>
              new THREE.Vector3(
                R * Math.sin((j * TAU) / ringSegs) * Math.cos(a),
                R * Math.cos((j * TAU) / ringSegs),
                R * Math.sin((j * TAU) / ringSegs) * Math.sin(a)
              )
          ),
          0x91aaa0,
          2,
          0.22
        );
      }

      // Axes: Bloch Z -> World Y, Bloch X -> World X, Bloch Y -> World -Z
      for (const v of [
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, 0, 1),
      ]) {
        addLine(
          root,
          [v.clone().multiplyScalar(-1.5), v.clone().multiplyScalar(1.5)],
          0xb9c5bf,
          1,
          0.6
        );
      }

      const poleGeo = new THREE.SphereGeometry(0.065, 16, 12);
      const poleMat = mat(0xcbd6cc, 0.15, 0.4);
      addMesh(root, poleGeo, poleMat, 1, 0, R, 0);
      addMesh(root, poleGeo, poleMat, 1, 0, -R, 0);

      const lbl0 = createTextSprite("|0⟩", "#e2eae3", 0.3);
      lbl0.position.set(0, R + 0.34, 0);
      lbl0.userData.part = 1;
      const lbl1 = createTextSprite("|1⟩", "#e2eae3", 0.3);
      lbl1.position.set(0, -R - 0.34, 0);
      lbl1.userData.part = 1;
      const lblX = createTextSprite("X", "#b8c7be", 0.25);
      lblX.position.set(1.66, 0, 0);
      lblX.userData.part = 1;
      const lblY = createTextSprite("Y", "#b8c7be", 0.25);
      lblY.position.set(0, 0, -1.66);
      lblY.userData.part = 1;
      root.add(lbl0, lbl1, lblX, lblY);

      // Phase azimuth arc on equatorial plane + drop line
      const arcPoints = 40;
      const phaseArc = new THREE.Line(
        new THREE.BufferGeometry().setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array((arcPoints + 1) * 3), 3)
        ),
        new THREE.LineBasicMaterial({
          color: 0xd5bc88,
          transparent: true,
          opacity: 0.62,
        })
      );
      phaseArc.userData.part = 2;
      root.add(phaseArc);

      const dropLine = new THREE.Line(
        new THREE.BufferGeometry().setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(9), 3)
        ),
        new THREE.LineBasicMaterial({
          color: 0xd5bc88,
          transparent: true,
          opacity: 0.4,
        })
      );
      dropLine.userData.part = 2;
      root.add(dropLine);

      const arrow = new THREE.ArrowHelper(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(),
        R,
        0xd5bc88,
        0.19,
        0.09
      );
      arrow.userData.part = 0;
      root.add(arrow);
      const tip = addMesh(
        root,
        new THREE.SphereGeometry(0.068, 20, 14),
        mat(0xe6d6ad, 0.2, 0.3),
        0
      );

      // Persistent Bloch state for exact unitary gate rotations
      const currentState = new THREE.Vector3(0, 1, 0);
      const startState = new THREE.Vector3(0, 1, 0);
      const rotAxis = new THREE.Vector3(1, 0, 0);
      let gateProgress = 1;
      let lastMode = "precess";
      let lastNonce = 0;
      const tmpVec = new THREE.Vector3();

      update = (t, transition, mode, modeNonce, dt) => {
        const eased = smoothstep(transition);
        root.scale.setScalar(0.82 + 0.18 * eased);

        if (mode !== lastMode || modeNonce !== lastNonce) {
          lastMode = mode;
          lastNonce = modeNonce;
          if (mode !== "precess") {
            startState.copy(currentState).normalize();
            // For Z gate, if currently at a pole |0⟩ or |1⟩, place in superposition |+⟩ so phase rotation is visible
            if (mode === "z" && Math.abs(startState.y) > 0.92) {
              startState.set(0.866, 0.5, 0).normalize();
            }
            if (mode === "x") rotAxis.set(1, 0, 0);
            else if (mode === "y") rotAxis.set(0, 0, -1);
            else if (mode === "z") rotAxis.set(0, 1, 0);
            else if (mode === "h") rotAxis.set(1, 1, 0).normalize();
            gateProgress = 0;
          }
        }

        if (mode === "precess") {
          const theta = 0.88 + 0.26 * Math.sin(t * 0.55);
          const phi = t * 0.65;
          currentState.set(
            Math.sin(theta) * Math.cos(phi),
            Math.cos(theta),
            -Math.sin(theta) * Math.sin(phi)
          );
        } else if (gateProgress < 1) {
          gateProgress = Math.min(1, gateProgress + (dt || 0.016) / 0.72);
          const angle = Math.PI * smoothstep(gateProgress);
          currentState
            .copy(startState)
            .applyAxisAngle(rotAxis, angle)
            .normalize();
        }

        tmpVec.copy(currentState).normalize();
        arrow.setDirection(tmpVec);
        arrow.setLength(R * eased, 0.19, 0.09);
        tip.position.copy(tmpVec).multiplyScalar(R * eased);

        // Update projection drop line & azimuthal phase arc
        const dropPos = dropLine.geometry.getAttribute("position");
        dropPos.setXYZ(0, 0, 0, 0);
        dropPos.setXYZ(1, tip.position.x, 0, tip.position.z);
        dropPos.setXYZ(2, tip.position.x, tip.position.y, tip.position.z);
        dropPos.needsUpdate = true;

        const phiVal = Math.atan2(-tmpVec.z, tmpVec.x);
        const arcPos = phaseArc.geometry.getAttribute("position");
        const arcR = 0.56 * eased;
        for (let i = 0; i <= arcPoints; i++) {
          const a = (phiVal * i) / arcPoints;
          arcPos.setXYZ(i, arcR * Math.cos(a), 0, -arcR * Math.sin(a));
        }
        arcPos.needsUpdate = true;
      };
      break;
    }

    // ── 5. Space Science: Saturn ──────────────────────────────────────────
    case 5: {
      const planetGeo = new THREE.SphereGeometry(
        0.84,
        quality === "low" ? 44 : 68,
        quality === "low" ? 32 : 48
      );
      const planetTex = createSaturnTexture();
      const planet = addMesh(
        root,
        planetGeo,
        new THREE.MeshStandardMaterial({
          map: planetTex,
          roughness: 0.88,
          metalness: 0.0,
        }),
        0
      );
      planet.scale.y = 0.9;

      // Single-draw-call procedural ring system with Cassini division
      const ringGeo = buildRadialRingGeometry(
        1.02,
        1.98,
        quality === "low" ? 96 : 144
      );
      const ringTex = createSaturnRingTexture();
      const ringMat = new THREE.MeshStandardMaterial({
        map: ringTex,
        transparent: true,
        side: THREE.DoubleSide,
        roughness: 0.9,
        metalness: 0.02,
        depthWrite: false,
      });
      const ringMesh = addMesh(root, ringGeo, ringMat, 1);
      ringMesh.rotation.x = -Math.PI / 2;

      // Subtle highlight ring inside the Cassini division for inspection
      const cassini = addCircleRing(root, 1.52, 0xcab993, 2, Math.PI / 2, 0.24);

      root.rotation.z = 0.466; // 26.7 deg axial obliquity

      getCameraTarget = (mode) =>
        mode === "rings"
          ? { position: [0.45, 0.72, 6.25], target: [0, 0, 0] }
          : { position: [2.25, 2.95, 6.55], target: [0, 0.05, 0] };

      update = (t, transition) => {
        const eased = smoothstep(transition);
        planet.rotation.y = t * 0.24;
        ringMesh.scale.setScalar(0.86 + 0.14 * eased);
        ringMat.opacity = eased;
        (cassini.material as THREE.LineBasicMaterial).opacity = 0.24 * eased;
      };
      break;
    }

    // ── 6. Mechanical Engineering: Spur Gear Train ────────────────────────
    case 6: {
      rotating = false;
      const r1 = 0.72;
      const r2 = 1.2;
      const x1 = -1.04;
      const x2 = 0.88; // exact center distance r1 + r2 = 1.92

      const carrier = addMesh(
        root,
        new THREE.BoxGeometry(2.65, 0.34, 0.08),
        mat(0x30363b, 0.35, 0.6),
        2,
        -0.08,
        0,
        -0.24
      );

      const gear1Group = new THREE.Group();
      gear1Group.position.set(x1, 0, 0);
      root.add(gear1Group);
      const g1Geo = buildGearGeometry(18, r1, quality);
      addMesh(gear1Group, g1Geo, mat(0xa8b0ac, 0.56, 0.34), 0);
      addMesh(
        gear1Group,
        new THREE.CylinderGeometry(r1 * 0.31, r1 * 0.31, 0.24, 24),
        mat(0x88918d, 0.62, 0.3),
        0
      ).rotation.x = Math.PI / 2;
      addCircleRing(gear1Group, r1, 0xd4d9d1, 2, 0, 0.42).position.z = 0.12;

      const shaft1 = addMesh(
        root,
        new THREE.CylinderGeometry(0.11, 0.11, 0.75, 20),
        mat(0x6d7478, 0.72, 0.28),
        0,
        x1,
        0,
        0
      );
      shaft1.rotation.x = Math.PI / 2;

      const gear2Group = new THREE.Group();
      gear2Group.position.set(x2, 0, 0);
      root.add(gear2Group);
      const g2Geo = buildGearGeometry(30, r2, quality);
      addMesh(gear2Group, g2Geo, mat(0x7c9084, 0.52, 0.36), 1);
      addMesh(
        gear2Group,
        new THREE.CylinderGeometry(r2 * 0.29, r2 * 0.29, 0.24, 24),
        mat(0x65786d, 0.58, 0.32),
        1
      ).rotation.x = Math.PI / 2;
      addCircleRing(gear2Group, r2, 0xd4d9d1, 2, 0, 0.42).position.z = 0.12;

      const shaft2 = addMesh(
        root,
        new THREE.CylinderGeometry(0.14, 0.14, 0.75, 20),
        mat(0x6d7478, 0.72, 0.28),
        1,
        x2,
        0,
        0
      );
      shaft2.rotation.x = Math.PI / 2;

      let explodedMix = 0;

      update = (t, transition, mode, _nonce, dt) => {
        const eased = smoothstep(transition);
        const targetExplode = mode === "exploded" ? 1 : 0;
        explodedMix +=
          (targetExplode - explodedMix) * Math.min(1, (dt || 0.016) * 6);

        const zAssembly = (1 - eased) * 0.9;
        gear1Group.position.z = zAssembly + explodedMix * 0.55;
        gear2Group.position.z = -zAssembly - explodedMix * 0.22;
        shaft1.position.z = -zAssembly * 0.5 - explodedMix * 0.25;
        shaft2.position.z = zAssembly * 0.5 + explodedMix * 0.45;
        carrier.position.z = -0.24 - explodedMix * 0.45;

        // Exact 18:30 tooth meshing ratio: ω2 = -0.6 * ω1
        const w1 = t * 0.72;
        gear1Group.rotation.z = w1;
        gear2Group.rotation.z = -w1 * (18 / 30) + Math.PI / 30;
      };
      break;
    }
  }

  update(0, 1, LAB_MODELS[index]?.defaultMode ?? "default", 0, 0);
  return { root, update, rotating, getCameraTarget };
}

export function disposeModel(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((o) => {
    if (
      o instanceof THREE.Mesh ||
      o instanceof THREE.Line ||
      o instanceof THREE.Points ||
      o instanceof THREE.Sprite
    ) {
      if (o.geometry) geometries.add(o.geometry);
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m) continue;
        materials.add(m);
        const candidate = m as THREE.MeshStandardMaterial & {
          map?: THREE.Texture | null;
        };
        if (candidate.map) textures.add(candidate.map);
      }
    }
    if (o instanceof THREE.InstancedMesh) {
      o.dispose();
    }
  });

  geometries.forEach((g) => g.dispose());
  textures.forEach((t) => t.dispose());
  materials.forEach((m) => m.dispose());
}
