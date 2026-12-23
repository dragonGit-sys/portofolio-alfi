"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { labLinks, labNodes } from "@/fixtures/profile";
import { useI18n } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/scroll";

type TraceStatus = "idle" | "tracing" | "done";

const HOP_DELAY = 520;

function nodeById(id: string) {
  return labNodes.find((node) => node.id === id)!;
}

export function SkillsSection() {
  const { c } = useI18n();
  const skills = c.skills;
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">{skills.eyebrow}</p>
          <h2 id="skills-title" className="section-title">
            {skills.title.before}
            <em>{skills.title.em}</em>
            {skills.title.after ?? ""}
          </h2>
          <p className="section-intro">{skills.intro}</p>
        </header>

        <div className="skills__grid">
          <SkillBrowser />
          <PacketLab />
        </div>
      </div>
    </section>
  );
}

function SkillBrowser() {
  const { c } = useI18n();
  const { domains, levels, levelAria, tabsAria } = c.skills;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = domains[activeIndex];

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % domains.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + domains.length) % domains.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = domains.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="skill-browser" data-reveal>
      <div className="skill-tabs" role="tablist" aria-label={tabsAria} aria-orientation="vertical">
        {domains.map((domain, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={domain.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`skill-tab-${domain.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="skill-panel"
              tabIndex={selected ? 0 : -1}
              className={`skill-tab ${selected ? "is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span className="skill-tab__index">{domain.index}</span>
              <span className="skill-tab__name">{domain.name}</span>
              <span className="skill-tab__count">
                {String(domain.skills.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        id="skill-panel"
        role="tabpanel"
        aria-labelledby={`skill-tab-${active.id}`}
        className="skill-panel"
      >
        <div className="skill-panel__head">
          <h3>{active.name}</h3>
          <p className="skill-panel__tagline">{active.tagline}</p>
          <p className="skill-panel__desc">{active.description}</p>
        </div>
        <ul className="skill-list">
          {active.skills.map((skill) => (
            <li className="skill-row" key={skill.name}>
              <div className="skill-row__head">
                <span className="skill-row__name">{skill.name}</span>
                <span className="skill-row__level">{levels[skill.level]}</span>
              </div>
              <div
                className="meter"
                role="img"
                aria-label={levelAria(skill.name, levels[skill.level], skill.score)}
              >
                <span className="meter__fill" style={{ width: `${skill.score}%` }} aria-hidden="true" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PacketLab() {
  const { c } = useI18n();
  const lab = c.lab;
  const scenarios = lab.scenarios;
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [status, setStatus] = useState<TraceStatus>("idle");
  const [revealed, setRevealed] = useState(0);
  const timers = useRef<number[]>([]);
  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  useEffect(() => {
    clearTimers();
    setStatus("idle");
    setRevealed(0);
  }, [scenarioId, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  const runTrace = () => {
    if (status === "tracing") return;
    clearTimers();
    setStatus("tracing");
    setRevealed(0);

    if (prefersReducedMotion()) {
      setRevealed(scenario.hops.length);
      setStatus("done");
      return;
    }

    scenario.hops.forEach((_, index) => {
      const timer = window.setTimeout(
        () => {
          setRevealed(index + 1);
          if (index === scenario.hops.length - 1) setStatus("done");
        },
        index === 0 ? 200 : HOP_DELAY * (index + 1),
      );
      timers.current.push(timer);
    });
  };

  const visited = scenario.path.slice(0, revealed);
  const currentEdge =
    visited.length >= 2 ? `${visited[visited.length - 2]}-${visited[visited.length - 1]}` : null;
  const currentPath = visited.join(" → ");
  const [hintBefore, hintAfter = ""] = lab.hint(scenario.destination, scenario.from).split("[trace]");

  return (
    <div className="lab" data-reveal aria-labelledby="lab-title">
      <div className="lab__head">
        <div>
          <p className="eyebrow">{lab.eyebrow}</p>
          <h3 id="lab-title">{lab.title}</h3>
        </div>
        <span className="lab__badge">{lab.badge}</span>
      </div>
      <p className="lab__desc">{lab.description}</p>

      <div className="lab__controls">
        <div className="lab__destinations" role="group" aria-label={lab.destinationsAria}>
          {scenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`lab-chip ${item.id === scenarioId ? "is-active" : ""}`}
              aria-pressed={item.id === scenarioId}
              onClick={() => setScenarioId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn btn--small btn--primary"
          onClick={runTrace}
          disabled={status === "tracing"}
        >
          {status === "tracing" ? (
            <>
              <span className="spinner" aria-hidden="true" />
              {lab.tracing}
            </>
          ) : status === "done" ? (
            <>
              <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
              {lab.runAgain}
            </>
          ) : (
            <>
              <Play size={15} strokeWidth={1.75} aria-hidden="true" />
              {lab.runTrace}
            </>
          )}
        </button>
      </div>

      <div
        className="lab__canvas"
        tabIndex={0}
        role="group"
        aria-label={lab.topologyAria(scenario.from, scenario.destination, currentPath)}
      >
        <svg viewBox="0 0 600 340" className="lab__svg" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="lab-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity="0.1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="600" height="340" fill="url(#lab-grid)" />

          {labLinks.map(([from, to]) => {
            const a = nodeById(from);
            const b = nodeById(to);
            const key = `${from}-${to}`;
            const inPath = visited.includes(from) && visited.includes(to);
            const isCurrent = key === currentEdge;
            return (
              <line
                key={key}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className={`lab-link ${inPath ? "is-visited" : ""} ${isCurrent ? "is-current" : ""}`}
              />
            );
          })}

          {labNodes.map((node) => {
            const visitedIndex = visited.indexOf(node.id);
            const isActive = visitedIndex === visited.length - 1 && visited.length > 0;
            return (
              <g
                key={node.id}
                className={`lab-node ${visitedIndex >= 0 ? "is-visited" : ""} ${
                  isActive ? "is-active" : ""
                }`}
              >
                {isActive && <circle cx={node.x} cy={node.y} r="27" className="lab-node__pulse" />}
                <circle cx={node.x} cy={node.y} r="19" className="lab-node__disc" />
                <text x={node.x} y={node.y + 4} textAnchor="middle" className="lab-node__step">
                  {visitedIndex >= 0 ? visitedIndex + 1 : "·"}
                </text>
                <text x={node.x} y={node.y + 36} textAnchor="middle" className="lab-node__label">
                  {node.label}
                </text>
                <text x={node.x} y={node.y + 48} textAnchor="middle" className="lab-node__sub">
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lab__output">
        <div className="lab__output-head">
          <span>{lab.outputLabel}</span>
          <span role="status" aria-live="polite">
            {status === "idle" && lab.idle}
            {status === "tracing" &&
              (revealed === 0 ? lab.resolving : lab.hopCount(revealed, scenario.hops.length))}
            {status === "done" && scenario.summary}
          </span>
        </div>

        {status === "idle" && (
          <p className="lab__hint">
            {hintBefore}
            <strong>{lab.runTrace}</strong>
            {hintAfter}
          </p>
        )}

        {status === "tracing" && revealed === 0 && (
          <div className="hop-skeletons" aria-label={lab.resolvingAria}>
            {[0, 1, 2].map((row) => (
              <div className="hop-skeleton" key={row} aria-hidden="true">
                <span className="skeleton skeleton--dot" />
                <span className="skeleton skeleton--line" />
                <span className="skeleton skeleton--short" />
              </div>
            ))}
          </div>
        )}

        {revealed > 0 && (
          <ol className="hop-list">
            {scenario.hops.slice(0, revealed).map((hop, index) => (
              <li className="hop" key={hop.node}>
                <span className="hop__num">{String(index + 1).padStart(2, "0")}</span>
                <span className="hop__main">
                  <strong>{hop.name}</strong>
                  <span>
                    {hop.ip} · {hop.note}
                  </span>
                </span>
                <span className="hop__rtt">{hop.rtt}</span>
              </li>
            ))}
            {status === "tracing" && revealed < scenario.hops.length && (
              <li className="hop hop--pending" aria-hidden="true">
                <span className="hop__num">{String(revealed + 1).padStart(2, "0")}</span>
                <span className="skeleton skeleton--line" />
              </li>
            )}
          </ol>
        )}

        {status === "done" && (
          <p className="lab__result">
            <strong>{lab.resultStrong}</strong> {scenario.summary}. {lab.resultTail}
          </p>
        )}
      </div>
    </div>
  );
}
