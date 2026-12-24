"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { useI18n } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/scroll";

type LoaderScreenProps = {
  onDone?: () => void;
};

type NodeKind = "wan" | "core" | "dist" | "access";

type TopologyNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  z: number;
  kind: NodeKind;
};

const NODES: TopologyNode[] = [
  { id: "wan", label: "WAN", x: 0, y: -240, z: 0, kind: "wan" },
  { id: "core", label: "CORE", x: 0, y: -40, z: 0, kind: "core" },
  { id: "fw", label: "FW", x: 175, y: -130, z: 0, kind: "dist" },
  { id: "dist-a", label: "DIST-A", x: -200, y: 85, z: 0, kind: "dist" },
  { id: "dist-b", label: "DIST-B", x: 200, y: 85, z: 0, kind: "dist" },
  { id: "acc-1", label: "ACC-01", x: -335, y: 215, z: 0, kind: "access" },
  { id: "acc-2", label: "ACC-02", x: -115, y: 240, z: 0, kind: "access" },
  { id: "acc-3", label: "ACC-03", x: 115, y: 240, z: 0, kind: "access" },
  { id: "acc-4", label: "ACC-04", x: 335, y: 215, z: 0, kind: "access" },
];

const LINKS: Array<[string, string]> = [
  ["wan", "core"],
  ["core", "fw"],
  ["core", "dist-a"],
  ["core", "dist-b"],
  ["fw", "dist-b"],
  ["dist-a", "acc-1"],
  ["dist-a", "acc-2"],
  ["dist-b", "acc-3"],
  ["dist-b", "acc-4"],
];

const nodeById = new Map(NODES.map((node) => [node.id, node]));

const round = (value: number) => Math.round(value * 100) / 100;

const EDGES = LINKS.map(([fromId, toId], index) => {
  const from = nodeById.get(fromId)!;
  const to = nodeById.get(toId)!;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = round(Math.hypot(dx, dy));
  const angle = round((Math.atan2(dy, dx) * 180) / Math.PI);
  return {
    key: `${fromId}-${toId}`,
    x: round(from.x + dx / 2),
    y: round(from.y + dy / 2),
    length,
    angle,
    delay: round((index * 0.37) % 2.2),
    uplink: from.kind === "wan",
  };
});

const PERSPECTIVE_X = 58;
const PERSPECTIVE_Z = -30;
const ROT = "rotateZ(30deg) rotateX(-58deg)";

export function LoaderScreen({ onDone }: LoaderScreenProps) {
  const { c } = useI18n();
  const loader = c.loader;
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const ticksRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const exitingRef = useRef(false);
  const [done, setDone] = useState(false);

  const finish = useCallback(() => {
    document.documentElement.classList.remove("is-loading");
    document.documentElement.classList.remove("is-locked");
    setDone(true);
    onDone?.();
  }, [onDone]);

  const exit = useCallback(() => {
    if (exitingRef.current || !rootRef.current) return;
    exitingRef.current = true;
    if (tlRef.current) tlRef.current.kill();
    const root = rootRef.current;
    const stage = stageRef.current;
    gsap
      .timeline({ onComplete: finish })
      .to(stage, { scale: 1.35, autoAlpha: 0, duration: 0.3, ease: "power3.in" }, 0)
      .to(".loader__top, .loader__bottom, .loader__skip, .loader__hud", {
        y: -16,
        autoAlpha: 0,
        duration: 0.16,
        stagger: 0.015,
        ease: "power2.in",
      }, 0)
      .to(root, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.28, ease: "power4.inOut" }, 0.03)
      .to(root, { autoAlpha: 0, duration: 0.01 }, 0.32);
  }, [finish]);

  // Reduced motion: show the page immediately without the intro sequence.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      exitingRef.current = true;
      setDone(true);
      onDone?.();
    }
  }, [onDone]);

  useEffect(() => {
    if (done) return;

    const html = document.documentElement;
    html.classList.add("is-locked");
    html.classList.add("is-loading");
    const baseScale = window.innerWidth < 700 ? 0.54 : window.innerWidth < 1024 ? 0.82 : 1;

    const ctx = gsap.context(() => {
      const total = 100;
      const progress = { value: 0 };
      const phases = loader.phases;
      const phaseCount = phases.length;
      const ticks = ticksRef.current?.querySelectorAll<HTMLElement>(".loader__tick") ?? [];
      let lastPhase = -1;

      const paint = () => {
        const value = progress.value;
        if (pctRef.current) pctRef.current.textContent = String(Math.round(value)).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${value / 100})`;
        const index = Math.min(phaseCount - 1, Math.floor(value / (total / phaseCount)));
        if (index !== lastPhase) {
          lastPhase = index;
          if (phaseRef.current) phaseRef.current.textContent = phases[index];
          ticks.forEach((tick, tickIndex) => {
            tick.classList.toggle("is-done", tickIndex < index);
            tick.classList.toggle("is-active", tickIndex === index);
          });
        }
      };

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: exit });
      tlRef.current = tl;

      tl.fromTo(
        tiltRef.current,
        { rotationY: -26, rotationX: 10, scale: baseScale * 0.78, autoAlpha: 0 },
        { rotationY: 0, rotationX: 0, scale: baseScale, autoAlpha: 1, duration: 0.45, ease: "power3.out" },
        0,
      )
        .fromTo(
          ".loader__edge",
          { autoAlpha: 0, scaleX: 0 },
          { autoAlpha: 1, scaleX: 1, duration: 0.22, stagger: 0.015, ease: "power2.out" },
          0.08,
        )
        .fromTo(
          ".loader__node",
          { scale: 0, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.24, stagger: 0.02, ease: "back.out(2.2)" },
          0.12,
        )
        .fromTo(
          ".loader__plate",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.24, stagger: 0.03, ease: "power2.out" },
          0.18,
        )
        .fromTo(
          ".loader__kicker, .loader__heading",
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.03 },
          0.04,
        )
        .fromTo(
          ".loader__meter, .loader__skip",
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.28, stagger: 0.03 },
          0.08,
        )
        .to(
          worldRef.current,
          { rotationZ: PERSPECTIVE_Z + 5, rotationX: PERSPECTIVE_X - 3, duration: 0.72, ease: "sine.inOut" },
          0.15,
        )
        .to(tiltRef.current, { rotationY: 9, duration: 0.7, ease: "sine.inOut" }, 0.2)
        .to(
          progress,
          { value: total, duration: 0.62, ease: "power2.inOut", onUpdate: paint },
          0.06,
        )
        .call(() => {
          if (pctRef.current) pctRef.current.textContent = "100";
          if (phaseRef.current) phaseRef.current.textContent = loader.ready;
          if (barRef.current) barRef.current.style.transform = "scaleX(1)";
          ticks.forEach((tick) => {
            tick.classList.remove("is-active");
            tick.classList.add("is-done");
          });
        })
        .to(".loader__heading", { y: -8, autoAlpha: 0, duration: 0.12, ease: "power2.in" }, "+=0.03")
        .to(".loader__status", { letterSpacing: "0.08em", color: "var(--text)", duration: 0.12 }, "<");

      paint();

      const onKey = (event: KeyboardEvent) => {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        event.preventDefault();
        event.stopPropagation();
        exit();
      };
      window.addEventListener("keydown", onKey, true);

      return () => window.removeEventListener("keydown", onKey, true);
    }, rootRef);

    return () => {
      tlRef.current?.kill();
      ctx.revert();
      html.classList.remove("is-loading");
      html.classList.remove("is-locked");
    };
  }, [done, exit, loader.phases, loader.ready]);

  if (done) return null;

  return (
    <div
      className="loader"
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label={loader.ariaLabel}
    >
      <div className="loader__top">
        <span className="loader__brand">
          <i aria-hidden="true" />
          AN/NET
        </span>
        <span className="loader__sys">
          {loader.system} <i aria-hidden="true">·</i> 01 / 01
        </span>
      </div>

      <div className="loader__stage" ref={stageRef} aria-hidden="true">
        <span className="loader__hud loader__hud--left">{loader.hudLeft}</span>
        <span className="loader__hud loader__hud--right">{loader.hudRight}</span>
        <div className="loader__tilt" ref={tiltRef}>
          <div
            className="loader__world"
            ref={worldRef}
            style={{ transform: `rotateX(${PERSPECTIVE_X}deg) rotateZ(${PERSPECTIVE_Z}deg)` }}
          >
            <span className="loader__grid" />
            <span className="loader__sweep" />
            {EDGES.map((edge) => (
              <span
                key={edge.key}
                className={`loader__edge${edge.uplink ? " loader__edge--uplink" : ""}`}
                style={{
                  width: edge.length,
                  transform: `translate3d(${edge.x - edge.length / 2}px, ${edge.y}px, 0) rotate(${edge.angle}deg)`,
                  ["--len" as string]: `${edge.length}px`,
                }}
              >
                <i className="loader__packet" style={{ animationDelay: `${edge.delay}s` }} />
                <i
                  className="loader__packet loader__packet--back"
                  style={{ animationDelay: `${edge.delay + 1.1}s` }}
                />
              </span>
            ))}
            {NODES.map((node, index) => (
              <span
                key={node.id}
                className={`loader__node loader__node--${node.kind}`}
                style={{
                  transform: `translate3d(${node.x}px, ${node.y}px, ${node.z}px)`,
                  ["--i" as string]: index,
                }}
              >
                <i className="loader__halo" />
                <i className="loader__dot" />
                <em className="loader__label">{node.label}</em>
                {node.kind === "core" ? (
                  <>
                    <i className="loader__plate" style={{ "--pz": "34px" } as CSSProperties} />
                    <i className="loader__plate" style={{ "--pz": "62px" } as CSSProperties} />
                    <i className="loader__plate" style={{ "--pz": "90px" } as CSSProperties} />
                    <i className="loader__beam" />
                  </>
                ) : null}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="loader__bottom">
        <div className="loader__copy">
          <p className="loader__kicker">
            <i aria-hidden="true" />
            {loader.kicker}
          </p>
          <p className="loader__heading">{loader.heading}</p>
        </div>

        <div className="loader__meter" aria-hidden="true">
          <div className="loader__readout">
            <span className="loader__status" ref={phaseRef}>
              {loader.phases[0]}
            </span>
            <span className="loader__pct">
              <span ref={pctRef}>000</span>%
            </span>
          </div>
          <div className="loader__bar">
            <i ref={barRef} />
          </div>
          <div className="loader__ticks" ref={ticksRef}>
            {loader.phases.map((phase, index) => (
              <span key={phase} className="loader__tick">
                {String(index + 1).padStart(2, "0")}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button type="button" className="loader__skip" onClick={exit}>
        {loader.skip}
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
