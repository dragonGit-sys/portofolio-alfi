"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  readStoredCaseTheme,
  storeCaseTheme,
  type CaseTheme,
} from "@/lib/caseTheme";
import { useI18n } from "@/lib/i18n";
import { CaseLab } from "./CaseLab";
import { CaseThemeToggle } from "./CaseThemeToggle";
import { ProjectModal } from "./ProjectModal";

type ProjectsProps = {
  onNavigate?: (id: string) => void;
};

type PortalRequest = {
  index: number;
  returnFocusId: string;
};

const PORTAL_SEEN_KEY = "portfolio.caseRoomAutoOpened";

export function Projects({ onNavigate }: ProjectsProps) {
  void onNavigate;
  const { locale, c } = useI18n();
  const work = c.work;
  const ui = work.roomUi;
  const projects = work.projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const [theme, setTheme] = useState<CaseTheme>("warm");
  const [portalRequest, setPortalRequest] = useState<PortalRequest | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(activeIndex);
  const projectsRef = useRef(projects);
  const autoPortalChecked = useRef(false);

  activeIndexRef.current = activeIndex;
  projectsRef.current = projects;

  const total = projects.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const active = projects[safeIndex];

  useEffect(() => {
    setTheme(readStoredCaseTheme());
  }, []);

  const changeTheme = useCallback((next: CaseTheme) => {
    setTheme(next);
    storeCaseTheme(next);
  }, []);

  useEffect(() => {
    if (total === 0 || autoPortalChecked.current) return;
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    let timer = 0;
    let userIntent = false;
    let inBand = false;
    let seen = false;
    let fired = false;
    let hashLanding = Boolean(window.location.hash);

    const clearTimer = () => {
      window.clearTimeout(timer);
    };

    const arm = () => {
      clearTimer();
      if (!userIntent || !inBand || seen || fired || autoPortalChecked.current) return;
      timer = window.setTimeout(() => {
        if (!userIntent || !inBand || fired) return;
        fired = true;
        observer.disconnect();
        const index = Math.min(activeIndexRef.current, Math.max(projectsRef.current.length - 1, 0));
        const project = projectsRef.current[index];
        if (!project) return;
        setPortalRequest({ index, returnFocusId: `inline-project-${project.slug}` });
      }, 950);
    };

    const markIntent = () => {
      hashLanding = false;
      userIntent = true;
      arm();
    };
    const cancelAutoOpen = () => {
      userIntent = false;
      clearTimer();
    };
    const onScroll = () => {
      if (!hashLanding) arm();
    };
    const onHashChange = () => {
      hashLanding = true;
      cancelAutoOpen();
    };
    const passive = { passive: true } as const;
    window.addEventListener("wheel", markIntent, passive);
    window.addEventListener("touchmove", markIntent, passive);
    window.addEventListener("keydown", markIntent);
    window.addEventListener("pointerdown", cancelAutoOpen, passive);
    window.addEventListener("scroll", onScroll, passive);
    window.addEventListener("hashchange", onHashChange);
    section.addEventListener("pointerenter", cancelAutoOpen, passive);

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.some((entry) => entry.isIntersecting);
        if (!intersecting) {
          inBand = false;
          clearTimer();
          return;
        }
        inBand = true;
        if (!autoPortalChecked.current) {
          autoPortalChecked.current = true;
          try {
            seen = window.sessionStorage.getItem(PORTAL_SEEN_KEY) === "1";
            if (!seen) window.sessionStorage.setItem(PORTAL_SEEN_KEY, "1");
          } catch {
            seen = false;
          }
        }
        if (!hashLanding) arm();
      },
      { rootMargin: "-36% 0px -54% 0px", threshold: 0 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("wheel", markIntent);
      window.removeEventListener("touchmove", markIntent);
      window.removeEventListener("keydown", markIntent);
      window.removeEventListener("pointerdown", cancelAutoOpen);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      section.removeEventListener("pointerenter", cancelAutoOpen);
    };
  }, [total]);

  const select = useCallback(
    (index: number) => {
      if (total === 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total],
  );

  const openCaseRoom = useCallback(
    (index: number, triggerId: string) => {
      if (total === 0) return;
      select(index);
      setPortalRequest({ index, returnFocusId: triggerId });
    },
    [select, total],
  );

  const handleInlineOpen = useCallback(() => {
    if (!active) return;
    openCaseRoom(safeIndex, `inline-open-case`);
  }, [active, openCaseRoom, safeIndex]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className={`section work work--lab${portalRequest ? " is-room-open" : ""}`}
      aria-labelledby="work-title"
    >
      <div
        className="container"
        inert={portalRequest ? true : undefined}
        aria-hidden={portalRequest ? true : undefined}
      >
        <header className="section-head" data-reveal>
          <p className="eyebrow">{work.eyebrow}</p>
          <h2 id="work-title" className="section-title">
            {work.title.before}
            <em>{work.title.em}</em>
            {work.title.after ?? ""}
          </h2>
          <p className="section-intro">{work.intro}</p>
        </header>

        <div className="work__theme-row">
          <p className="work__theme-label">{ui.themeLabel}</p>
          <CaseThemeToggle theme={theme} onChange={changeTheme} ui={ui} />
        </div>

        {active ? (
          <div
            className={`work__lab case-theme--${theme}`}
            data-case-theme={theme}
          >
            <CaseLab
              key={active.slug}
              variant="inline"
              project={active}
              projects={projects}
              projectIndex={safeIndex}
              theme={theme}
              onProjectSelect={select}
              onOpenCase={handleInlineOpen}
              sceneEnabled={!portalRequest}
              idPrefix="inline"
            />
          </div>
        ) : (
          <div className="work-empty" role="status">
            <p>
              {locale === "id"
                ? "Belum ada studi kasus yang bisa ditampilkan."
                : "No case studies to show yet."}
            </p>
          </div>
        )}
      </div>

      {portalRequest && total > 0 ? (
        <ProjectModal
          projects={projects}
          initialIndex={Math.min(portalRequest.index, total - 1)}
          theme={theme}
          onThemeChange={changeTheme}
          returnFocusId={portalRequest.returnFocusId}
          onSelect={select}
          onClose={() => setPortalRequest(null)}
        />
      ) : null}
    </section>
  );
}
