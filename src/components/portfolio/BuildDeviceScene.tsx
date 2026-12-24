"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { BuildDeviceKind } from "@/fixtures/profile";

export type BuildStageControl = {
  device: number;
  progress: number;
  chapterProgress: number;
};

type BuildDeviceSceneProps = {
  control: { current: BuildStageControl };
  kinds: BuildDeviceKind[];
  onReady?: () => void;
  onFail?: () => void;
};

type Vec3 = [number, number, number];

type Mats = {
  body: THREE.MeshStandardMaterial;
  plastic: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  ledA: THREE.MeshStandardMaterial;
  ledB: THREE.MeshStandardMaterial;
  ledC: THREE.MeshStandardMaterial;
  ledRed: THREE.MeshStandardMaterial;
};

const MONO = '"JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';

function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

function plane(w: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

function instanced(geo: THREE.BufferGeometry, mat: THREE.Material, positions: Vec3[]) {
  const mesh = new THREE.InstancedMesh(geo, mat, positions.length);
  const dummy = new THREE.Object3D();
  positions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

function makeTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function panelMaterial(tex: THREE.Texture | null) {
  return new THREE.MeshStandardMaterial({
    color: tex ? 0xffffff : 0x141414,
    map: tex ?? undefined,
    emissive: tex ? 0xffffff : 0x000000,
    emissiveMap: tex ?? undefined,
    emissiveIntensity: 0.28,
    metalness: 0.35,
    roughness: 0.5,
  });
}

function drawRackPanel(title: string, sub: string, rightNote: string, titleRatio = 0.34) {
  return (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#1b1b1b");
    grad.addColorStop(0.5, "#121212");
    grad.addColorStop(1, "#0b0b0b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(0, 0, w, Math.max(2, h * 0.014));
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(0, h - Math.max(3, h * 0.02), w, Math.max(3, h * 0.02));

    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillStyle = "#f4f4f2";
    ctx.font = `700 ${Math.round(h * titleRatio)}px ${MONO}`;
    ctx.fillText(title, w * 0.022, h * 0.56);

    ctx.fillStyle = "rgba(244,244,242,0.58)";
    ctx.font = `500 ${Math.round(h * 0.15)}px ${MONO}`;
    ctx.fillText(sub, w * 0.022, h * 0.84);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(244,244,242,0.62)";
    ctx.font = `600 ${Math.round(h * 0.15)}px ${MONO}`;
    ctx.fillText(rightNote, w * 0.978, h * 0.5);

    ctx.strokeStyle = "rgba(244,244,242,0.14)";
    ctx.lineWidth = Math.max(2, h * 0.012);
    ctx.beginPath();
    ctx.moveTo(w * 0.022, h * 0.66);
    ctx.lineTo(w * 0.2, h * 0.66);
    ctx.stroke();
  };
}

function drawApTop(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.46, w * 0.04, w * 0.5, h * 0.5, w * 0.5);
  bg.addColorStop(0, "#222222");
  bg.addColorStop(0.7, "#141414");
  bg.addColorStop(1, "#0c0c0c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(244,244,242,0.2)";
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 12]);
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.5, w * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#f4f4f2";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${Math.round(w * 0.085)}px ${MONO}`;
  ctx.fillText("ACCESS POINT", w * 0.5, h * 0.26);
  ctx.fillStyle = "rgba(244,244,242,0.6)";
  ctx.font = `500 ${Math.round(w * 0.055)}px ${MONO}`;
  ctx.fillText("WI-FI · PoE", w * 0.5, h * 0.74);
}

function tiltWrap(tilt: number) {
  const outer = new THREE.Group();
  const inner = new THREE.Group();
  inner.rotation.x = tilt;
  outer.add(inner);
  return { outer, inner };
}

function createSwitch(m: Mats): THREE.Group {
  const { outer, inner } = tiltWrap(0.16);
  const W = 3.6;
  const H = 0.46;
  const D = 1.7;
  inner.add(box(W, H, D, m.body));
  inner.add(
    instanced(
      new THREE.BoxGeometry(0.045, 0.006, 1.02),
      m.dark,
      Array.from({ length: 16 }, (_, i): Vec3 => [-1.15 + i * 0.14, H / 2 + 0.002, -0.12]),
    ),
  );
  for (const side of [-1, 1]) {
    inner.add(box(0.1, H + 0.08, 0.06, m.steel, side * (W / 2 + 0.05), 0, D / 2 - 0.12));
  }

  const front = D / 2 + 0.002;
  inner.add(
    plane(
      W - 0.12,
      H - 0.08,
      panelMaterial(makeTexture(1376, 160, drawRackPanel("SWITCH", "L2/L3 · 24-PORT", "VLAN 10 · 20 · 30"))),
      0,
      0,
      front,
    ),
  );

  const portXs = Array.from({ length: 12 }, (_, i) => -0.86 + i * 0.135);
  const rows = [0.078, -0.062];
  const frames: Vec3[] = [];
  const holes: Vec3[] = [];
  const ledsA: Vec3[] = [];
  const ledsB: Vec3[] = [];
  portXs.forEach((x, i) => {
    rows.forEach((y) => {
      frames.push([x, y, front + 0.022]);
      holes.push([x, y, front + 0.03]);
    });
    (i % 2 === 0 ? ledsA : ledsB).push([x, 0.162, front + 0.012]);
  });
  inner.add(instanced(new THREE.BoxGeometry(0.105, 0.098, 0.044), m.steel, frames));
  inner.add(instanced(new THREE.BoxGeometry(0.07, 0.062, 0.05), m.dark, holes));
  inner.add(instanced(new THREE.BoxGeometry(0.05, 0.02, 0.02), m.ledA, ledsA));
  inner.add(instanced(new THREE.BoxGeometry(0.05, 0.02, 0.02), m.ledB, ledsB));

  const sfpFrames: Vec3[] = [];
  const sfpHoles: Vec3[] = [];
  const sfpLeds: Vec3[] = [];
  [0.86, 1.08].forEach((x) => {
    sfpFrames.push([x, -0.02, front + 0.02]);
    sfpHoles.push([x, -0.02, front + 0.028]);
    sfpLeds.push([x, 0.09, front + 0.012]);
  });
  inner.add(instanced(new THREE.BoxGeometry(0.15, 0.11, 0.04), m.steel, sfpFrames));
  inner.add(instanced(new THREE.BoxGeometry(0.11, 0.075, 0.05), m.dark, sfpHoles));
  inner.add(instanced(new THREE.BoxGeometry(0.04, 0.02, 0.02), m.ledC, sfpLeds));

  return outer;
}

function createFortigate(m: Mats): THREE.Group {
  const { outer, inner } = tiltWrap(0.16);
  const W = 3.4;
  const H = 0.46;
  const D = 1.6;
  inner.add(box(W, H, D, m.body));
  inner.add(
    instanced(
      new THREE.BoxGeometry(0.035, 0.07, 0.85),
      m.plastic,
      Array.from({ length: 13 }, (_, i): Vec3 => [-0.84 + i * 0.14, H / 2 + 0.035, -0.18]),
    ),
  );
  for (const side of [-1, 1]) {
    inner.add(box(0.1, H + 0.08, 0.06, m.steel, side * (W / 2 + 0.05), 0, D / 2 - 0.12));
  }

  const front = D / 2 + 0.002;
  inner.add(
    plane(
      W - 0.12,
      H - 0.08,
      panelMaterial(makeTexture(1360, 160, drawRackPanel("FORTIGATE", "100F · EDGE FIREWALL", "NAT · POLICY · VPN"))),
      0,
      0,
      front,
    ),
  );

  const portXs = Array.from({ length: 8 }, (_, i) => -0.62 + i * 0.135);
  const frames: Vec3[] = [];
  const holes: Vec3[] = [];
  const ledsA: Vec3[] = [];
  const ledsB: Vec3[] = [];
  portXs.forEach((x, i) => {
    frames.push([x, -0.03, front + 0.022]);
    holes.push([x, -0.03, front + 0.03]);
    (i % 2 === 0 ? ledsA : ledsB).push([x, 0.075, front + 0.012]);
  });
  inner.add(instanced(new THREE.BoxGeometry(0.105, 0.098, 0.044), m.steel, frames));
  inner.add(instanced(new THREE.BoxGeometry(0.07, 0.062, 0.05), m.dark, holes));
  inner.add(instanced(new THREE.BoxGeometry(0.05, 0.02, 0.02), m.ledA, ledsA));
  inner.add(instanced(new THREE.BoxGeometry(0.05, 0.02, 0.02), m.ledB, ledsB));

  const sfpFrames: Vec3[] = [];
  const sfpHoles: Vec3[] = [];
  const sfpLeds: Vec3[] = [];
  [0.6, 0.82].forEach((x) => {
    sfpFrames.push([x, -0.03, front + 0.02]);
    sfpHoles.push([x, -0.03, front + 0.028]);
    sfpLeds.push([x, 0.075, front + 0.012]);
  });
  inner.add(instanced(new THREE.BoxGeometry(0.15, 0.11, 0.04), m.steel, sfpFrames));
  inner.add(instanced(new THREE.BoxGeometry(0.11, 0.075, 0.05), m.dark, sfpHoles));
  inner.add(instanced(new THREE.BoxGeometry(0.04, 0.02, 0.02), m.ledRed, sfpLeds));

  return outer;
}

function createAccessPoint(m: Mats): THREE.Group {
  const { outer, inner } = tiltWrap(0.42);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.14, 1.24, 0.24, 72), m.body);
  inner.add(body);

  const bezelTop = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.05, 12, 72), m.body);
  bezelTop.rotation.x = Math.PI / 2;
  bezelTop.position.y = 0.12;
  inner.add(bezelTop);

  const bezelBottom = new THREE.Mesh(new THREE.TorusGeometry(1.24, 0.05, 12, 72), m.body);
  bezelBottom.rotation.x = Math.PI / 2;
  bezelBottom.position.y = -0.12;
  inner.add(bezelBottom);

  const topFace = new THREE.Mesh(
    new THREE.CircleGeometry(1.12, 72),
    panelMaterial(makeTexture(512, 512, drawApTop)),
  );
  topFace.rotation.x = -Math.PI / 2;
  topFace.position.y = 0.123;
  inner.add(topFace);

  const groove = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.014, 8, 72), m.dark);
  groove.rotation.x = Math.PI / 2;
  groove.position.y = 0.126;
  inner.add(groove);

  const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.022, 10, 64), m.ledA);
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.y = 0.136;
  inner.add(ledRing);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.025, 32), m.steel);
  cap.position.y = 0.138;
  inner.add(cap);

  const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.1, 48), m.plastic);
  mount.position.y = -0.19;
  inner.add(mount);

  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i += 1) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.012, 8, 96), mat);
    ring.rotation.x = Math.PI / 2;
    ring.visible = false;
    outer.add(ring);
    rings.push(ring);
  }
  outer.userData.signalRings = rings;

  return outer;
}

function createRouter(m: Mats): THREE.Group {
  const { outer, inner } = tiltWrap(0.12);
  const W = 1.95;
  const H = 0.55;
  const D = 1.5;
  inner.add(box(W, H, D, m.body));
  inner.add(
    instanced(
      new THREE.BoxGeometry(0.9, 0.006, 0.04),
      m.dark,
      Array.from({ length: 9 }, (_, i): Vec3 => [0, H / 2 + 0.002, -0.55 + i * 0.11]),
    ),
  );

  const antGeo = new THREE.CylinderGeometry(0.03, 0.038, 1.42, 12);
  const antTilt = -0.16;
  const half = 0.71;
  for (const x of [-0.72, -0.24, 0.24, 0.72]) {
    const antenna = new THREE.Mesh(antGeo, m.plastic);
    antenna.position.set(x, H / 2 + half, -0.74);
    antenna.rotation.x = antTilt;
    inner.add(antenna);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 8), m.plastic);
    tip.position.set(
      x,
      H / 2 + half + half * Math.cos(antTilt),
      -0.74 + half * Math.sin(antTilt),
    );
    inner.add(tip);
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 16), m.steel);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(x, H / 2 + 0.02, -0.74);
    inner.add(hinge);
  }

  const front = D / 2 + 0.002;
  inner.add(
    plane(
      W - 0.1,
      H - 0.08,
      panelMaterial(makeTexture(1152, 290, drawRackPanel("MIKROTIK", "hEX · GIGABIT ROUTER", "RouterOS", 0.3))),
      0,
      0,
      front,
    ),
  );

  const portXs = Array.from({ length: 5 }, (_, i) => -0.28 + i * 0.135);
  const frames: Vec3[] = [];
  const holes: Vec3[] = [];
  const ledsA: Vec3[] = [];
  const ledsB: Vec3[] = [];
  portXs.forEach((x, i) => {
    frames.push([x, -0.06, front + 0.022]);
    holes.push([x, -0.06, front + 0.03]);
    (i % 2 === 0 ? ledsA : ledsB).push([x, 0.065, front + 0.012]);
  });
  inner.add(instanced(new THREE.BoxGeometry(0.105, 0.098, 0.044), m.steel, frames));
  inner.add(instanced(new THREE.BoxGeometry(0.07, 0.062, 0.05), m.dark, holes));
  inner.add(instanced(new THREE.BoxGeometry(0.05, 0.02, 0.02), m.ledA, ledsA));
  inner.add(instanced(new THREE.BoxGeometry(0.05, 0.02, 0.02), m.ledB, ledsB));

  return outer;
}

function createDevice(kind: BuildDeviceKind, m: Mats): THREE.Group {
  if (kind === "fortigate") return createFortigate(m);
  if (kind === "ap") return createAccessPoint(m);
  if (kind === "router") return createRouter(m);
  return createSwitch(m);
}

function createMats(): Mats {
  return {
    body: new THREE.MeshStandardMaterial({ color: 0x2c2c2c, metalness: 0.58, roughness: 0.34 }),
    plastic: new THREE.MeshStandardMaterial({ color: 0x1e1e1e, metalness: 0.3, roughness: 0.55 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xc4c4c0, metalness: 0.92, roughness: 0.28 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.2, roughness: 0.75 }),
    ledA: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.4,
      roughness: 0.4,
    }),
    ledB: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.2,
      roughness: 0.4,
    }),
    ledC: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1,
      roughness: 0.4,
    }),
    ledRed: new THREE.MeshStandardMaterial({
      color: 0xff6a5f,
      emissive: 0xff4a3d,
      emissiveIntensity: 1.2,
      roughness: 0.4,
    }),
  };
}

export function BuildDeviceScene({ control, kinds, onReady, onFail }: BuildDeviceSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const cbRef = useRef({ onReady, onFail });
  cbRef.current = { onReady, onFail };

  useEffect(() => {
    const host = hostRef.current;
    if (!host || kinds.length === 0) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      cbRef.current.onFail?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    const halfFov = THREE.MathUtils.degToRad(16);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.95;

    const hemi = new THREE.HemisphereLight(0xffffff, 0x1a1a1a, 0.5);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 3.1);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd4d8e0, 2.1);
    rim.position.set(-5, 2.5, -4);
    scene.add(rim);
    const fill = new THREE.PointLight(0xffffff, 26, 14, 2);
    fill.position.set(0, 2.4, 2.6);
    scene.add(fill);

    const mats = createMats();
    const uniqueKinds = Array.from(new Set(kinds));
    const groups = new Map<BuildDeviceKind, THREE.Group>();
    const presence = new Map<BuildDeviceKind, number>();
    uniqueKinds.forEach((kind) => {
      const group = createDevice(kind, mats);
      group.visible = false;
      scene.add(group);
      groups.set(kind, group);
      presence.set(kind, 0);
    });

    const floorMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, metalness: 0.2, roughness: 0.9 });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(3.1, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.2;
    scene.add(floor);

    const grid = new THREE.PolarGridHelper(2.75, 8, 3, 72, 0x4a4a4a, 0x262626);
    grid.position.y = -1.198;
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((mat) => {
      mat.transparent = true;
      mat.opacity = 0.5;
      mat.depthWrite = false;
    });
    scene.add(grid);

    const orbitRingMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 });
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.006, 6, 128), orbitRingMat);
    orbitRing.rotation.x = Math.PI / 2;
    orbitRing.position.y = -0.66;
    scene.add(orbitRing);

    const packetCount = 42;
    const packetPositions = new Float32Array(packetCount * 3);
    const packetGeo = new THREE.BufferGeometry();
    packetGeo.setAttribute("position", new THREE.BufferAttribute(packetPositions, 3));
    const packetMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.075,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const packets = new THREE.Points(packetGeo, packetMat);
    scene.add(packets);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let raf = 0;
    let running = false;
    let visible = false;
    let elapsed = 0;
    let lastDevice = -1;
    const clock = new THREE.Clock();

    const fitCamera = () => {
      const aspect = Math.max(0.5, camera.aspect);
      const dist = Math.max(7.8, 2.05 / (Math.tan(halfFov) * aspect));
      camera.position.set(0, 1.45, dist);
      camera.lookAt(0, -0.38, 0);
    };

    const activeIndex = () =>
      Math.max(0, Math.min(kinds.length - 1, Math.round(control.current.device)));

    const update = (dt: number, t: number) => {
      const ctrl = control.current;
      const activeKind = kinds[activeIndex()];
      const blend = reduceMotion ? 1 : 1 - Math.exp(-dt * 8);
      const scrollRot = reduceMotion ? 0 : ctrl.progress * 2.4;

      uniqueKinds.forEach((kind) => {
        const group = groups.get(kind);
        if (!group) return;
        const isActive = kind === activeKind;
        const target = isActive ? 1 : 0;
        const prev = presence.get(kind) ?? 0;
        const p = prev + (target - prev) * blend;
        presence.set(kind, p);
        group.visible = p > 0.012;
        if (!group.visible) return;
        const eased = 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 3);
        group.scale.setScalar(0.7 + 0.3 * eased);
        group.position.y = (1 - eased) * -0.6;
        group.rotation.y = t * 0.32 + (1 - eased) * (isActive ? -1.4 : 1.4) + scrollRot;
      });

      const apGroup = groups.get("ap");
      if (apGroup) {
        const rings = apGroup.userData.signalRings as THREE.Mesh[] | undefined;
        const apPresence = presence.get("ap") ?? 0;
        if (rings) {
          rings.forEach((ring, i) => {
            const phase = (t * 0.3 + i / rings.length) % 1;
            ring.visible = apPresence > 0.05;
            ring.position.y = 0.16 - phase * 1.3;
            ring.scale.setScalar(0.55 + phase * 1.12);
            (ring.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.5 * apPresence;
          });
        }
      }

      const pulse = (speed: number, phase: number, base: number) =>
        reduceMotion ? base + 1 : base + Math.pow(0.5 + 0.5 * Math.sin(t * speed + phase), 3) * 1.8;
      mats.ledA.emissiveIntensity = pulse(5.2, 0, 0.5);
      mats.ledB.emissiveIntensity = pulse(3.7, 1.6, 0.5);
      mats.ledC.emissiveIntensity = pulse(2.1, 0.8, 0.9);
      mats.ledRed.emissiveIntensity = pulse(1.6, 2.2, 0.8);

      if (!reduceMotion) grid.rotation.y = t * 0.06;

      const posAttr = packetGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < packetCount; i += 1) {
        const lane = i % 3;
        const radius = 2.55 + lane * 0.16;
        const speed = 0.22 + (i % 5) * 0.035;
        const angle = (i / packetCount) * Math.PI * 2 + t * speed * (lane === 1 ? -1 : 1);
        const y = -0.66 + Math.sin(t * 1.3 + i * 0.7) * 0.05 * (lane === 0 ? 1 : 0.2);
        posAttr.setXYZ(i, Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      }
      posAttr.needsUpdate = true;
    };

    const renderNow = (dt: number, t: number) => {
      update(dt, t);
      renderer.render(scene, camera);
    };

    const frame = () => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += reduceMotion ? 0 : dt;
      renderNow(dt, elapsed);
    };

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w === 0 || h === 0) return false;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 640 ? 1.5 : 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      fitCamera();
      camera.updateProjectionMatrix();
      return true;
    };

    const syncLoop = () => {
      const shouldRun = visible && !document.hidden && !reduceMotion;
      if (shouldRun && !running) {
        running = true;
        clock.getDelta();
        raf = requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const renderStatic = () => {
      if (!resize()) return;
      const device = activeIndex();
      if (device === lastDevice) return;
      lastDevice = device;
      presence.forEach((_, kind) => presence.set(kind, kind === kinds[device] ? 1 : 0));
      renderNow(1, 0);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { threshold: 0.04 },
    );
    io.observe(host);

    const ro = new ResizeObserver(() => {
      if (!resize()) return;
      if (reduceMotion) renderNow(1, 0);
      else if (!running) renderNow(1, elapsed);
    });
    ro.observe(host);

    const onVisibility = () => syncLoop();
    document.addEventListener("visibilitychange", onVisibility);

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      if (reduceMotion) {
        running = false;
        cancelAnimationFrame(raf);
        renderStatic();
      } else {
        lastDevice = -1;
        syncLoop();
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      running = false;
      cancelAnimationFrame(raf);
      cbRef.current.onFail?.();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    const staticTimer = window.setInterval(() => {
      if (!reduceMotion || document.hidden) return;
      const device = activeIndex();
      if (device !== lastDevice) renderStatic();
    }, 180);

    if (resize()) {
      if (reduceMotion) {
        renderStatic();
      } else {
        renderNow(1 / 60, 0);
      }
      cbRef.current.onReady?.();
    } else {
      requestAnimationFrame(() => {
        if (resize()) {
          renderNow(1 / 60, 0);
          cbRef.current.onReady?.();
        }
      });
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.clearInterval(staticTimer);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);

      const seenMats = new Set<THREE.Material>();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material;
        if (Array.isArray(mat)) mat.forEach((item) => seenMats.add(item));
        else if (mat) seenMats.add(mat);
      });
      seenMats.forEach((mat) => {
        const mapped = mat as THREE.MeshStandardMaterial;
        if (mapped.map) mapped.map.dispose();
        if (mapped.emissiveMap) mapped.emissiveMap.dispose();
        mat.dispose();
      });
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={hostRef} className="build__canvas-host" />;
}
