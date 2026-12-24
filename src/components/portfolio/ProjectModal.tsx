"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectContent } from "@/fixtures/profile";
import type { CaseTheme } from "@/lib/caseTheme";
import { useI18n } from "@/lib/i18n";
import { lockScroll, prefersReducedMotion } from "@/lib/scroll";
import { CaseLab } from "./CaseLab";
import { CaseThemeToggle } from "./CaseThemeToggle";

type ProjectModalProps = {
  projects: ProjectContent[];
  initialIndex: number;
  theme: CaseTheme;
  onThemeChange: (theme: CaseTheme) => void;
  returnFocusId: string;
  onSelect: (index: number) => void;
  onClose: () => void;
};

const pad = (value: number) => String(value).padStart(2, "0");

export function ProjectModal({
  projects,
  initialIndex,
  theme,
  onThemeChange,
  returnFocusId,
  onSelect,
  onClose,
}: ProjectModalProps) {
  const { c } = useI18n();
  const ui = c.work.roomUi;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef(returnFocusId);
  const closingRef = useRef(false);
  const total = projects.length;
  const safeInitial = total > 0 ? Math.min(Math.max(initialIndex, 0), total - 1) : 0;
  const [projectIndex, setProjectIndex] = useState(safeInitial);

  const project = projects[projectIndex] ?? projects[0];
  const totalLabel = pad(total);

  const finalizeClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    lockScroll(false);
    document.body.classList.remove("case-room-open");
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
    document.body.classList.add("case-room-open");
    if (!dialog.open) dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });

    if (prefersReducedMotion() || !shell || !portal) {
      if (portal) gsap.set(portal, { autoAlpha: 0 });
      if (shell) gsap.set(shell, { clearProps: "clipPath,transform,filter,opacity,visibility" });
      return () => {
        document.body.classList.remove("case-room-open");
      };
    }

    gsap.set(portal, { autoAlpha: 1, scale: 0.05, rotate: 0 });
    gsap.set(shell, {
      clipPath: "circle(0% at 50% 50%)",
      scale: 0.3,
      rotateX: -10,
      filter: "blur(10px)",
      transformPerspective: 1200,
      autoAlpha: 1,
    });
    const timeline = gsap.timeline();
    timeline
      .to(portal, { scale: 1.35, rotate: 55, duration: 0.52, ease: "power2.out" }, 0)
      .to(portal, { autoAlpha: 0, scale: 8, rotate: 150, duration: 0.46, ease: "power3.in" }, 0.4)
      .to(
        shell,
        {
          clipPath: "circle(150% at 50% 50%)",
          scale: 1,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 0.68,
          ease: "power3.out",
          clearProps: "transform,filter,clipPath",
        },
        0.28,
      )
      .fromTo(
        shell.querySelectorAll("[data-modal-enter]"),
        { y: 14, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.42,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        },
        0.54,
      );

    return () => {
      timeline.kill();
      document.body.classList.remove("case-room-open");
    };
  }, []);

  const closeRoom = useCallback(() => {
    if (closingRef.current) return;
    const dialog = dialogRef.current;
    const shell = shellRef.current;
    const portal = portalRef.current;
    if (!dialog?.open) return;

    if (prefersReducedMotion() || !shell || !portal) {
      finalizeClose();
      return;
    }

    closingRef.current = true;
    gsap.killTweensOf([shell, portal]);
    gsap.set(shell, {
      clearProps: "clipPath,transform,filter,opacity,visibility",
    });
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
          duration: 0.46,
          ease: "power3.in",
        },
        0,
      )
      .to(portal, { autoAlpha: 1, scale: 1.45, rotate: 45, duration: 0.4, ease: "power2.in" }, 0.08)
      .to(portal, { autoAlpha: 0, scale: 0.01, rotate: 120, duration: 0.26, ease: "power3.in" }, 0.44);
  }, [finalizeClose]);

  const goProject = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      const next = (projectIndex + delta + total) % total;
      setProjectIndex(next);
      onSelect(next);

      const body = bodyRef.current;
      if (body && !prefersReducedMotion()) {
        gsap.fromTo(
          body,
          { x: delta * 20, autoAlpha: 0.55 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
    },
    [onSelect, projectIndex, total],
  );

  const selectProject = useCallback(
    (nextIndex: number) => {
      if (total <= 0) return;
      const next = ((nextIndex % total) + total) % total;
      if (next === projectIndex) return;
      const delta = next > projectIndex ? 1 : -1;
      setProjectIndex(next);
      onSelect(next);
      const body = bodyRef.current;
      if (body && !prefersReducedMotion()) {
        gsap.fromTo(
          body,
          { x: delta * 20, autoAlpha: 0.55 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
    },
    [onSelect, projectIndex, total],
  );

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeRoom();
  };

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog lab-dialog"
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

      <div
        ref={shellRef}
        className={`lab-modal lab-modal--${theme}`}
        data-case-theme={theme}
      >
        <header className="lab-modal__bar" data-modal-enter>
          <div className="lab-modal__identity">
            <span className="lab-modal__brand" aria-hidden="true">
              AN/NET
            </span>
            <div className="lab-modal__title">
              <p className="lab-modal__kicker">
                {ui.labEyebrow} · {project.index} / {totalLabel} · {project.discipline}
              </p>
              <h2 id="case-room-title">{project.title}</h2>
            </div>
          </div>

          <div className="lab-modal__tools">
            <CaseThemeToggle
              theme={theme}
              onChange={onThemeChange}
              ui={ui}
              tone="lab"
            />
            <div className="lab-modal__nav">
              <button
                type="button"
                className="lab-iconbtn"
                aria-label={ui.prevProject}
                onClick={() => goProject(-1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <span className="lab-modal__count" aria-hidden="true">
                {project.index} / {totalLabel}
              </span>
              <button
                type="button"
                className="lab-iconbtn"
                aria-label={ui.nextProject}
                onClick={() => goProject(1)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              className="lab-btn lab-btn--ghost lab-modal__close"
              aria-label={ui.close}
              onClick={closeRoom}
            >
              <X size={17} aria-hidden="true" />
              <span>{ui.close}</span>
            </button>
          </div>
        </header>

        <div ref={bodyRef} className="lab-modal__body" data-modal-enter>
          <CaseLab
            key={project.slug}
            variant="modal"
            project={project}
            projects={projects}
            projectIndex={projectIndex}
            theme={theme}
            onProjectSelect={selectProject}
            idPrefix="modal"
          />
        </div>
      </div>
    </dialog>
  );
}
