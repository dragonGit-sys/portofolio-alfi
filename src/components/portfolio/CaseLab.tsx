"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  Check,
  ChevronDown,
  ClipboardCheck,
  Database,
  FolderOpen,
  Gauge,
  LockKeyhole,
  Maximize2,
  Monitor,
  Network,
  Pause,
  Play,
  RotateCcw,
  Route,
  Search,
  Server,
  ShieldCheck,
  TriangleAlert,
  Waypoints,
  X,
  type LucideIcon,
} from "lucide-react";
import { getCaseFolder, getCaseFolders } from "@/fixtures/caseFolders";
import { getProjectLab, type LabLocale } from "@/fixtures/projectLabs";
import type { PortfolioContent, ProjectContent, ProjectScene } from "@/fixtures/profile";
import type { CaseTheme } from "@/lib/caseTheme";
import { useI18n } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/scroll";
import { CaseLabScene } from "./CaseLabScene";

type CaseLabProps = {
  variant: "inline" | "modal";
  project: ProjectContent;
  projects: ProjectContent[];
  projectIndex: number;
  theme: CaseTheme;
  onProjectSelect: (index: number) => void;
  onOpenCase?: () => void;
  sceneEnabled?: boolean;
  idPrefix: string;
};

type SceneStatus = {
  key: string;
  state: "loading" | "ready" | "failed";
};

const AUTO_ADVANCE_MS = 5200;

const SCENE_ICONS: Record<ProjectScene, LucideIcon> = {
  network: Network,
  server: Server,
  database: Database,
  cctv: Camera,
  audit: ClipboardCheck,
  web: Monitor,
  campus: Building2,
  ospf: Waypoints,
  dualwan: Route,
  vpn: LockKeyhole,
  firewall: ShieldCheck,
  qos: Gauge,
  noc: Activity,
};

const pad = (value: number) => String(value).padStart(2, "0");

function meterTone(value: string) {
  if (value === "—") return "muted";
  if (
    [
      "UP",
      "VERIFIED",
      "PASS",
      "LIVE",
      "READY",
      "TESTED",
      "FILED",
      "DONE",
      "+16%",
      "SYNC",
      "SHARED",
      "READ",
    ].includes(value)
  ) {
    return "good";
  }
  if (["DRAFT", "OPEN", "0/2"].includes(value)) return "warn";
  return "neutral";
}

export function CaseLab({
  variant,
  project,
  projects,
  projectIndex,
  theme,
  onProjectSelect,
  onOpenCase,
  sceneEnabled = true,
  idPrefix,
}: CaseLabProps) {
  const { locale, c } = useI18n();
  const work = c.work;
  const ui: PortfolioContent["work"]["roomUi"] = work.roomUi;
  const labLocale = locale as LabLocale;
  const spec = getProjectLab(project.scene);
  const stepCount = project.flow.length;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [buildKey, setBuildKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneInView, setSceneInView] = useState(variant === "modal");
  const [query, setQuery] = useState("");
  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({});
  const searchTerm = query.trim().toLowerCase();
  const searchHits = projects
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => {
      if (!searchTerm) return true;
      const lab = getProjectLab(item.scene);
      const haystack = [
        item.index,
        item.title,
        item.discipline,
        lab.shortTitle.en,
        lab.shortTitle.id,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(searchTerm);
    });
  const caseGroups = getCaseFolders(searchHits.map(({ item }) => item.scene)).map(
    (folder) => ({
      folder,
      entries: searchHits.filter(({ item }) => getCaseFolder(item.scene).id === folder.id),
    }),
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const safeStep = Math.min(Math.max(step, 0), Math.max(stepCount - 1, 0));
  const flowStep = project.flow[safeStep] ?? project.flow[0];
  const nextFlowStep = project.flow[safeStep + 1];
  const prevFlowStep = safeStep > 0 ? project.flow[safeStep - 1] : undefined;
  const sceneKey = `${project.slug}:${theme}`;
  const flowPercent =
    stepCount > 1 ? (safeStep / (stepCount - 1)) * 100 : 100;
  const segmentPercent = stepCount > 1 ? 100 / (stepCount - 1) : 100;
  const flowComplete = safeStep >= stepCount - 1;
  const [status, setStatus] = useState<SceneStatus>({ key: sceneKey, state: "loading" });
  const sceneState = status.key === sceneKey ? status.state : "loading";
  const sceneLoading = sceneEnabled && sceneState === "loading";

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
    setReplayKey(0);
    setBuildKey(0);
  }, [project.slug]);

  useEffect(() => {
    if (!playing) return;
    if (prefersReducedMotion()) {
      setPlaying(false);
      return;
    }
    if (safeStep >= stepCount - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStep((current) => Math.min(current + 1, stepCount - 1));
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, safeStep, stepCount]);

  const selectStep = useCallback(
    (index: number) => {
      setStep(Math.min(stepCount - 1, Math.max(0, index)));
      setPlaying(false);
      setBuildKey(0);
    },
    [stepCount],
  );

  const moveStep = useCallback(
    (delta: number) => {
      setStep((current) => Math.min(stepCount - 1, Math.max(0, current + delta)));
      setPlaying(false);
      setBuildKey(0);
    },
    [stepCount],
  );

  const selectProject = useCallback(
    (index: number) => {
      setPlaying(false);
      setBuildKey(0);
      onProjectSelect(index);
    },
    [onProjectSelect],
  );

  const togglePlay = useCallback(() => {
    if (prefersReducedMotion()) return;
    if (safeStep >= stepCount - 1) {
      setStep(0);
      setPlaying(true);
      setBuildKey((current) => current + 1);
      return;
    }
    if (!playing) {
      setBuildKey((current) => (current === 0 ? current + 1 : current));
    }
    setPlaying(!playing);
  }, [playing, safeStep, stepCount]);

  const replay = useCallback(() => {
    setReplayKey((current) => current + 1);
    setBuildKey((current) => (current > 0 ? current + 1 : current));
  }, []);

  useEffect(() => {
    if (sceneInView || variant === "modal") return;
    const stage = stageRef.current;
    if (!stage || !("IntersectionObserver" in window)) {
      setSceneInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setSceneInView(true);
      },
      { rootMargin: "600px 0px", threshold: 0 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [sceneInView, variant]);

  useEffect(() => {
    if (variant !== "modal") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const isInteractive = Boolean(target?.closest("button, a"));
      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveStep(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveStep(-1);
      } else if ((event.key === " " || event.key === "Spacebar") && !isInteractive) {
        event.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moveStep, togglePlay, variant]);

  useEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    if (!root || !panel || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const items = panel.querySelectorAll<HTMLElement>("[data-step-animate]");
      if (items.length) {
        gsap.fromTo(
          items,
          { y: 10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            stagger: 0.055,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
      const meters = root.querySelectorAll<HTMLElement>("[data-meter-value]");
      if (meters.length) {
        gsap.fromTo(
          meters,
          { y: 7, autoAlpha: 0.25 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.3,
            stagger: 0.03,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
    }, root);
    return () => ctx.revert();
  }, [safeStep, project.slug, labLocale]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const stage = root.querySelector<HTMLElement>(".lab-stage");
    if (!stage) return;
    const tween = gsap.fromTo(
      stage,
      { autoAlpha: 0.45, scale: 0.985 },
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.36,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
      },
    );
    return () => {
      tween.kill();
    };
  }, [project.slug]);

  const badge =
    safeStep === 0
      ? { label: ui.stepStart, tone: "start" }
      : safeStep >= stepCount - 1
        ? { label: ui.stepDone, tone: "done" }
        : { label: ui.stepBuild, tone: "build" };

  const progressPercent = stepCount > 0 ? ((safeStep + 1) / stepCount) * 100 : 0;

  return (
    <div
      ref={rootRef}
      className={`lab-shell lab-shell--${variant}`}
      data-variant={variant}
    >
      <aside className="lab-side" aria-label={ui.projectLibrary}>
        <div className="lab-side__head">
          <span className="lab-side__icon" aria-hidden="true">
            <FolderOpen size={16} />
          </span>
          <div>
            <p className="lab-side__eyebrow">{ui.projectLibrary}</p>
            <p className="lab-side__count">
              {ui.projectCount(searchTerm ? searchHits.length : projects.length)}
            </p>
          </div>
        </div>

        <div className="lab-side__search">
          <Search size={14} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={ui.searchPlaceholder}
            aria-label={ui.searchPlaceholder}
            data-case-search
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="lab-side__search-clear"
              aria-label={ui.searchClear}
              onClick={() => setQuery("")}
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <nav className="lab-projects" aria-label={ui.projectTabsAria}>
          {caseGroups.length === 0 ? (
            <p className="lab-side__empty" role="status">
              {ui.searchEmpty}
            </p>
          ) : (
            caseGroups.map(({ folder, entries }) => {
              const open = !!searchTerm || !collapsedFolders[folder.id];
              return (
                <section
                  key={folder.id}
                  className={`lab-folder${open ? "" : " is-collapsed"}`}
                  data-folder={folder.id}
                >
                  <button
                    type="button"
                    className="lab-folder__head"
                    aria-expanded={open}
                    onClick={() =>
                      setCollapsedFolders((current) => ({
                        ...current,
                        [folder.id]: !current[folder.id],
                      }))
                    }
                  >
                    <FolderOpen size={13} aria-hidden="true" />
                    <span className="lab-folder__name">{folder.label[labLocale]}</span>
                    <span className="lab-folder__count">{pad(entries.length)}</span>
                    <ChevronDown size={13} className="lab-folder__chev" aria-hidden="true" />
                  </button>
                  {open && (
                    <ol>
                      {entries.map(({ item, index }) => {
                        const Icon = SCENE_ICONS[item.scene];
                        const itemSpec = getProjectLab(item.scene);
                        const active = index === projectIndex;
                        return (
                          <li key={item.slug}>
                            <button
                              type="button"
                              id={`${idPrefix}-project-${item.slug}`}
                              className={`lab-project${active ? " is-active" : ""}`}
                              aria-current={active ? "true" : undefined}
                              onClick={() => selectProject(index)}
                            >
                              <span className={`lab-project__icon lab-project__icon--${item.scene}`} aria-hidden="true">
                                <Icon size={15} strokeWidth={1.8} />
                              </span>
                              <span className="lab-project__body">
                                <span className="lab-project__index">{item.index}</span>
                                <span className="lab-project__title">{itemSpec.shortTitle[labLocale]}</span>
                              </span>
                              <span className="lab-project__dots" aria-hidden="true">
                                {Array.from({ length: item.flow.length }).map((_, dotIndex) => (
                                  <i
                                    key={dotIndex}
                                    className={active && dotIndex <= safeStep ? "is-done" : undefined}
                                  />
                                ))}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </section>
              );
            })
          )}
        </nav>

        <div className="lab-side__progress">
          <div className="lab-side__progress-head">
            <span>{ui.progressLabel}</span>
            <span>
              {pad(safeStep + 1)} / {pad(stepCount)}
            </span>
          </div>
          <div
            className="lab-progress"
            role="progressbar"
            aria-label={ui.progressLabel}
            aria-valuemin={1}
            aria-valuemax={stepCount}
            aria-valuenow={safeStep + 1}
          >
            <span style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="lab-side__hint">{project.discipline}</p>
        </div>
      </aside>

      <div className="lab-main">
        <header className="lab-lesson-head">
          <div className="lab-lesson-head__text">
            <p className="lab-kicker">
              {ui.casePrefix} {project.index} / {pad(projects.length)} · {project.discipline}
            </p>
            <h3 className="lab-lesson-title" id={`${idPrefix}-lab-title`}>
              {spec.shortTitle[labLocale]}
            </h3>
            <p className="lab-lesson-sub">{project.summary}</p>
          </div>
          <div className="lab-lesson-meta">
            <span className="lab-meta-pill">{project.context}</span>
            <span className="lab-meta-pill">{project.duration}</span>
          </div>
        </header>

        <div className="lab-project-strip" aria-label={ui.projectTabsAria}>
          {projects.map((item, index) => {
            const Icon = SCENE_ICONS[item.scene];
            const active = index === projectIndex;
            return (
              <button
                key={item.slug}
                type="button"
                className={`lab-project-chip${active ? " is-active" : ""}`}
                aria-current={active ? "true" : undefined}
                aria-label={`${item.index} · ${getProjectLab(item.scene).shortTitle[labLocale]}`}
                onClick={() => selectProject(index)}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{item.index}</span>
              </button>
            );
          })}
        </div>

        <div className="lab-meters">
          <div className="lab-meters__grid">
            {spec.meters.map((meter) => {
              const value = meter.values[safeStep] ?? "—";
              return (
                <div className="lab-meter" key={meter.label.en}>
                  <span className="lab-meter__label">{meter.label[labLocale]}</span>
                  <strong
                    className="lab-meter__value"
                    data-meter-value
                    data-tone={meterTone(value)}
                  >
                    {value}
                  </strong>
                </div>
              );
            })}
          </div>
          <div className="lab-stage-actions">
            <button
              type="button"
              className="lab-btn lab-btn--ghost lab-btn--sm"
              onClick={replay}
              title={ui.replay}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>{ui.replay}</span>
            </button>
            <button
              type="button"
              className="lab-btn lab-btn--ghost lab-btn--sm"
              onClick={togglePlay}
              disabled={reducedMotion}
              aria-pressed={playing}
              title={playing ? ui.pause : ui.play}
            >
              {playing ? (
                <Pause size={15} aria-hidden="true" />
              ) : (
                <Play size={15} aria-hidden="true" />
              )}
              <span>{playing ? ui.pause : ui.play}</span>
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`lab-stage${sceneLoading ? " is-loading" : ""}${
            sceneState === "failed" && sceneEnabled ? " is-failed" : ""
          }`}
        >
          <div className="lab-stage__grid" aria-hidden="true" />
          {sceneEnabled && sceneInView && (
            <CaseLabScene
              key={sceneKey}
              spec={spec}
              theme={theme}
              locale={labLocale}
              step={safeStep}
              replayKey={replayKey}
              buildKey={buildKey}
              onReady={() => setStatus({ key: sceneKey, state: "ready" })}
              onFail={() => setStatus({ key: sceneKey, state: "failed" })}
            />
          )}
          {sceneLoading && (
            <div className="lab-skeleton" role="status" aria-live="polite">
              <span className="sr-only">{ui.sceneLoading}</span>
              <div className="lab-skeleton__nodes" aria-hidden="true">
                <span className="lab-skeleton__block lab-skeleton__block--a" />
                <span className="lab-skeleton__block lab-skeleton__block--b" />
                <span className="lab-skeleton__block lab-skeleton__block--c" />
                <span className="lab-skeleton__block lab-skeleton__block--d" />
              </div>
              <div className="lab-skeleton__tags" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
          <div className="lab-legend" aria-hidden="true">
            <span>
              <i className="lab-legend__dot lab-legend__dot--packet" />
              {ui.legendPacket}
            </span>
            <span>
              <i className="lab-legend__dot lab-legend__dot--link" />
              {ui.legendLink}
            </span>
            <span>
              <i className="lab-legend__dot lab-legend__dot--node" />
              {ui.legendNode}
            </span>
          </div>
          <p className="lab-stage__note">{ui.simNote}</p>
        </div>

        <div className="lab-timeline" aria-label={ui.flowLabel}>
          <div className="lab-timeline__head">
            <span>{ui.flowLabel}</span>
            <span className="lab-timeline__count">
              {ui.stepOf(safeStep + 1, stepCount)}
            </span>
          </div>
          <div className="lab-timeline__track" role="group" aria-label={ui.stepsAria}>
            <ol className="lab-timeline__steps">
              {project.flow.map((item, index) => {
                const active = index === safeStep;
                const done = index < safeStep;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      className={`lab-step-btn${active ? " is-active" : ""}${
                        done ? " is-done" : ""
                      }`}
                      aria-current={active ? "step" : undefined}
                      onClick={() => selectStep(index)}
                    >
                      <span className="lab-step-btn__num">
                        {done ? <Check size={14} aria-hidden="true" /> : pad(index + 1)}
                      </span>
                      <span className="lab-step-btn__short">{item.short}</span>
                      <span className="sr-only">
                        , {ui.stepOf(index + 1, stepCount)}: {item.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <div
            className={`lab-flow${flowComplete ? " is-complete" : ""}`}
            aria-hidden="true"
          >
            <span
              className="lab-flow__done"
              style={{ width: `${flowPercent}%` }}
            />
            {playing && !flowComplete && (
              <span
                key={`auto-${safeStep}`}
                className="lab-flow__auto"
                style={
                  {
                    left: `${flowPercent}%`,
                    "--lab-flow-len": `${segmentPercent}%`,
                    animationDuration: `${AUTO_ADVANCE_MS}ms`,
                  } as CSSProperties
                }
              />
            )}
          </div>
        </div>
      </div>

      <aside className="lab-panel" aria-label={project.title}>
        <p className="sr-only" aria-live="polite">
          {ui.stepOf(safeStep + 1, stepCount)}: {flowStep.title}
        </p>
        <div className="lab-card lab-step-card" ref={panelRef}>
          <div className="lab-step-card__top" data-step-animate>
            <span className="lab-step-card__count">
              {ui.stepOf(safeStep + 1, stepCount)}
            </span>
            <span className={`lab-badge lab-badge--${badge.tone}`}>{badge.label}</span>
          </div>
          <h4 className="lab-step-card__title" data-step-animate>
            {flowStep.title}
          </h4>
          <p className="lab-step-card__detail" data-step-animate>
            {flowStep.detail}
          </p>
          <div className="lab-signal" data-step-animate>
            <span>{ui.signalLabel}</span>
            <strong>{flowStep.signal}</strong>
          </div>
          <div className="lab-watch" data-step-animate>
            <span className="lab-watch__icon" aria-hidden="true">
              <TriangleAlert size={16} />
            </span>
            <div>
              <p className="lab-watch__label">{ui.watchOutLabel}</p>
              <p className="lab-watch__text">{spec.watchOut[labLocale]}</p>
            </div>
          </div>

          <div className="lab-transport" data-step-animate>
            <button
              type="button"
              className="lab-btn lab-btn--ghost"
              onClick={() => moveStep(-1)}
              disabled={safeStep === 0}
              aria-label={
                prevFlowStep ? `${ui.back}: ${prevFlowStep.short}` : ui.back
              }
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{ui.back}</span>
            </button>
            <button
              type="button"
              className="lab-btn lab-btn--primary"
              onClick={() => moveStep(1)}
              disabled={safeStep >= stepCount - 1}
            >
              <span>
                {nextFlowStep ? `${ui.next}: ${nextFlowStep.short}` : ui.next}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          {variant === "modal" && (
            <p className="lab-keyhint">
              {ui.keyboardHint} <span aria-hidden="true">·</span> {ui.exitHint}
            </p>
          )}
        </div>

        <div className="lab-card lab-learn-card">
          <p className="lab-learn-card__title">{ui.lessonsTitle}</p>
          <ul className="lab-learn-list">
            {spec.lessons.map((lesson, index) => (
              <li key={lesson.en}>
                <span
                  className={`lab-check${index <= safeStep ? " is-done" : ""}`}
                  aria-hidden="true"
                >
                  <Check size={12} />
                </span>
                <span>{lesson[labLocale]}</span>
              </li>
            ))}
          </ul>

          <div className="lab-outcome">
            <span className="lab-outcome__label">{ui.outcomeLabel}</span>
            <p>{project.outcome}</p>
          </div>

          <div className="lab-tags">
            {project.stack.slice(0, 5).map((tag) => (
              <span className="lab-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          {variant === "inline" && onOpenCase && (
            <button
              type="button"
              id={`${idPrefix}-open-case`}
              className="lab-btn lab-btn--primary lab-btn--wide"
              onClick={onOpenCase}
            >
              <Maximize2 size={16} aria-hidden="true" />
              <span>{work.openCase}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          )}

          {variant === "modal" && <p className="lab-panel__room">{project.room}</p>}
        </div>
      </aside>
    </div>
  );
}
