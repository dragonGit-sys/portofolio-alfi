"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import gsap from "gsap";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Pause, Play, X } from "lucide-react";
import type { PortfolioContent, ProjectContent } from "@/fixtures/profile";
import { lockScroll, prefersReducedMotion } from "@/lib/scroll";
import { CaseScene } from "./CaseScene";

type ProjectModalProps = {
  projects: ProjectContent[];
  initialIndex: number;
  caseFileLabel: string;
  ui: PortfolioContent["work"]["roomUi"];
  returnFocusId: string;
  onSelect: (index: number) => void;
  onClose: () => void;
};

const pad = (value: number) => String(value).padStart(2, "0");

export function ProjectModal({
  projects,
  initialIndex,
  caseFileLabel,
  ui,
  returnFocusId,
  onSelect,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef(returnFocusId);
  const closingRef = useRef(false);
  const [projectIndex, setProjectIndex] = useState(initialIndex);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const project = projects[projectIndex] ?? projects[0];
  const total = projects.length;
  const totalLabel = pad(total);
  const stepCount = project.flow.length;
  const currentStep = project.flow[stepIndex] ?? project.flow[0];
  const stepTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const finalizeClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    lockScroll(false);
    const target =
      document.getElementById(returnFocusRef.current) ??
      document.getElementById("work-title");
    onClose();
    window.requestAnimationFrame(() => target?.focus({ preventScroll: true }));
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const shell = shellRef.current;
    const portal = portalRef.current;
    if (!dialog) return;

    lockScroll(true);
    if (!dialog.open) dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });

    if (prefersReducedMotion()) {
      if (portal) gsap.set(portal, { autoAlpha: 0 });
      if (shell) gsap.set(shell, { clearProps: "clipPath,transform,filter,opacity,visibility" });
    } else if (shell && portal) {
      const enterItems = shell.querySelectorAll<HTMLElement>("[data-case-enter]");
      gsap.set(portal, { autoAlpha: 1, scale: 0.02, rotate: -24 });
      gsap.set(shell, { transformPerspective: 1500, clipPath: "circle(0% at 50% 50%)" });
      gsap
        .timeline({ defaults: { ease: "power2.inOut" } })
        .to(portal, { scale: 1.5, rotate: 18, duration: 0.55, ease: "power2.in" }, 0)
        .fromTo(
          shell,
          {
            clipPath: "circle(0% at 50% 50%)",
            scale: 0.72,
            rotateX: 14,
            autoAlpha: 0.55,
            filter: "blur(8px)",
          },
          {
            clipPath: "circle(84% at 50% 50%)",
            scale: 1,
            rotateX: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 0.92,
            ease: "power3.out",
          },
          0.18,
        )
        .to(portal, { scale: 3.4, rotate: 120, autoAlpha: 0, duration: 0.56, ease: "power2.out" }, 0.5)
        .fromTo(
          enterItems,
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.07, ease: "power2.out" },
          0.58,
        )
        .set(shell, { clearProps: "clipPath,transform,filter,opacity,visibility" });
    }

    return () => {
      gsap.killTweensOf([shell, portal]);
      if (portal) gsap.set(portal, { autoAlpha: 0 });
      if (dialog.open) dialog.close();
      lockScroll(false);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (prefersReducedMotion()) {
      setPlaying(false);
      return;
    }
    if (stepIndex >= stepCount - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIndex((current) => Math.min(current + 1, stepCount - 1));
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [playing, stepCount, stepIndex]);

  const closeRoom = useCallback(() => {
    if (closingRef.current) return;
    const dialog = dialogRef.current;
    const shell = shellRef.current;
    const portal = portalRef.current;
    if (!dialog?.open) return;

    setPlaying(false);
    if (prefersReducedMotion() || !shell || !portal) {
      finalizeClose();
      return;
    }

    closingRef.current = true;
    gsap.killTweensOf([shell, portal]);
    gsap.set(shell, { clearProps: "clipPath,transform,filter,opacity,visibility" });
    gsap.set(portal, { autoAlpha: 0, scale: 0.05, rotate: 0 });
    gsap
      .timeline({
        onComplete: () => {
          closingRef.current = false;
          gsap.set(portal, { autoAlpha: 0 });
          finalizeClose();
        },
      })
      .to(
        shell,
        {
          clipPath: "circle(0% at 50% 50%)",
          scale: 0.3,
          rotateX: -12,
          filter: "blur(9px)",
          duration: 0.48,
          ease: "power3.in",
        },
        0,
      )
      .to(portal, { autoAlpha: 1, scale: 1.45, rotate: 45, duration: 0.42, ease: "power2.in" }, 0.08)
      .to(portal, { autoAlpha: 0, scale: 0.01, rotate: 120, duration: 0.28, ease: "power3.in" }, 0.46);
  }, [finalizeClose]);

  const goProject = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      const next = (projectIndex + delta + total) % total;
      setProjectIndex(next);
      setStepIndex(0);
      setPlaying(false);
      onSelect(next);
      if (returnFocusRef.current.startsWith("work-tab-")) {
        const nextProject = projects[next];
        if (nextProject) returnFocusRef.current = `work-tab-${nextProject.slug}`;
      }

      const shell = shellRef.current;
      if (shell && !prefersReducedMotion()) {
        gsap.fromTo(
          shell,
          { x: delta * 22, autoAlpha: 0.45 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.42,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
    },
    [onSelect, projectIndex, projects, total],
  );

  const selectStep = useCallback(
    (index: number) => {
      setStepIndex(Math.min(stepCount - 1, Math.max(0, index)));
      setPlaying(false);
    },
    [stepCount],
  );

  const handleStepKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(stepCount - 1, index + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, index - 1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = stepCount - 1;
    else return;

    event.preventDefault();
    event.stopPropagation();
    selectStep(next);
    stepTabRefs.current[next]?.focus();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeRoom();
  };

  const togglePlay = () => {
    if (prefersReducedMotion()) return;
    if (stepIndex >= stepCount - 1) {
      setStepIndex(0);
      setPlaying(true);
      return;
    }
    setPlaying((current) => !current);
  };

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-room-title"
      onCancel={(event) => {
        event.preventDefault();
        closeRoom();
      }}
      onClick={handleBackdropClick}
    >
      <div ref={portalRef} className="case-portal" aria-hidden="true">
        <div className="case-portal__grid" />
        <div className="case-portal__ring case-portal__ring--a" />
        <div className="case-portal__ring case-portal__ring--b" />
        <div className="case-portal__ring case-portal__ring--c" />
        <div className="case-portal__core" />
      </div>

      <div ref={shellRef} className="case-room" data-scene={project.scene}>
        <header className="case-room__bar" data-case-enter>
          <div className="case-room__identity">
            <span className="case-room__brand" aria-hidden="true">
              AN/NET
            </span>
            <div>
              <p className="case-room__kicker">
                {caseFileLabel} {project.index} / {totalLabel} · {project.discipline}
              </p>
              <h2 id="case-room-title">{project.title}</h2>
            </div>
          </div>

          <div className="case-room__tools">
            <button
              type="button"
              className="case-icon"
              aria-label={ui.prevProject}
              onClick={() => goProject(-1)}
            >
              <ChevronUp size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span className="case-room__count" aria-hidden="true">
              {project.index} / {totalLabel}
            </span>
            <button
              type="button"
              className="case-icon"
              aria-label={ui.nextProject}
              onClick={() => goProject(1)}
            >
              <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              className="case-room__close"
              aria-label={ui.close}
              onClick={closeRoom}
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>{ui.close}</span>
            </button>
          </div>
        </header>

        <p className="sr-only" role="status" aria-live="polite">
          {project.title}. {ui.stepOf(stepIndex + 1, stepCount)} — {currentStep.title}
        </p>

        <div className="case-room__body">
          <section className="case-room__stage" aria-label={`${ui.roomPov}: ${project.room}`} data-case-enter>
            <div className="case-room__stagehead">
              <p className="case-room__pov">
                <span className="signal-dot" aria-hidden="true" />
                {ui.roomPov} · {project.room}
              </p>
              <p className="case-room__note">{project.roomNote}</p>
            </div>

            <div className="case-room__viewport" key={`${project.slug}-${stepIndex}`}>
              <CaseScene scene={project.scene} step={stepIndex} steps={project.flow} room={project.room} />
            </div>

            <div className="case-room__flow">
              <div className="case-room__flowhead">
                <span>{ui.flowLabel}</span>
                <span>{ui.stepOf(stepIndex + 1, stepCount)}</span>
              </div>
              <div
                className="case-steps"
                role="tablist"
                aria-label={ui.flowAria}
                style={{ ["--flow-progress" as string]: `${((stepIndex + 1) / stepCount) * 100}%` }}
              >
                {project.flow.map((step, index) => {
                  const selected = index === stepIndex;
                  return (
                    <button
                      key={step.key}
                      ref={(node) => {
                        stepTabRefs.current[index] = node;
                      }}
                      id={`case-step-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="case-step-panel"
                      tabIndex={selected ? 0 : -1}
                      className={`case-step ${selected ? "is-active" : ""} ${index < stepIndex ? "is-done" : ""}`}
                      onClick={() => selectStep(index)}
                      onKeyDown={(event) => handleStepKeyDown(event, index)}
                    >
                      <span className="case-step__num">{pad(index + 1)}</span>
                      <span className="case-step__label">{step.short}</span>
                      <i className="case-step__dot" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <div
            id="case-step-panel"
            className="case-room__panel"
            role="tabpanel"
            aria-labelledby={`case-step-${stepIndex}`}
            data-case-enter
          >
            <div className="case-step-copy" key={`${project.slug}-${stepIndex}`}>
              <div className="case-room__panelhead">
                <span className="case-room__stepnum" aria-hidden="true">
                  {pad(stepIndex + 1)}
                </span>
                <div>
                  <p className="case-room__kicker">{ui.stepOf(stepIndex + 1, stepCount)}</p>
                  <h3>{currentStep.title}</h3>
                </div>
              </div>
              <p className="case-room__detail">{currentStep.detail}</p>
              <div className="case-room__signal">
                <span>{ui.signalLabel}</span>
                <code>{currentStep.signal}</code>
              </div>
            </div>

            <div className="case-room__facts">
              <p className="case-room__kicker">{project.context}</p>
              <ul className="case-facts" aria-label={caseFileLabel}>
                {project.metrics.map((metric) => (
                  <li key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </li>
                ))}
              </ul>
              <ul className="case-stack" aria-label="Stack">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="case-room__transport">
              <button
                type="button"
                className="case-btn"
                aria-label={ui.prevStep}
                disabled={stepIndex === 0}
                onClick={() => selectStep(stepIndex - 1)}
              >
                <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="case-btn case-btn--play"
                aria-label={playing ? ui.pause : ui.play}
                onClick={togglePlay}
              >
                {playing ? (
                  <Pause size={16} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Play size={16} strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{playing ? ui.pause : ui.play}</span>
              </button>
              <button
                type="button"
                className="case-btn"
                aria-label={ui.nextStep}
                disabled={stepIndex === stepCount - 1}
                onClick={() => selectStep(stepIndex + 1)}
              >
                <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <p className="case-room__hint">
              {ui.keyboardHint} <span aria-hidden="true">·</span> {ui.exitHint}
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
