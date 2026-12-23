"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageOff, Maximize2, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ProjectModal } from "./ProjectModal";

type ProjectsProps = {
  onNavigate: (id: string) => void;
};

type PortalRequest = {
  index: number;
  returnFocusId: string;
};

const PORTAL_SEEN_KEY = "portfolio.caseRoomAutoOpened";

export function Projects({ onNavigate }: ProjectsProps) {
  const { c } = useI18n();
  const work = c.work;
  const projects = work.projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [portalRequest, setPortalRequest] = useState<PortalRequest | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndexRef = useRef(activeIndex);
  const projectsRef = useRef(projects);
  const autoPortalChecked = useRef(false);

  activeIndexRef.current = activeIndex;
  projectsRef.current = projects;

  const total = projects.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const active = projects[safeIndex];
  const totalLabel = String(total).padStart(2, "0");

  useEffect(() => {
    if (total === 0 || autoPortalChecked.current) return;
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (autoPortalChecked.current || !entries.some((entry) => entry.isIntersecting)) return;
        autoPortalChecked.current = true;
        observer.disconnect();

        let alreadySeen = false;
        try {
          alreadySeen = window.sessionStorage.getItem(PORTAL_SEEN_KEY) === "1";
          if (!alreadySeen) window.sessionStorage.setItem(PORTAL_SEEN_KEY, "1");
        } catch {
          alreadySeen = false;
        }
        if (alreadySeen) return;

        timer = window.setTimeout(() => {
          const index = Math.min(activeIndexRef.current, Math.max(projectsRef.current.length - 1, 0));
          const project = projectsRef.current[index];
          if (!project) return;
          setPortalRequest({ index, returnFocusId: `work-tab-${project.slug}` });
        }, 950);
      },
      { rootMargin: "-36% 0px -54% 0px", threshold: 0 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [total]);

  const select = (index: number) => {
    if (total === 0) return;
    setActiveIndex((index + total) % total);
  };

  const openCaseRoom = (index: number, triggerId: string) => {
    select(index);
    setPortalRequest({ index, returnFocusId: triggerId });
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % total;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + total) % total;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = total - 1;
    else return;

    event.preventDefault();
    event.stopPropagation();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section ref={sectionRef} id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">{work.eyebrow}</p>
          <h2 id="work-title" className="section-title">
            {work.title.before}
            <em>{work.title.em}</em>
            {work.title.after ?? ""}
          </h2>
          <p className="section-intro">{work.intro}</p>
        </header>

        {!active ? (
          <div className="empty-state" role="status" data-reveal>
            <span className="empty-state__icon" aria-hidden="true">
              <ImageOff size={24} strokeWidth={1.5} />
            </span>
            <h3>{work.empty.title}</h3>
            <p>{work.empty.body}</p>
            <button type="button" className="btn btn--primary" onClick={() => onNavigate("contact")}>
              {work.empty.cta}
              <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <>
            <div className="work__tabs" role="tablist" aria-label={work.tabsAria} data-reveal>
              {projects.map((project, index) => {
                const selected = index === safeIndex;
                return (
                  <button
                    key={project.slug}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`work-tab-${project.slug}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="work-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`work-tab ${selected ? "is-active" : ""}`}
                    onClick={() => select(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    <span className="work-tab__index">{project.index}</span>
                    <span className="work-tab__text">
                      <strong>{project.title}</strong>
                      <span>
                        {project.context} · {project.period}
                      </span>
                    </span>
                    <span className="work-tab__arrow" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={1.75} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={active.slug}
              id="work-panel"
              role="tabpanel"
              aria-labelledby={`work-tab-${active.slug}`}
              className="work-panel"
              data-reveal
            >
              <figure className="work-panel__media">
                {failedImages[active.slug] ? (
                  <div className="media-fallback" role="img" aria-label={work.media.unavailable(active.title)}>
                    <ImageOff size={28} strokeWidth={1.5} aria-hidden="true" />
                    <p>{work.media.text}</p>
                    <button
                      type="button"
                      className="btn btn--tiny btn--outline"
                      onClick={() => setFailedImages((current) => ({ ...current, [active.slug]: false }))}
                    >
                      <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                      {work.media.retry}
                    </button>
                  </div>
                ) : (
                  <>
                    <img
                      className={`work-panel__img ${loadedImages[active.slug] ? "is-loaded" : ""}`}
                      src={active.image}
                      alt={active.imageAlt}
                      width={1600}
                      height={1100}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: active.imagePosition ?? "50% 50%" }}
                      ref={(node) => {
                        if (!node?.complete) return;
                        if (node.naturalWidth > 0) {
                          setLoadedImages((current) =>
                            current[active.slug] ? current : { ...current, [active.slug]: true },
                          );
                        } else {
                          setFailedImages((current) =>
                            current[active.slug] ? current : { ...current, [active.slug]: true },
                          );
                        }
                      }}
                      onLoad={() =>
                        setLoadedImages((current) => ({ ...current, [active.slug]: true }))
                      }
                      onError={() =>
                        setFailedImages((current) => ({ ...current, [active.slug]: true }))
                      }
                    />
                    {!loadedImages[active.slug] && (
                      <div className="media-skeleton" aria-hidden="true">
                        <span className="media-skeleton__block skeleton" />
                        <span className="media-skeleton__bar skeleton" />
                        <span className="media-skeleton__bar media-skeleton__bar--short skeleton" />
                      </div>
                    )}
                  </>
                )}
                <figcaption className="work-panel__caption">
                  <span>
                    {work.caseFile} {active.index} / {totalLabel}
                  </span>
                  <span>{work.stockPhoto}</span>
                </figcaption>
                <div className="work-panel__badge">
                  <span>{work.disciplineLabel}</span>
                  <strong>{active.discipline}</strong>
                </div>
              </figure>

              <div className="work-panel__content">
                <p className="work-panel__meta">
                  {active.context} <i aria-hidden="true">/</i> {active.period} <i aria-hidden="true">/</i>{" "}
                  {active.duration}
                </p>
                <h3 className="work-panel__title">{active.title}</h3>
                <p className="work-panel__summary">{active.summary}</p>

                <dl className="work-story">
                  <div className="work-story__row">
                    <dt>{work.storyLabels.problem}</dt>
                    <dd>{active.problem}</dd>
                  </div>
                  <div className="work-story__row">
                    <dt>{work.storyLabels.approach}</dt>
                    <dd>{active.approach}</dd>
                  </div>
                  <div className="work-story__row">
                    <dt>{work.storyLabels.outcome}</dt>
                    <dd>{active.outcome}</dd>
                  </div>
                </dl>

                <ul className="work-metrics" aria-label={work.metricsAria}>
                  {active.metrics.map((metric) => (
                    <li key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </li>
                  ))}
                </ul>

                <ul className="tag-list" aria-label={work.stackAria}>
                  {active.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <button
                  id={`work-open-${active.slug}`}
                  type="button"
                  className="work-open"
                  aria-label={work.openCaseAria(active.title)}
                  onClick={() => openCaseRoom(safeIndex, `work-open-${active.slug}`)}
                >
                  <span className="work-open__icon" aria-hidden="true">
                    <Maximize2 size={16} strokeWidth={1.75} />
                  </span>
                  <span className="work-open__label">
                    <small>{work.portal.kicker}</small>
                    <strong>{work.openCase}</strong>
                  </span>
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>

                <div className="work-panel__nav">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={work.prevAria}
                    onClick={() => select(safeIndex - 1)}
                  >
                    <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <span className="work-panel__count" aria-hidden="true">
                    {active.index} / {totalLabel}
                  </span>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={work.nextAria}
                    onClick={() => select(safeIndex + 1)}
                  >
                    <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {portalRequest && total > 0 ? (
        <ProjectModal
          projects={projects}
          initialIndex={Math.min(portalRequest.index, total - 1)}
          caseFileLabel={work.caseFile}
          ui={work.roomUi}
          returnFocusId={portalRequest.returnFocusId}
          onSelect={select}
          onClose={() => setPortalRequest(null)}
        />
      ) : null}
    </section>
  );
}
