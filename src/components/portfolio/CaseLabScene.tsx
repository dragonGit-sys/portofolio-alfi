"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { X } from "lucide-react";
import type { LabColor, LabDetail, LabLocale, LabNode, LabSpec } from "@/fixtures/projectLabs";
import { getNodeInfo } from "@/fixtures/labNodeInfo";
import type { CaseTheme } from "@/lib/caseTheme";

type CaseLabSceneProps = {
  spec: LabSpec;
  theme: CaseTheme;
  locale: LabLocale;
  step: number;
  replayKey: number;
  buildKey: number;
  onReady?: () => void;
  onFail?: () => void;
};

type Palette = {
  active: Record<LabColor, string>;
  idle: string;
  idleDetail: string;
  ink: string;
  light: string;
  pipe: string;
  particle: string;
  shadow: string;
  ambient: number;
  hemi: number;
  sun: number;
};

const PALETTES: Record<CaseTheme, Palette> = {
  warm: {
    active: {
      blue: "#a9c8ec",
      rose: "#eab8ba",
      green: "#b7dda5",
      yellow: "#f2d38a",
      lilac: "#c8bdea",
      red: "#eba09a",
      steel: "#d8d1c3",
    },
    idle: "#dfd8c9",
    idleDetail: "#4a4338",
    ink: "#2a261f",
    light: "#fffaf0",
    pipe: "#51483a",
    particle: "#2a261f",
    shadow: "#2a261f",
    ambient: 0.85,
    hemi: 0.95,
    sun: 1.9,
  },
  mono: {
    active: {
      blue: "#f0f0ed",
      rose: "#d7d7d2",
      green: "#c3c3be",
      yellow: "#e8e8e3",
      lilac: "#cfcfca",
      red: "#aaaaa5",
      steel: "#93938e",
    },
    idle: "#3c3c39",
    idleDetail: "#92928d",
    ink: "#0b0b0b",
    light: "#f4f4f1",
    pipe: "#ecece7",
    particle: "#ffffff",
    shadow: "#000000",
    ambient: 0.8,
    hemi: 0.85,
    sun: 1.75,
  },
};

type LiveNode = {
  node: LabNode;
  group: THREE.Group;
  baseMat: THREE.MeshStandardMaterial;
  detailMat: THREE.MeshStandardMaterial;
  anchor: THREE.Vector3;
  active: boolean;
  scale: number;
  phase: number;
  introStep: number;
  introOrder: number;
  introduced: boolean;
  build: number;
  buildT: number;
  buildStart: number;
};

type LiveEdge = {
  edge: LabSpec["edges"][number];
  curve: THREE.Curve<THREE.Vector3>;
  mesh: THREE.Mesh;
  arrow: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  particles: THREE.Mesh[];
  firstStep: number;
  built: boolean;
  opacity: number;
  revealAt: number;
};

type RectBox = { x0: number; y0: number; x1: number; y1: number };

type LabelItem = {
  id: string;
  label: HTMLButtonElement;
  line: SVGLineElement | null;
  ax: number;
  ay: number;
  w: number;
  h: number;
  x: number;
  y: number;
};

function meshFlags(mesh: THREE.Mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function addMesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
) {
  const mesh = meshFlags(new THREE.Mesh(geometry, material));
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function addBox(
  parent: THREE.Object3D,
  material: THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
) {
  return addMesh(parent, new THREE.BoxGeometry(w, h, d), material, x, y, z);
}

function addRounded(
  parent: THREE.Object3D,
  material: THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  radius = 0.08,
) {
  const safeRadius = Math.max(
    0.004,
    Math.min(radius, w / 2 - 0.006, h / 2 - 0.006, d / 2 - 0.006),
  );
  return addMesh(
    parent,
    new RoundedBoxGeometry(w, h, d, 3, safeRadius),
    material,
    x,
    y,
    z,
  );
}

function addCylinder(
  parent: THREE.Object3D,
  material: THREE.Material,
  rTop: number,
  rBottom: number,
  h: number,
  x: number,
  y: number,
  z: number,
  segments = 24,
) {
  return addMesh(
    parent,
    new THREE.CylinderGeometry(rTop, rBottom, h, segments),
    material,
    x,
    y,
    z,
  );
}

function addBlockDetail(
  group: THREE.Group,
  node: LabNode,
  detailMat: THREE.Material,
  lightMat: THREE.Material,
) {
  const [w, h, d] = node.size;
  const top = h + 0.028;
  const detail: LabDetail = node.detail;

  if (detail === "switch") {
    addRounded(group, detailMat, w * 0.58, 0.05, 0.16, 0, top, d * 0.16, 0.02);
    for (let i = 0; i < 4; i += 1) {
      addBox(group, i === 1 ? lightMat : detailMat, 0.075, 0.035, 0.075, -w * 0.24 + i * w * 0.16, top + 0.005, -d * 0.14);
    }
    return;
  }

  if (detail === "router") {
    addCylinder(group, detailMat, 0.035, 0.045, 0.52, -w * 0.3, h + 0.26, -d * 0.28, 12);
    addCylinder(group, detailMat, 0.035, 0.045, 0.44, w * 0.3, h + 0.22, -d * 0.28, 12);
    for (let i = 0; i < 3; i += 1) {
      addRounded(group, i === 0 ? lightMat : detailMat, 0.12, 0.045, 0.13, -w * 0.22 + i * w * 0.22, top, d * 0.2, 0.02);
    }
    return;
  }

  if (detail === "server") {
    [-0.2, 0.2].forEach((offset, index) => {
      addRounded(group, detailMat, w * 0.56, 0.05, 0.15, 0, top, d * offset, 0.02);
      addBox(group, lightMat, 0.08, 0.025, 0.065, w * 0.34, top + 0.02, d * offset);
      addBox(group, detailMat, 0.07, 0.025, 0.065, w * 0.2, top + 0.02, d * offset);
      if (index === 0) {
        addRounded(group, detailMat, 0.045, 0.18, 0.22, -w * 0.42, h - 0.36, d * 0.49, 0.015);
      }
    });
    return;
  }

  if (detail === "web") {
    addRounded(group, detailMat, w * 0.62, 0.05, 0.18, 0, top, -d * 0.14, 0.02);
    for (let i = 0; i < 3; i += 1) {
      addBox(group, i === 1 ? lightMat : detailMat, 0.07, 0.03, 0.07, -w * 0.24 + i * w * 0.16, top + 0.01, -d * 0.14);
    }
    addRounded(group, lightMat, w * 0.32, 0.04, 0.13, 0, top, d * 0.22, 0.015);
    return;
  }

  if (detail === "chart") {
    const bars = [0.26, 0.5, 0.38];
    bars.forEach((bar, index) => {
      addRounded(
        group,
        index === 1 ? lightMat : detailMat,
        w * 0.14,
        bar,
        d * 0.16,
        -w * 0.22 + index * w * 0.22,
        h + bar / 2,
        d * 0.04,
        0.035,
      );
    });
    addRounded(group, detailMat, w * 0.58, 0.045, d * 0.16, 0, top, -d * 0.24, 0.02);
    return;
  }

  if (detail === "folder") {
    addRounded(group, detailMat, w * 0.4, 0.08, d * 0.16, -w * 0.18, top, -d * 0.34, 0.025);
    addRounded(group, lightMat, w * 0.46, 0.04, d * 0.13, w * 0.06, top, d * 0.14, 0.02);
    addRounded(group, detailMat, w * 0.36, 0.04, d * 0.1, w * 0.02, top, d * 0.34, 0.02);
    return;
  }

  if (detail === "camera") {
    const lens = new THREE.Group();
    lens.position.set(w * 0.16, h * 0.64, d / 2 + 0.06);
    group.add(lens);
    const outer = addCylinder(lens, detailMat, 0.32, 0.36, 0.16, 0, 0, 0, 24);
    outer.rotation.x = Math.PI / 2;
    const inner = addCylinder(lens, lightMat, 0.17, 0.2, 0.035, 0, 0, 0.11, 20);
    inner.rotation.x = Math.PI / 2;
    addBox(group, detailMat, 0.14, 0.22, 0.2, w * 0.16, h * 0.64 - 0.38, d / 2 + 0.02);
    addRounded(group, detailMat, w * 0.48, 0.055, 0.3, w * 0.16, h * 0.66 + 0.36, d / 2 + 0.08, 0.025);
    return;
  }

  if (detail === "tag") {
    addRounded(group, detailMat, w * 0.46, 0.045, d * 0.16, 0, top, d * 0.2, 0.02);
    addBox(group, lightMat, 0.075, 0.03, 0.075, -w * 0.22, top + 0.01, -d * 0.16);
    addBox(group, detailMat, 0.075, 0.03, 0.075, w * 0.02, top + 0.01, -d * 0.16);
    return;
  }
}

function buildNodeGroup(
  node: LabNode,
  baseMat: THREE.MeshStandardMaterial,
  detailMat: THREE.MeshStandardMaterial,
  lightMat: THREE.Material,
) {
  const group = new THREE.Group();
  group.position.set(node.pos[0], node.pos[1], node.pos[2]);
  const [w, h, d] = node.size;

  if (node.shape === "people") {
    addRounded(group, baseMat, w, h, d, 0, h / 2, 0, 0.13);
    const cols = [-0.32, 0, 0.32];
    const rows = [-0.28, 0.28];
    rows.forEach((row) => {
      cols.forEach((col, index) => {
        const px = col * w;
        const pz = row * d;
        const lift = (index + (row > 0 ? 1 : 0)) % 2 === 0 ? 0 : 0.035;
        const body = addMesh(
          group,
          new THREE.CapsuleGeometry(0.074, 0.2, 4, 10),
          detailMat,
          px,
          h + 0.2 + lift,
          pz,
        );
        body.rotation.y = (col + row) * 0.8;
        addMesh(
          group,
          new THREE.SphereGeometry(0.088, 16, 12),
          lightMat,
          px,
          h + 0.4 + lift,
          pz,
        );
      });
    });
    return group;
  }

  if (node.shape === "plate") {
    addRounded(group, baseMat, w, h, d, 0, h / 2, 0, Math.min(0.09, h * 0.35));

    if (node.detail === "tag") {
      addRounded(group, detailMat, w * 0.46, 0.04, d * 0.17, 0, h + 0.025, 0, 0.02);
      addBox(group, lightMat, 0.07, 0.03, 0.07, -w * 0.29, h + 0.015, -d * 0.22);
      addBox(group, detailMat, 0.07, 0.03, 0.07, -w * 0.1, h + 0.015, -d * 0.22);
    } else if (node.detail === "check") {
      const ring = addMesh(
        group,
        new THREE.TorusGeometry(Math.min(w, d) * 0.23, 0.06, 10, 30),
        detailMat,
        0,
        h + 0.07,
        0,
      );
      ring.rotation.x = Math.PI / 2;
      addCylinder(group, lightMat, 0.085, 0.085, 0.025, 0, h + 0.075, 0, 18);
    } else if (node.detail === "pump") {
      addRounded(group, detailMat, w * 0.21, 0.6, d * 0.22, -w * 0.19, h + 0.3, 0, 0.055);
      addRounded(group, detailMat, w * 0.46, 0.055, 0.12, w * 0.03, h + 0.45, 0, 0.025);
      addRounded(group, detailMat, 0.085, 0.26, 0.085, w * 0.28, h + 0.32, 0, 0.025);
      addBox(group, lightMat, w * 0.24, 0.04, 0.06, w * 0.25, h + 0.08, d * 0.26);
    }
    return group;
  }

  if (node.shape === "cylinder") {
    const body = addMesh(
      group,
      new THREE.CylinderGeometry(w * 0.44, w * 0.49, h, 32),
      baseMat,
      0,
      h / 2,
      0,
    );
    body.rotation.y = Math.PI / 4;
    addCylinder(group, detailMat, w * 0.27, w * 0.27, 0.03, 0, h + 0.018, 0, 24);

    if (node.detail === "db") {
      [0.36, 0.7].forEach((fraction) => {
        const band = addMesh(
          group,
          new THREE.CylinderGeometry(w * 0.455, w * 0.475, 0.05, 32, 1, true),
          detailMat,
          0,
          h * fraction,
          0,
        );
        band.rotation.y = Math.PI / 4;
      });
      addBox(group, lightMat, 0.075, 0.025, 0.075, w * 0.12, h + 0.045, -w * 0.1);
    } else if (node.detail === "tank") {
      [0.42, 0.78].forEach((fraction) => {
        const band = addMesh(
          group,
          new THREE.CylinderGeometry(w * 0.445, w * 0.465, 0.045, 32, 1, true),
          detailMat,
          0,
          h * fraction,
          0,
        );
        band.rotation.y = Math.PI / 4;
      });
      const gauge = addMesh(
        group,
        new THREE.TorusGeometry(w * 0.24, 0.045, 8, 24),
        detailMat,
        0,
        h + 0.055,
        0,
      );
      gauge.rotation.x = Math.PI / 2;
      addCylinder(group, lightMat, 0.07, 0.07, 0.03, 0, h + 0.065, 0, 16);
    }
    return group;
  }

  if (node.shape === "screen") {
    addRounded(group, baseMat, w, 0.28, d, 0, 0.14, 0, 0.09);
    const panelGroup = new THREE.Group();
    panelGroup.rotation.y = Math.PI / 4;
    group.add(panelGroup);
    const ph = h * 0.78;
    addRounded(panelGroup, baseMat, w * 0.86, ph, 0.24, 0, 0.28 + ph / 2, 0, 0.08);
    addRounded(panelGroup, detailMat, w * 0.68, ph * 0.64, 0.05, 0, 0.28 + ph * 0.53, 0.13, 0.035);
    addRounded(panelGroup, lightMat, w * 0.42, ph * 0.07, 0.025, 0, 0.28 + ph * 0.64, 0.165, 0.012);
    addRounded(panelGroup, lightMat, w * 0.26, ph * 0.05, 0.025, -w * 0.08, 0.28 + ph * 0.47, 0.165, 0.012);
    addRounded(panelGroup, detailMat, w * 0.18, ph * 0.05, 0.025, w * 0.24, 0.28 + ph * 0.47, 0.165, 0.012);
    return group;
  }

  if (node.shape === "cloud") {
    addRounded(group, baseMat, w * 0.94, 0.27, d * 0.86, 0, 0.135, 0, 0.1);
    const puffs: Array<[number, number, number, number]> = [
      [-0.26, 0.64, 0.06, 0.33],
      [0.0, 0.82, -0.04, 0.42],
      [0.27, 0.66, 0.04, 0.34],
      [0.1, 0.58, 0.22, 0.26],
    ];
    puffs.forEach(([x, y, z, radius]) => {
      const puff = addMesh(
        group,
        new THREE.SphereGeometry(radius, 24, 18),
        baseMat,
        x * w * 0.76,
        y,
        z * d,
      );
      puff.scale.set(1, 0.86, 0.9);
    });
    return group;
  }

  // Default rounded block with a detail kit on top.
  addRounded(group, baseMat, w, h, d, 0, h / 2, 0, Math.min(0.17, h * 0.24, w * 0.15, d * 0.15));
  addBlockDetail(group, node, detailMat, lightMat);
  return group;
}

function edgeCurve(from: LabNode, to: LabNode) {
  const a = new THREE.Vector3(from.pos[0], 0.26, from.pos[2]);
  const b = new THREE.Vector3(to.pos[0], 0.26, to.pos[2]);
  const dir = b.clone().sub(a);
  const length = dir.length();
  if (length < 0.001) return new THREE.LineCurve3(a, b);
  dir.normalize();
  const trimA = Math.min(Math.max(from.size[0], from.size[2]) * 0.38, length * 0.28);
  const trimB = Math.min(Math.max(to.size[0], to.size[2]) * 0.38, length * 0.28);
  const start = a.clone().addScaledVector(dir, trimA);
  const end = b.clone().addScaledVector(dir, -trimB);
  const mid = start.clone().add(end).multiplyScalar(0.5);
  mid.y += 0.13;
  return new THREE.QuadraticBezierCurve3(start, mid, end);
}

function fallbackProjection(spec: LabSpec) {
  const raw = spec.nodes.map((node) => ({
    node,
    u: node.pos[0] - node.pos[2],
    v: (node.pos[0] + node.pos[2]) * 0.42 - (node.pos[1] + node.size[1] * 0.55),
  }));
  const uValues = raw.map((item) => item.u);
  const vValues = raw.map((item) => item.v);
  const minU = Math.min(...uValues);
  const maxU = Math.max(...uValues);
  const minV = Math.min(...vValues);
  const maxV = Math.max(...vValues);
  const placed = raw.map((item) => ({
    node: item.node,
    x: 15 + ((item.u - minU) / (maxU - minU || 1)) * 70,
    y: 18 + ((item.v - minV) / (maxV - minV || 1)) * 64,
  }));
  return {
    placed,
    byId: new Map(placed.map((item) => [item.node.id, item])),
  };
}

function SceneFallback({
  spec,
  locale,
  step,
}: {
  spec: LabSpec;
  locale: LabLocale;
  step: number;
}) {
  const { placed, byId } = useMemo(() => fallbackProjection(spec), [spec]);
  const active = new Set(spec.steps[step]?.focus ?? []);
  const activeEdges = new Set(spec.steps[step]?.edges ?? []);
  return (
    <div className="lab-map">
      <p className="lab-map__note">
        {locale === "id"
          ? "Tampilan skematik 2D — WebGL tidak tersedia di perangkat ini."
          : "2D schematic view — WebGL is unavailable on this device."}
      </p>
      <svg
        className="lab-map__links"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {spec.edges.map((edge) => {
          const from = byId.get(edge.from);
          const to = byId.get(edge.to);
          if (!from || !to) return null;
          const isLive = activeEdges.has(edge.id);
          return (
            <line
              key={edge.id}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={isLive ? "is-live" : undefined}
            />
          );
        })}
      </svg>
      {placed.map(({ node, x, y }) => (
        <div
          key={node.id}
          className={`lab-map__node${active.has(node.id) ? " is-active" : ""}`}
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <strong>{node.label[locale]}</strong>
          <span>{node.tag[locale]}</span>
        </div>
      ))}
    </div>
  );
}

export function CaseLabScene({
  spec,
  theme,
  locale,
  step,
  replayKey,
  buildKey,
  onReady,
  onFail,
}: CaseLabSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lineRefs = useRef<Record<string, SVGLineElement | null>>({});
  const dotRefs = useRef<Record<string, SVGCircleElement | null>>({});
  const stateRef = useRef({ step, replayKey, buildKey });
  const apiRef = useRef<{ requestRender: () => void } | null>(null);
  const callbacksRef = useRef({ onReady, onFail });
  const [failed, setFailed] = useState(false);
  const [selection, setSelection] = useState<{ id: string; x: number; y: number } | null>(null);

  callbacksRef.current = { onReady, onFail };

  useEffect(() => {
    setFailed(false);
    setSelection(null);
  }, [spec, theme, buildKey]);

  useEffect(() => {
    if (!selection) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setSelection(null);
    };
    window.addEventListener("keydown", onKey, true);
    popRef.current?.querySelector<HTMLButtonElement>(".lab-node-pop__close")?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey, true);
  }, [selection]);

  useEffect(() => {
    stateRef.current = { step, replayKey, buildKey };
    apiRef.current?.requestRender();
  }, [step, replayKey, buildKey]);

  useEffect(() => {
    const host = hostRef.current;
    const canvasHost = canvasHostRef.current;
    if (!host || !canvasHost) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFailed(true);
      callbacksRef.current.onFail?.();
      return;
    }

    let disposed = false;
    const palette = PALETTES[theme];
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 80);
    const nodeCount = Math.max(spec.nodes.length, 1);
    const centroid = spec.nodes.reduce(
      (sum, node) => ({
        x: sum.x + node.pos[0] / nodeCount,
        z: sum.z + node.pos[2] / nodeCount,
      }),
      { x: 0, z: 0 },
    );
    const SPREAD = 1.36;
    const nodes: LabNode[] = spec.nodes.map((node) => ({
      ...node,
      pos: [
        centroid.x + (node.pos[0] - centroid.x) * SPREAD,
        node.pos[1],
        centroid.z + (node.pos[2] - centroid.z) * SPREAD,
      ],
    }));
    const target = new THREE.Vector3(centroid.x, spec.target[1], centroid.z);
    const baseCameraPos = new THREE.Vector3(
      target.x + 9.6,
      target.y + 8.6,
      target.z + 12.4,
    );
    camera.position.copy(baseCameraPos);
    camera.lookAt(target);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.className = "lab-canvas";
    canvasHost.appendChild(renderer.domElement);

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = media.matches;
    let width = 1;
    let height = 1;

    // Lights — warm, soft shadows over a shadow-catching floor.
    const ambient = new THREE.AmbientLight(0xffffff, palette.ambient);
    scene.add(ambient);
    const hemi = new THREE.HemisphereLight(
      theme === "warm" ? 0xfff8eb : 0xf4f4f1,
      theme === "warm" ? 0xb9a98f : 0x181816,
      palette.hemi,
    );
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffffff, palette.sun);
    sun.position.set(6.5, 12, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -8;
    sun.shadow.camera.right = 8;
    sun.shadow.camera.top = 8;
    sun.shadow.camera.bottom = -8;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 36;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    scene.add(sun);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.ShadowMaterial({
        color: palette.shadow,
        opacity: theme === "warm" ? 0.16 : 0.38,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.025;
    floor.receiveShadow = true;
    scene.add(floor);

    const lightMat = new THREE.MeshStandardMaterial({
      color: palette.light,
      roughness: 0.55,
      metalness: 0,
    });

    const introInfo = new Map<string, { step: number; order: number }>();
    spec.steps.forEach((stepSpec, stepIndex) => {
      let order = 0;
      for (const id of stepSpec.focus) {
        if (introInfo.has(id)) continue;
        introInfo.set(id, { step: stepIndex, order });
        order += 1;
      }
    });
    let introFallback = 0;
    const liveNodes: LiveNode[] = [];
    const nodeLookup = new Map<string, LabNode>();
    const pickGroups: THREE.Object3D[] = [];
    nodes.forEach((node, index) => {
      const intro = introInfo.get(node.id) ?? { step: 0, order: 1000 + introFallback };
      introFallback += 1;
      nodeLookup.set(node.id, node);
      const baseMat = new THREE.MeshStandardMaterial({
        color: palette.idle,
        roughness: 0.82,
        metalness: 0.02,
      });
      const detailMat = new THREE.MeshStandardMaterial({
        color: theme === "mono" ? palette.idleDetail : palette.ink,
        roughness: 0.62,
        metalness: 0.02,
      });
      const group = buildNodeGroup(node, baseMat, detailMat, lightMat);
      group.userData.nodeId = node.id;
      pickGroups.push(group);
      scene.add(group);
      const offset = node.labelOffset ?? [0, node.size[1] + 0.62, 0];
      liveNodes.push({
        node,
        group,
        baseMat,
        detailMat,
        anchor: new THREE.Vector3(
          node.pos[0] + offset[0],
          node.pos[1] + offset[1],
          node.pos[2] + offset[2],
        ),
        active: false,
        scale: 0.9,
        phase: index * 0.83,
        introStep: intro.step,
        introOrder: intro.order,
        introduced: true,
        build: 1,
        buildT: 1,
        buildStart: 0,
      });
    });

    const particleGeometry = new THREE.SphereGeometry(0.085, 12, 10);
    const particleMaterial = new THREE.MeshStandardMaterial({
      color: palette.particle,
      roughness: 0.5,
      metalness: 0,
    });
    const liveEdges: LiveEdge[] = [];
    const arrowGeometry = new THREE.ConeGeometry(0.13, 0.34, 12);
    spec.edges.forEach((edge) => {
      const from = nodeLookup.get(edge.from);
      const to = nodeLookup.get(edge.to);
      if (!from || !to) return;
      const curve = edgeCurve(from, to);
      const tubeGeometry = new THREE.TubeGeometry(curve, 28, 0.032, 6, false);
      const material = new THREE.MeshBasicMaterial({
        color: palette.pipe,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(tubeGeometry, material);
      mesh.visible = false;
      scene.add(mesh);
      const arrow = new THREE.Mesh(arrowGeometry, material);
      const arrowAt = 0.88;
      arrow.position.copy(curve.getPointAt(arrowAt));
      arrow.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        curve.getTangentAt(arrowAt).normalize(),
      );
      arrow.visible = false;
      scene.add(arrow);
      const particles: THREE.Mesh[] = [];
      for (let i = 0; i < 3; i += 1) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.visible = false;
        particle.castShadow = true;
        scene.add(particle);
        particles.push(particle);
      }
      liveEdges.push({
        edge,
        curve,
        mesh,
        arrow,
        material,
        particles,
        firstStep: Math.min(...edge.steps),
        built: false,
        opacity: 0,
        revealAt: 0,
      });
    });

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    const tmpProjected = new THREE.Vector3();
    const tmpPoint = new THREE.Vector3();

    let elapsed = 0;
    let currentStep = -1;
    let currentReplay = -1;
    let currentBuild = 0;
    let stepChangedAt = 0;
    let particleStart = 0;
    let raf = 0;
    let running = false;
    let lastTimestamp = 0;
    let visible = true;

    const viewBounds = (() => {
      camera.position.copy(baseCameraPos);
      camera.lookAt(target);
      camera.updateMatrixWorld();
      const inv = camera.matrixWorld.clone().invert();
      const corner = new THREE.Vector3();
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const item of liveNodes) {
        const [w, h, d] = item.node.size;
        const [px, py, pz] = item.node.pos;
        for (const sx of [-0.5, 0.5]) {
          for (const sz of [-0.5, 0.5]) {
            for (const sy of [0, 1]) {
              corner.set(px + sx * w, py + sy * h, pz + sz * d).applyMatrix4(inv);
              minX = Math.min(minX, corner.x);
              maxX = Math.max(maxX, corner.x);
              minY = Math.min(minY, corner.y);
              maxY = Math.max(maxY, corner.y);
            }
          }
        }
      }
      return { minX, maxX, minY, maxY };
    })();

    const updateCamera = () => {
      const padSide = width < 520 ? 12 : 20;
      const padTop = width < 520 ? 34 : 54;
      const padBottom = width < 520 ? 16 : 28;
      const spanX = Math.max(viewBounds.maxX - viewBounds.minX, 0.6);
      const spanY = Math.max(viewBounds.maxY - viewBounds.minY, 0.6);
      const scaleX = Math.max(width - padSide * 2, 80) / spanX;
      const scaleY = Math.max(height - padTop - padBottom, 60) / spanY;
      const minScale = height / (spec.viewSize * 1.4);
      const maxScale = height / 4.4;
      const pxPerUnit = Math.min(Math.max(Math.min(scaleX, scaleY), minScale), maxScale);
      const viewWidth = width / pxPerUnit;
      const viewHeight = height / pxPerUnit;
      const midX = (viewBounds.minX + viewBounds.maxX) / 2;
      const slack = Math.max(0, height - spanY * pxPerUnit - padTop - padBottom);
      const topPad = padTop + slack * 0.35;
      camera.left = midX - viewWidth / 2;
      camera.right = midX + viewWidth / 2;
      camera.top = viewBounds.maxY + topPad / pxPerUnit;
      camera.bottom = camera.top - viewHeight;
      camera.updateProjectionMatrix();
    };

    const renderAt = (time: number, dt: number) => {
      const state = stateRef.current;
      if (state.step !== currentStep) {
        currentStep = state.step;
        stepChangedAt = elapsed;
        particleStart = elapsed;
      }
      if (state.replayKey !== currentReplay) {
        currentReplay = state.replayKey;
        stepChangedAt = elapsed;
        particleStart = elapsed;
      }
      if (state.buildKey !== currentBuild) {
        currentBuild = state.buildKey;
        stepChangedAt = elapsed;
        particleStart = elapsed;
        if (currentBuild > 0) {
          for (const item of liveNodes) {
            item.introduced = false;
            item.build = 0;
            item.buildT = 0;
            item.buildStart = 0;
            item.group.visible = false;
          }
          for (const edge of liveEdges) {
            edge.built = false;
            edge.opacity = 0;
          }
        } else {
          for (const item of liveNodes) {
            item.introduced = true;
            item.build = 1;
            item.buildT = 1;
            item.group.visible = true;
          }
        }
      }

      const building = currentBuild > 0;
      const stepFocus = spec.steps[currentStep] ?? spec.steps[0];
      const activeNodes = new Set(stepFocus?.focus ?? []);
      const activeEdges = new Set(stepFocus?.edges ?? []);
      const since = Math.max(0, elapsed - stepChangedAt);
      const nodeItems = new Map(liveNodes.map((item) => [item.node.id, item]));

      for (const item of liveNodes) {
        const available = !building || currentStep >= item.introStep;
        if (available && !item.introduced) {
          item.introduced = true;
          item.buildT = 0;
          item.build = 0;
          item.buildStart = elapsed + (reduced ? 0 : item.introOrder * 0.14);
          item.scale = 0.9;
        } else if (!available && item.introduced) {
          item.introduced = false;
          item.buildT = 0;
          item.build = 0;
        }
        if (item.introduced && item.buildT < 1) {
          if (reduced) {
            item.buildT = 1;
            item.build = 1;
          } else {
            const raw = Math.min(1, Math.max(0, (elapsed - item.buildStart) / 0.62));
            item.buildT = raw;
            if (raw >= 1) {
              item.build = 1;
            } else if (raw <= 0) {
              item.build = 0;
            } else {
              const back = 1.9;
              const c3 = back + 1;
              item.build =
                1 + c3 * Math.pow(raw - 1, 3) + back * Math.pow(raw - 1, 2);
            }
          }
        }

        const isActive = available && activeNodes.has(item.node.id);
        if (isActive !== item.active) {
          item.active = isActive;
          item.baseMat.color.set(isActive ? palette.active[item.node.color] : palette.idle);
          item.detailMat.color.set(
            theme === "mono" && !isActive ? palette.idleDetail : palette.ink,
          );
        }
        const baseTarget = isActive ? 1 : 0.88;
        const pop =
          isActive && !reduced
            ? 0.14 * Math.exp(-since * 4.2) * Math.cos(since * 11)
            : 0;
        const targetScale = baseTarget + pop;
        item.scale += (targetScale - item.scale) * (dt > 0 ? 1 - Math.exp(-dt * 10) : 1);
        item.group.visible = item.introduced && item.build > 0.002;
        item.group.scale.setScalar(
          Math.max(0.0001, item.scale * (item.introduced ? item.build : 0)),
        );
        const bob =
          isActive && !reduced ? 0.025 + Math.sin(elapsed * 2.1 + item.phase) * 0.035 : 0;
        const drop =
          item.introduced && !reduced ? -(1 - item.buildT) * (1 - item.buildT) * 0.24 : 0;
        item.group.position.y = bob + drop;

        const shown = item.introduced && item.build > 0.55;
        const label = labelRefs.current[item.node.id];
        if (label) {
          label.classList.toggle("is-active", isActive);
          label.classList.toggle("is-unbuilt", !shown);
        }
        const leader = lineRefs.current[item.node.id];
        if (leader) {
          leader.classList.toggle("is-active", isActive);
          leader.classList.toggle("is-unbuilt", !shown);
        }
        const dot = dotRefs.current[item.node.id];
        if (dot) {
          dot.classList.toggle("is-active", isActive);
          dot.classList.toggle("is-unbuilt", !shown);
        }
      }

      let freshEdges = 0;
      liveEdges.forEach((item, edgeIndex) => {
        const fromItem = nodeItems.get(item.edge.from);
        const toItem = nodeItems.get(item.edge.to);
        const endpointsReady =
          !building ||
          (!!fromItem?.introduced &&
            fromItem.buildT > 0.7 &&
            !!toItem?.introduced &&
            toItem.buildT > 0.7);
        const built = currentStep >= item.firstStep && endpointsReady;
        const live = built && activeEdges.has(item.edge.id);
        if (built && !item.built) {
          item.built = true;
          item.revealAt = elapsed + (reduced ? 0 : freshEdges * 0.16);
          freshEdges += 1;
        } else if (!built && item.built) {
          item.built = false;
          item.opacity = 0;
        }
        const targetOpacity = built ? (live ? 0.92 : 0.3) : 0;
        item.opacity +=
          (targetOpacity - item.opacity) * (dt > 0 ? 1 - Math.exp(-dt * 8) : 1);
        const reveal =
          reduced || !built
            ? 1
            : Math.min(1, Math.max(0, (elapsed - item.revealAt) / 0.65));
        const revealEase = reveal * reveal * (3 - 2 * reveal);
        const geometry = item.mesh.geometry as THREE.BufferGeometry;
        const totalCount = geometry.index
          ? geometry.index.count
          : (geometry.attributes.position?.count ?? 0);
        item.mesh.visible = built && revealEase > 0.02;
        item.arrow.visible = built && revealEase > 0.82;
        item.material.opacity = item.opacity * revealEase;
        geometry.setDrawRange(
          0,
          Math.max(3, Math.floor((totalCount * revealEase) / 3) * 3),
        );

        item.particles.forEach((particle, index) => {
          if (!live || revealEase < 0.45) {
            particle.visible = false;
            return;
          }
          particle.visible = true;
          const staticU = 0.2 + index * 0.28;
          const movingU =
            ((Math.max(0, elapsed - particleStart) * 0.24 +
              index * 0.29 +
              edgeIndex * 0.13) %
              0.72) +
            0.04;
          const u = reduced ? staticU : movingU;
          item.curve.getPointAt(u, tmpPoint);
          if (!reduced) tmpPoint.y += Math.sin(elapsed * 4 + index + edgeIndex) * 0.025;
          particle.position.copy(tmpPoint);
        });
      });

      if (!reduced) {
        pointerCurrent.lerp(pointerTarget, 1 - Math.exp(-dt * 4));
        camera.position.set(
          baseCameraPos.x + pointerCurrent.x * 0.55,
          baseCameraPos.y + pointerCurrent.y * 0.36,
          baseCameraPos.z,
        );
        camera.lookAt(target);
      }
      camera.updateMatrixWorld();

      const labelItems: LabelItem[] = [];
      for (const item of liveNodes) {
        const label = labelRefs.current[item.node.id];
        if (!label) continue;
        if (!item.introduced || item.build <= 0.55) continue;
        tmpProjected.copy(item.anchor).project(camera);
        labelItems.push({
          id: item.node.id,
          label,
          line: lineRefs.current[item.node.id] ?? null,
          ax: (tmpProjected.x * 0.5 + 0.5) * width,
          ay: (-tmpProjected.y * 0.5 + 0.5) * height,
          w: label.offsetWidth || 96,
          h: label.offsetHeight || 42,
          x: 0,
          y: 0,
        });
      }

      const blockers: RectBox[] = [];
      const cornerPoint = new THREE.Vector3();
      for (const item of liveNodes) {
        if (!item.introduced || item.build <= 0.55) continue;
        const [nw, nh, nd] = item.node.size;
        const [nx, ny, nz] = item.node.pos;
        let rx0 = Infinity;
        let ry0 = Infinity;
        let rx1 = -Infinity;
        let ry1 = -Infinity;
        for (const sx of [-0.5, 0.5]) {
          for (const sz of [-0.5, 0.5]) {
            for (const sy of [0, 1]) {
              cornerPoint
                .set(nx + sx * nw, ny + sy * nh, nz + sz * nd)
                .project(camera);
              rx0 = Math.min(rx0, (cornerPoint.x * 0.5 + 0.5) * width);
              rx1 = Math.max(rx1, (cornerPoint.x * 0.5 + 0.5) * width);
              ry0 = Math.min(ry0, (-cornerPoint.y * 0.5 + 0.5) * height);
              ry1 = Math.max(ry1, (-cornerPoint.y * 0.5 + 0.5) * height);
            }
          }
        }
        blockers.push({ x0: rx0 - 5, y0: ry0 - 5, x1: rx1 + 5, y1: ry1 + 5 });
      }

      const hits = (box: RectBox, list: RectBox[], margin: number) =>
        list.some(
          (other) =>
            box.x0 < other.x1 + margin &&
            box.x1 > other.x0 - margin &&
            box.y0 < other.y1 + margin &&
            box.y1 > other.y0 - margin,
        );

      const bottomReserve = width < 520 ? 10 : 42;
      const edgePad = 8;
      const placed: RectBox[] = [];
      const ordered = [...labelItems].sort((a, b) => a.ay - b.ay || a.ax - b.ax);
      for (const item of ordered) {
        const { w, h } = item;
        const minCx = edgePad + w / 2;
        const maxCx = Math.max(minCx, width - edgePad - w / 2);
        const minBottom = edgePad + h;
        const maxBottom = Math.max(minBottom, height - bottomReserve);
        const prefX = Math.min(Math.max(item.ax, minCx), maxCx);
        const prefBottom = Math.min(Math.max(item.ay - 4, minBottom), maxBottom);
        let best: { x: number; y: number; cost: number } | null = null;
        let fallback: { x: number; y: number; cost: number } | null = null;
        for (let bottom = minBottom; bottom <= maxBottom; bottom += 4) {
          for (let cx = minCx; cx <= maxCx; cx += 8) {
            const box: RectBox = {
              x0: cx - w / 2,
              x1: cx + w / 2,
              y0: bottom - h,
              y1: bottom,
            };
            const belowNode = bottom - h / 2 > item.ay + 4 ? 120 : 0;
            const cost =
              Math.abs(cx - prefX) * 1.1 + Math.abs(bottom - prefBottom) * 1.2 + belowNode;
            if (hits(box, placed, 4)) continue;
            if (hits(box, blockers, 2)) {
              if (!fallback || cost < fallback.cost) fallback = { x: cx, y: bottom, cost };
              continue;
            }
            if (!best || cost < best.cost) best = { x: cx, y: bottom, cost };
          }
        }
        const chosen = best ?? fallback ?? { x: prefX, y: prefBottom, cost: 0 };
        item.x = chosen.x;
        item.y = chosen.y;
        placed.push({ x0: chosen.x - w / 2, x1: chosen.x + w / 2, y0: chosen.y - h, y1: chosen.y });
      }

      for (const item of labelItems) {
        item.label.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
        const line = item.line;
        if (!line) continue;
        const left = item.x - item.w / 2;
        const right = item.x + item.w / 2;
        const top = item.y - item.h;
        const attachX = Math.min(Math.max(item.ax, left), right);
        let attachY: number;
        if (item.ax < left || item.ax > right) {
          attachY = Math.min(Math.max(item.ay, top), item.y);
        } else if (item.ay >= item.y) {
          attachY = item.y;
        } else if (item.ay <= top) {
          attachY = top;
        } else {
          attachY = item.ay;
        }
        line.setAttribute("x1", attachX.toFixed(1));
        line.setAttribute("y1", attachY.toFixed(1));
        line.setAttribute("x2", item.ax.toFixed(1));
        line.setAttribute("y2", item.ay.toFixed(1));
        const dot = dotRefs.current[item.id];
        if (dot) {
          dot.setAttribute("cx", item.ax.toFixed(1));
          dot.setAttribute("cy", item.ay.toFixed(1));
        }
      }

      renderer.render(scene, camera);
    };

    const resize = () => {
      // Layout size stays true while an ancestor (modal entrance) is scaled.
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      updateCamera();
      renderAt(elapsed, 0);
    };

    const tick = (timestamp: number) => {
      if (!running || disposed) return;
      if (!lastTimestamp) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.06);
      lastTimestamp = timestamp;
      elapsed += dt;
      renderAt(elapsed, dt);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced || disposed || !visible || document.hidden) return;
      running = true;
      lastTimestamp = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = host.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      pointerTarget.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerTarget.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onPointerLeave = () => {
      pointerTarget.set(0, 0);
    };

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const pickNodeId = (clientX: number, clientY: number): string | null => {
      const rect = host.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return null;
      pointerNdc.set(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -(((clientY - rect.top) / rect.height) * 2 - 1),
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(pickGroups, true);
      for (const hit of hits) {
        let shown = true;
        for (let node: THREE.Object3D | null = hit.object; node; node = node.parent) {
          if (!node.visible) {
            shown = false;
            break;
          }
        }
        if (!shown) continue;
        for (let node: THREE.Object3D | null = hit.object; node; node = node.parent) {
          const nodeId = node.userData?.nodeId;
          if (typeof nodeId === "string") return nodeId;
        }
      }
      return null;
    };
    const onHostClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(".lab-node-tag, .lab-node-pop")) return;
      const rect = host.getBoundingClientRect();
      const nodeId = pickNodeId(event.clientX, event.clientY);
      if (!nodeId) {
        setSelection(null);
        return;
      }
      setSelection({ id: nodeId, x: event.clientX - rect.left, y: event.clientY - rect.top });
    };
    const onHostMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(".lab-node-tag, .lab-node-pop")) {
        host.style.removeProperty("cursor");
        return;
      }
      host.style.cursor = pickNodeId(event.clientX, event.clientY) ? "pointer" : "";
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = () => {
      reduced = media.matches;
      if (reduced) {
        stop();
        pointerCurrent.set(0, 0);
        camera.position.copy(baseCameraPos);
        renderAt(elapsed, 0);
      } else {
        start();
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stop();
      setFailed(true);
      callbacksRef.current.onFail?.();
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);
    host.addEventListener("click", onHostClick);
    host.addEventListener("pointermove", onHostMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    media.addEventListener("change", onMotionChange);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.04 },
    );
    intersectionObserver.observe(host);

    resize();
    renderAt(0, 0);
    host.dataset.ready = "true";
    apiRef.current = {
      requestRender: () => {
        if (reduced) renderAt(elapsed, 0);
      },
    };
    callbacksRef.current.onReady?.();
    start();

    return () => {
      disposed = true;
      stop();
      apiRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      host.removeEventListener("click", onHostClick);
      host.removeEventListener("pointermove", onHostMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      media.removeEventListener("change", onMotionChange);
      host.removeAttribute("data-ready");
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
        else material?.dispose();
      });
      lightMat.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === canvasHost) {
        canvasHost.removeChild(renderer.domElement);
      }
    };
  }, [spec, theme]);

  const stepFocus = spec.steps[step] ?? spec.steps[0];
  const ariaNodes = spec.nodes.map((node) => node.label[locale]).join(", ");
  const selectedNode = selection ? spec.nodes.find((node) => node.id === selection.id) : undefined;
  const selectedInfo = selection ? getNodeInfo(spec.scene, selection.id) : undefined;
  const selected =
    selection && selectedNode && selectedInfo
      ? { ...selection, label: selectedNode.label, tag: selectedNode.tag, info: selectedInfo }
      : null;
  const hostWidth = hostRef.current?.clientWidth ?? 640;
  const hostHeight = hostRef.current?.clientHeight ?? 320;
  const popLeft = selected ? Math.min(Math.max(8, selected.x - 126), Math.max(8, hostWidth - 260)) : 0;
  const popTop = selected
    ? selected.y > hostHeight / 2
      ? Math.max(8, selected.y - 150)
      : Math.min(Math.max(8, selected.y + 16), Math.max(8, hostHeight - 168))
    : 0;

  return (
    <div
      className={`lab-scene${selected ? " has-selection" : ""}`}
      ref={hostRef}
      role="group"
      aria-label={`${spec.shortTitle[locale]}: ${ariaNodes}`}
    >
      <div className="lab-scene__canvas" ref={canvasHostRef} />
      <svg className="lab-leaders" aria-hidden="true">
        {spec.nodes.map((node) => (
          <g key={node.id}>
            <line
              className="lab-leader"
              ref={(element) => {
                lineRefs.current[node.id] = element;
              }}
            />
            <circle
              className="lab-leader-dot"
              r="2.4"
              ref={(element) => {
                dotRefs.current[node.id] = element;
              }}
            />
          </g>
        ))}
      </svg>
      <div className="lab-labels">
        {spec.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className="lab-node-tag"
            data-node={node.id}
            ref={(element) => {
              labelRefs.current[node.id] = element;
            }}
            onClick={(event) => {
              const host = hostRef.current;
              if (!host) return;
              const hostRect = host.getBoundingClientRect();
              const tagRect = event.currentTarget.getBoundingClientRect();
              setSelection({
                id: node.id,
                x: tagRect.left - hostRect.left + tagRect.width / 2,
                y: tagRect.top - hostRect.top + tagRect.height / 2,
              });
            }}
          >
            <span>{node.label[locale]}</span>
            <small>{node.tag[locale]}</small>
          </button>
        ))}
      </div>
      {selected && (
        <div
          className="lab-node-pop"
          ref={popRef}
          role="dialog"
          aria-label={`${selected.label[locale]}: ${selected.tag[locale]}`}
          style={{ left: `${popLeft}px`, top: `${popTop}px` }}
        >
          <div className="lab-node-pop__head">
            <div className="lab-node-pop__meta">
              <p className="lab-node-pop__kicker">
                {locale === "id" ? "Fungsi perangkat" : "Device function"}
              </p>
              <strong className="lab-node-pop__title">{selected.label[locale]}</strong>
              <span className="lab-node-pop__tag">{selected.tag[locale]}</span>
            </div>
            <button
              type="button"
              className="lab-node-pop__close"
              aria-label={locale === "id" ? "Tutup info" : "Close info"}
              onClick={() => setSelection(null)}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </div>
          <p className="lab-node-pop__body">{selected.info[locale]}</p>
        </div>
      )}
      {failed && (
        <div className="lab-scene__fallback">
          <SceneFallback spec={spec} locale={locale} step={step} />
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        {stepFocus?.focus.length
          ? spec.nodes
              .filter((node) => stepFocus.focus.includes(node.id))
              .map((node) => node.label[locale])
              .join(", ")
          : ""}
      </span>
    </div>
  );
}
