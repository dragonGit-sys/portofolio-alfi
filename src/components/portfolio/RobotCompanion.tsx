"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { CornerDownRight, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/scroll";
import { matchRobotSection, robotCopy, type RobotSectionId } from "@/lib/robot";
import { RobotSprite } from "./RobotSprite";

type RailSystem = {
  width: number;
  docHeight: number;
  rails: number[];
  ladderX: number[];
  gaps: Array<{ x: number; half: number }>;
  minX: number;
  maxX: number;
};

type RobotPoint = { x: number; y: number; kind: "rail" | "ladder" };

type JumpState = { from: number; to: number; start: number; duration: number };

type JetState = { until: number; mode: "follow" | "settle"; screenY: number };

type Mode = "idle" | "walk" | "climb" | "jump" | "jet" | "guide";

type RobotState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  onLadder: boolean;
  ladderX: number | null;
  ladderSegment: [number, number];
  mode: Mode;
  jump: JumpState | null;
  prevY: number;
};

const SECTION_IDS: RobotSectionId[] = ["home", "build", "work", "profile", "skills", "about", "record", "contact"];

const WALK_SPEED = 380;
const CLIMB_SPEED = 260;
const JET_SPEED_Y = 2900;
const JET_SPEED_X = 1300;
const JET_DURATION = 950;
const GUIDE_DURATION = 1550;
const SCROLL_JET_SPEED = 1500;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function buildRails(width: number, viewportHeight: number, docHeight: number): RailSystem {
  const edge = clamp(Math.round(width * 0.035), 18, 46);
  const railGap = clamp(viewportHeight * 0.62, 380, 620);
  const first = Math.round(viewportHeight * 0.78);
  const rails: number[] = [];
  for (let y = first; y < docHeight + viewportHeight; y += railGap) rails.push(Math.round(y));
  if (rails.length < 2) rails.push(Math.round(first + railGap));

  const fractions = width < 760 ? [0.1, 0.5, 0.9] : [0.16, 0.5, 0.84];
  const ladderX = fractions.map((fraction) => Math.round(width * fraction));
  const gapHalf = width < 760 ? 13 : 20;
  const gaps = [0.34, 0.66].map((fraction) => ({ x: Math.round(width * fraction), half: gapHalf }));

  return { width, docHeight: Math.max(docHeight, viewportHeight * 2), rails, ladderX, gaps, minX: edge, maxX: width - edge };
}

function nearestRailY(rails: RailSystem, y: number) {
  let best = rails.rails[0];
  for (const railY of rails.rails) {
    if (Math.abs(railY - y) < Math.abs(best - y)) best = railY;
  }
  return best;
}

function nearestLadderX(rails: RailSystem, x: number, towardsX?: number) {
  let best = rails.ladderX[0];
  let bestScore = Number.POSITIVE_INFINITY;
  for (const candidate of rails.ladderX) {
    const score = Math.abs(candidate - x) + (towardsX === undefined ? 0 : Math.abs(candidate - towardsX) * 0.45);
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return best;
}

function nearestPointOnRails(rails: RailSystem, px: number, py: number, previousKind?: "rail" | "ladder"): RobotPoint {
  const railX = clamp(px, rails.minX, rails.maxX);
  let bestRailY = rails.rails[0];
  for (const railY of rails.rails) {
    if (Math.abs(railY - py) < Math.abs(bestRailY - py)) bestRailY = railY;
  }
  const railCandidate: RobotPoint = { x: railX, y: bestRailY, kind: "rail" };
  const railDistance = Math.abs(py - bestRailY);

  let ladderCandidate: RobotPoint | null = null;
  let ladderDistance = Number.POSITIVE_INFINITY;
  for (const ladderX of rails.ladderX) {
    const distance = Math.abs(px - ladderX);
    if (distance < ladderDistance) {
      ladderDistance = distance;
      ladderCandidate = { x: ladderX, y: clamp(py, rails.rails[0], rails.rails[rails.rails.length - 1]), kind: "ladder" };
    }
  }

  if (!ladderCandidate) return railCandidate;
  // Hysteresis: stay on the current surface unless the other one is clearly closer.
  const ladderBonus = previousKind === "ladder" ? 44 : 0;
  const railBonus = previousKind === "rail" ? 26 : 0;
  return ladderDistance + ladderBonus < railDistance + railBonus ? ladderCandidate : railCandidate;
}

function findGapBetween(rails: RailSystem, fromX: number, toX: number, direction: 1 | -1) {
  for (const gap of rails.gaps) {
    const start = gap.x - gap.half;
    const end = gap.x + gap.half;
    if (direction > 0 && fromX < start && toX > end) return gap;
    if (direction < 0 && fromX > end && toX < start) return gap;
  }
  return null;
}

export function RobotCompanion({ activeSection, onNavigate }: { activeSection: string; onNavigate: (id: string) => void }) {
  const { c, locale } = useI18n();
  const copy = robotCopy[locale];

  const [rails, setRails] = useState<RailSystem | null>(null);
  const [reduced, setReduced] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [labYield, setLabYield] = useState(false);
  const [bubble, setBubble] = useState<{ section: RobotSectionId; text?: string } | null>(null);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState<string | null>(null);

  const railsRef = useRef<RailSystem | null>(null);
  const sizeRef = useRef({ width: 0, height: 0 });
  const readyRef = useRef(false);
  const reducedRef = useRef(false);
  const panelOpenRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const speedSamplesRef = useRef<Array<{ t: number; y: number }>>([]);
  const lastScrollRef = useRef(0);
  const lastFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const jetRef = useRef<JetState | null>(null);
  const guideRef = useRef<{ until: number } | null>(null);
  const smokeAtRef = useRef(0);
  const bubbleTimerRef = useRef<number | null>(null);
  const previousKindRef = useRef<"rail" | "ladder">("rail");
  const activeRailElRef = useRef<Element | null>(null);
  const activeLadderElRef = useRef<Element | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<SVGGElement>(null);
  const robotRef = useRef<HTMLButtonElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const robotButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const robotStateRef = useRef<RobotState>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    facing: 1,
    onLadder: false,
    ladderX: null,
    ladderSegment: [0, 0],
    mode: "idle",
    jump: null,
    prevY: 0,
  });

  useEffect(() => {
    panelOpenRef.current = panelOpen;
  }, [panelOpen]);

  useEffect(() => {
    if (labYield && panelOpen) setPanelOpen(false);
  }, [labYield, panelOpen]);

  useEffect(() => {
    const sync = () => {
      if (document.querySelector("dialog[open]")) {
        setLabYield(true);
        return;
      }
      const lab = document.querySelector(".work__lab");
      if (!lab) {
        setLabYield(false);
        return;
      }
      const rect = lab.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const visible = Math.max(0, Math.min(rect.bottom, viewport) - Math.max(rect.top, 0));
      setLabYield(visible > viewport * 0.2);
    };
    sync();
    let raf = 0;
    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        sync();
      });
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { attributes: true, attributeFilter: ["open"], subtree: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const showBubble = useCallback(
    (section: RobotSectionId, text?: string, duration = 7600) => {
      setBubble({ section, text });
      setBubbleVisible(true);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = window.setTimeout(() => setBubbleVisible(false), duration);
    },
    [],
  );

  useEffect(() => {
    if (!SECTION_IDS.includes(activeSection as RobotSectionId)) return;
    showBubble(activeSection as RobotSectionId);
  }, [activeSection, locale, showBubble]);

  useEffect(() => {
    reducedRef.current = prefersReducedMotion();
    setReduced(reducedRef.current);

    const build = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (width < 320 || height < 420) return;

      const system = buildRails(width, height, docHeight);
      railsRef.current = system;
      sizeRef.current = { width, height };
      setRails(system);

      const robot = robotStateRef.current;
      if (!readyRef.current) {
        readyRef.current = true;
        robot.x = clamp(width * 0.72, system.minX + 70, system.maxX - 70);
        robot.y = system.rails[0];
        robot.prevY = robot.y;
        lastScrollRef.current = window.scrollY;
        lastFrameRef.current = performance.now();
      } else {
        robot.x = clamp(robot.x, system.minX + 40, system.maxX - 40);
      }
    };

    build();
    const frameTwo = window.requestAnimationFrame(build);
    const settle = window.setTimeout(build, 620);
    const observer = new ResizeObserver(build);
    observer.observe(document.body);
    window.addEventListener("resize", build);

    return () => {
      window.cancelAnimationFrame(frameTwo);
      window.clearTimeout(settle);
      observer.disconnect();
      window.removeEventListener("resize", build);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;

    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced]);

  const emitSmoke = useCallback((screenX: number, screenY: number, direction: "up" | "down", small = false) => {
    const layer = particlesRef.current;
    if (!layer) return;
    const count = small ? 1 : 2;
    for (let index = 0; index < count; index += 1) {
      const puff = document.createElement("span");
      puff.className = `robot-smoke robot-smoke--${direction}${small ? " robot-smoke--dust" : ""}`;
      const spread = small ? 10 : 16;
      puff.style.left = `${Math.round(screenX + (Math.random() - 0.5) * spread)}px`;
      puff.style.top = `${Math.round(screenY + (Math.random() - 0.5) * 8)}px`;
      puff.style.setProperty("--dx", String(Math.round((Math.random() - 0.5) * (small ? 30 : 54))));
      puff.style.setProperty("--dur", `${(small ? 0.5 : 0.72) + Math.random() * 0.35}s`);
      puff.addEventListener("animationend", () => puff.remove(), { once: true });
      layer.appendChild(puff);
      window.setTimeout(() => puff.remove(), 1600);
    }
  }, []);

  const setActiveLadder = useCallback((x: number | null) => {
    if (activeLadderElRef.current) {
      activeLadderElRef.current.classList.remove("is-active");
      activeLadderElRef.current = null;
    }
    if (x === null) return;
    const element = worldRef.current?.querySelector(`.robot-ladder[data-x="${x}"]`);
    if (element) {
      element.classList.add("is-active");
      activeLadderElRef.current = element;
    }
  }, []);

  const setActiveRail = useCallback((y: number | null) => {
    if (activeRailElRef.current) {
      activeRailElRef.current.classList.remove("is-active");
      activeRailElRef.current = null;
    }
    if (y === null) return;
    const element = worldRef.current?.querySelector(`.robot-rail[data-rail="${y}"]`);
    if (element) {
      element.classList.add("is-active");
      activeRailElRef.current = element;
    }
  }, []);

  // Main simulation loop.
  useEffect(() => {
    if (reduced) return;

    const step = (now: number) => {
      rafRef.current = window.requestAnimationFrame(step);
      const system = railsRef.current;
      const robot = robotStateRef.current;
      if (!system || !readyRef.current) return;

      const { width, height } = sizeRef.current;
      const scrollY = window.scrollY;
      const dt = clamp((now - lastFrameRef.current) / 1000, 0.001, 0.05);
      lastFrameRef.current = now;

      // Scroll speed sampling (for the jetpack trigger).
      const samples = speedSamplesRef.current;
      samples.push({ t: now, y: scrollY });
      while (samples.length > 2 && now - samples[0].t > 150) samples.shift();
      const span = Math.max(1, now - samples[0].t);
      const scrollSpeed = Math.abs(scrollY - samples[0].y) / (span / 1000);

      if (!guideRef.current && !jetRef.current && scrollSpeed > SCROLL_JET_SPEED) {
        jetRef.current = {
          until: now + JET_DURATION,
          mode: "follow",
          screenY: robot.y - lastScrollRef.current,
        };
        robot.onLadder = false;
        robot.jump = null;
      }

      const dockX = width < 760 ? width * 0.5 : Math.max(240, width - 470);
      const pointerActive = pointerRef.current.active;

      const pickTarget = (): RobotPoint => {
        if (panelOpenRef.current) {
          return nearestPointOnRails(system, dockX, scrollY + height * 0.8, previousKindRef.current);
        }
        if (pointerActive) {
          return nearestPointOnRails(system, pointerRef.current.x, pointerRef.current.y + scrollY, previousKindRef.current);
        }
        return nearestPointOnRails(system, robot.x, scrollY + height * 0.78, previousKindRef.current);
      };

      let jumpArc = 0;

      if (guideRef.current) {
        // Autopilot: keep the same position on screen while Lenis scrolls.
        const dScroll = scrollY - lastScrollRef.current;
        if (Math.abs(dScroll) > 0.1) {
          robot.y += dScroll;
          robot.onLadder = false;
          robot.mode = "guide";
        }
        if (now > guideRef.current.until) {
          guideRef.current = null;
          jetRef.current = { until: now + 520, mode: "settle", screenY: 0 };
        }
      } else if (jetRef.current) {
        const jet = jetRef.current;
        robot.onLadder = false;
        robot.jump = null;
        robot.mode = "jet";

        if (jet.mode === "follow") {
          // Ride the fast scroll: keep the same spot on screen and burn against the motion.
          robot.y = scrollY + jet.screenY;
          if (now > jet.until) {
            jet.mode = "settle";
            jet.until = now + 480;
          }
        } else {
          const target = pickTarget();
          const dx = target.x - robot.x;
          const dy = target.y - robot.y;
          const stepX = clamp(dx * 7, -JET_SPEED_X * dt, JET_SPEED_X * dt);
          const stepY = clamp(dy * 7, -JET_SPEED_Y * dt, JET_SPEED_Y * dt);
          robot.x += stepX;
          robot.y += stepY;
          if (Math.abs(stepX) > 12) robot.facing = stepX > 0 ? 1 : -1;

          if ((Math.abs(dx) < 3 && Math.abs(dy) < 3) || now > jet.until) {
            robot.x = target.x;
            robot.y = target.y;
            jetRef.current = null;
            robot.mode = "idle";
            previousKindRef.current = target.kind;
          }
        }
      } else {
        const target = pickTarget();
        previousKindRef.current = target.kind;

        if (robot.jump) {
          const jump = robot.jump;
          const progress = clamp((now - jump.start) / jump.duration, 0, 1);
          const eased = progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2;
          robot.x = jump.from + (jump.to - jump.from) * eased;
          jumpArc = -Math.sin(Math.PI * progress) * 46;
          robot.mode = "jump";
          if (progress >= 1) {
            robot.x = jump.to;
            robot.jump = null;
            emitSmoke(robot.x, robot.y - scrollY, "down", true);
          }
        } else if (robot.onLadder) {
          robot.mode = "climb";
          const [segmentTop, segmentBottom] = [
            Math.min(robot.ladderSegment[0], robot.ladderSegment[1]),
            Math.max(robot.ladderSegment[0], robot.ladderSegment[1]),
          ];
          const direct = target.y >= segmentTop - 1 && target.y <= segmentBottom + 1;
          const destinationY = direct ? target.y : target.y > robot.y ? segmentBottom : segmentTop;
          const diff = destinationY - robot.y;
          const desired = Math.sign(diff) * CLIMB_SPEED * clamp(Math.abs(diff) / 90 + 0.2, 0.2, 1);
          robot.vy += (desired - robot.vy) * Math.min(1, dt * 11);
          const stepY = Math.sign(diff) * Math.min(Math.abs(diff), Math.abs(robot.vy) * dt);
          robot.y += stepY;
          if (Math.abs(diff) < 1.5) {
            robot.y = destinationY;
            robot.vy = 0;
            robot.onLadder = false;
            robot.ladderX = null;
          }
        } else if (Math.abs(target.y - robot.y) > 2) {
          const ladderX = target.kind === "ladder" ? target.x : nearestLadderX(system, robot.x, target.x);
          const diffX = ladderX - robot.x;
          if (Math.abs(diffX) > 2) {
            const direction: 1 | -1 = diffX > 0 ? 1 : -1;
            const gap = findGapBetween(system, robot.x, ladderX, direction);
            if (gap) {
              const from = direction > 0 ? gap.x - gap.half - 2 : gap.x + gap.half + 2;
              const to = direction > 0 ? gap.x + gap.half + 2 : gap.x - gap.half - 2;
              robot.x = from;
              robot.jump = { from, to, start: now, duration: 460 };
              robot.facing = direction;
            } else {
              const desired = direction * WALK_SPEED * clamp(Math.abs(diffX) / 90 + 0.2, 0.2, 1);
              robot.vx += (desired - robot.vx) * Math.min(1, dt * 10);
              const stepX = Math.sign(diffX) * Math.min(Math.abs(diffX), Math.abs(robot.vx) * dt);
              robot.x += stepX;
              robot.facing = direction;
              robot.mode = "walk";
            }
          } else {
            robot.x = ladderX;
            robot.vx = 0;
            robot.onLadder = true;
            robot.ladderX = ladderX;
            robot.ladderSegment = [robot.y, target.y];
            robot.vy = 0;
          }
        } else {
          const diffX = target.x - robot.x;
          if (Math.abs(diffX) > 2) {
            const direction: 1 | -1 = diffX > 0 ? 1 : -1;
            const gap = findGapBetween(system, robot.x, target.x, direction);
            if (gap) {
              const from = direction > 0 ? gap.x - gap.half - 2 : gap.x + gap.half + 2;
              const to = direction > 0 ? gap.x + gap.half + 2 : gap.x - gap.half - 2;
              robot.x = from;
              robot.jump = { from, to, start: now, duration: 460 };
              robot.facing = direction;
            } else {
              const desired = direction * WALK_SPEED * clamp(Math.abs(diffX) / 90 + 0.2, 0.2, 1);
              robot.vx += (desired - robot.vx) * Math.min(1, dt * 10);
              const stepX = Math.sign(diffX) * Math.min(Math.abs(diffX), Math.abs(robot.vx) * dt);
              robot.x += stepX;
              robot.facing = direction;
              robot.mode = "walk";
            }
          } else {
            robot.x = target.x;
            robot.vx = 0;
            robot.mode = "idle";
          }
          robot.y = target.y;
        }
      }

      // Smoke from the jetpack (up-thrust pushes smoke the other way).
      const movedY = robot.y - robot.prevY;
      robot.prevY = robot.y;
      if ((robot.mode === "jet" || robot.mode === "guide") && Math.abs(movedY) > 0.4 && now - smokeAtRef.current > 46) {
        smokeAtRef.current = now;
        emitSmoke(robot.x, robot.y - scrollY - 10, movedY < 0 ? "down" : "up");
      }

      // Paint.
      if (worldRef.current) {
        worldRef.current.setAttribute("transform", `translate(0 ${-scrollY})`);
      }

      const robotEl = robotRef.current;
      if (robotEl) {
        const screenY = robot.y - scrollY + jumpArc;
        robotEl.style.transform = `translate3d(${Math.round(robot.x)}px, ${Math.round(screenY)}px, 0) translate(-50%, -100%)`;
        robotEl.style.setProperty("--facing", String(robot.facing));
        robotEl.dataset.mode = robot.mode;

        const bubbleEl = bubbleRef.current;
        if (bubbleEl) {
          const robotHeight = robotEl.offsetHeight || 160;
          const bubbleWidth = bubbleEl.offsetWidth || 260;
          const bubbleHeight = bubbleEl.offsetHeight || 90;
          const left = clamp(robot.x - bubbleWidth / 2, 12, width - bubbleWidth - 12);
          let top = screenY - robotHeight - 18 - bubbleHeight;
          if (top < 84) top = screenY + 26;
          bubbleEl.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
          bubbleEl.style.setProperty("--bubble-tail", `${Math.round(clamp(robot.x - left, 18, bubbleWidth - 18))}px`);
        }

        if (robot.onLadder) {
          setActiveLadder(robot.ladderX);
          setActiveRail(null);
        } else {
          setActiveLadder(null);
          const railY = nearestRailY(system, robot.y);
          setActiveRail(Math.abs(robot.y - railY) < 2 ? railY : null);
        }
      }

      lastScrollRef.current = scrollY;
    };

    rafRef.current = window.requestAnimationFrame(step);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [emitSmoke, reduced, setActiveLadder, setActiveRail]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const openPanel = useCallback(() => {
    setPanelOpen(true);
    setBubbleVisible(false);
    setReply(null);
    window.setTimeout(() => inputRef.current?.focus(), 90);
  }, []);

  const closePanel = useCallback((refocus = false) => {
    setPanelOpen(false);
    if (refocus) robotButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!panelOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target) || robotButtonRef.current?.contains(target)) return;
      setPanelOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanelOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [panelOpen]);

  const guideTo = useCallback(
    (id: RobotSectionId) => {
      const navItem = c.nav.find((item) => item.id === id);
      if (!navItem) return;
      setPanelOpen(false);
      panelOpenRef.current = false;
      showBubble(id, copy.travel(navItem.label), 6000);

      if (!reducedRef.current) {
        const now = performance.now();
        guideRef.current = { until: now + GUIDE_DURATION };
        const robot = robotStateRef.current;
        robot.onLadder = false;
        robot.jump = null;
        robot.mode = "guide";
      }
      onNavigate(id);
    },
    [c.nav, copy, onNavigate, showBubble],
  );

  const handleAsk = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const section = matchRobotSection(query);
    setQuery("");
    if (!section) {
      setReply(copy.noMatch);
      return;
    }
    if (section === activeSection) {
      setReply(copy.already);
      return;
    }
    setReply(null);
    guideTo(section);
  };

  const bubbleSection = bubble?.section ?? (activeSection as RobotSectionId);
  const bubbleNavItem = c.nav.find((item) => item.id === bubbleSection);
  const activeNavItem = c.nav.find((item) => item.id === activeSection);
  const bubbleText = bubble?.text ?? (SECTION_IDS.includes(bubbleSection) ? copy.notes[bubbleSection] : "");

  return (
    <div
      ref={rootRef}
      className={`robot-companion${reduced ? " is-reduced" : ""}${labYield ? " is-yielded" : ""}`}
      data-panel-open={panelOpen ? "true" : undefined}
      aria-hidden={labYield || undefined}
    >
      {rails && !reduced && (
        <svg
          className="robot-rails"
          aria-hidden="true"
          width={rails.width}
          height={rails.docHeight}
          viewBox={`0 0 ${rails.width} ${rails.docHeight}`}
          preserveAspectRatio="none"
          style={{ width: "100%", height: rails.docHeight }}
        >
          <g ref={worldRef} transform="translate(0 0)">
            {rails.rails.map((railY) => {
              const breaks = rails.gaps
                .filter((gap) => gap.x - gap.half > rails.minX && gap.x + gap.half < rails.maxX)
                .sort((a, b) => a.x - b.x);
              let cursorX = rails.minX;
              const segments: string[] = [];
              for (const gap of breaks) {
                const start = gap.x - gap.half;
                const end = gap.x + gap.half;
                if (start > cursorX) segments.push(`M${cursorX} ${railY} H${start}`);
                cursorX = end;
              }
              if (cursorX < rails.maxX) segments.push(`M${cursorX} ${railY} H${rails.maxX}`);
              return (
                <g key={`rail-${railY}`}>
                  {segments.map((segment, index) => (
                    <path
                      key={`${railY}-${index}`}
                      className="robot-rail"
                      data-rail={railY}
                      d={segment}
                      fill="none"
                    />
                  ))}
                  {rails.ladderX.map((ladderX) => (
                    <rect
                      key={`${railY}-${ladderX}`}
                      className="robot-junction"
                      data-junction={`${railY}-${ladderX}`}
                      x={ladderX - 3.5}
                      y={railY - 3.5}
                      width={7}
                      height={7}
                      transform={`rotate(45 ${ladderX} ${railY})`}
                    />
                  ))}
                </g>
              );
            })}

            {rails.ladderX.map((ladderX) =>
              rails.rails.slice(0, -1).map((railY, index) => {
                const nextY = rails.rails[index + 1];
                const rungCount = 3;
                const rungs = Array.from({ length: rungCount }, (_, rungIndex) => {
                  const t = (rungIndex + 1) / (rungCount + 1);
                  return railY + (nextY - railY) * t;
                });
                return (
                  <g key={`${ladderX}-${railY}`} className="robot-ladder" data-x={ladderX}>
                    <line className="robot-ladder__rail" x1={ladderX} y1={railY} x2={ladderX} y2={nextY} />
                    {rungs.map((rungY) => (
                      <line key={rungY} className="robot-ladder__rung" x1={ladderX - 7} y1={rungY} x2={ladderX + 7} y2={rungY} />
                    ))}
                  </g>
                );
              }),
            )}
          </g>
        </svg>
      )}

      <div ref={particlesRef} className="robot-particles" aria-hidden="true" />

      <div ref={bubbleRef} className={`robot-bubble${bubbleVisible && !panelOpen ? " is-visible" : ""}`} role="status" aria-live="polite">
        <span className="robot-bubble__kicker">
          {copy.bubbleKicker(bubbleNavItem?.index ?? "00", bubbleNavItem?.label ?? "HOME")}
        </span>
        <p>{bubbleText}</p>
      </div>

      <button
        ref={(node) => {
          robotButtonRef.current = node;
          robotRef.current = node;
        }}
        type="button"
        className="robot"
        data-mode="idle"
        aria-haspopup="dialog"
        aria-expanded={panelOpen}
        aria-label={copy.openAria(activeNavItem?.label ?? "")}
        onClick={() => (panelOpen ? closePanel(true) : openPanel())}
      >
        <RobotSprite />
      </button>

      <div
        ref={panelRef}
        className="robot-panel"
        role="dialog"
        aria-modal="false"
        aria-label={copy.name}
        data-open={panelOpen ? "true" : undefined}
        data-arrow-ignore="true"
      >
        <header className="robot-panel__head">
          <div>
            <span className="robot-panel__name">{copy.name}</span>
            <span className="robot-panel__status">{copy.status}</span>
          </div>
          <button type="button" className="robot-panel__close" onClick={() => closePanel(true)} aria-label={copy.panel.closeAria}>
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </header>

        <p className="robot-panel__ask">{copy.panel.ask}</p>
        <p className="robot-panel__intro">{copy.panel.intro}</p>

        <div className="robot-panel__options" role="group" aria-label={copy.panel.optionsLabel}>
          {c.nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className="robot-panel__option"
              onClick={() => guideTo(item.id as RobotSectionId)}
            >
              <span className="robot-panel__index">{item.index}</span>
              <span className="robot-panel__option-text">
                <strong>{item.label}</strong>
                <small>{copy.panel.hints[item.id as RobotSectionId]}</small>
              </span>
              <CornerDownRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          ))}
        </div>

        <form className="robot-panel__form" onSubmit={handleAsk}>
          <label className="sr-only" htmlFor="robot-ask-input">
            {copy.panel.inputLabel}
          </label>
          <input
            id="robot-ask-input"
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.panel.placeholder}
            autoComplete="off"
            suppressHydrationWarning
          />
          <button type="submit" className="robot-panel__send">
            {copy.panel.send}
          </button>
        </form>

        {reply && <p className="robot-panel__reply">{reply}</p>}
      </div>
    </div>
  );
}
