"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { RoutingPlane } from "./RoutingPlane";
import { TelemetryBar } from "./TelemetryBar";

type HeroProps = {
  onNavigate: (id: string) => void;
};

function renderLine(line: { text: string; em?: string }) {
  if (!line.em) return line.text;
  const start = line.text.indexOf(line.em);
  if (start < 0) return line.text;
  return (
    <>
      {line.text.slice(0, start)}
      <em>{line.em}</em>
      {line.text.slice(start + line.em.length)}
    </>
  );
}

export function Hero({ onNavigate }: HeroProps) {
  const { c } = useI18n();
  const { hero, coords } = { hero: c.hero, coords: c.hero.coords };
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__coord hero__coord--tl">{coords.left}</span>
        <span className="hero__coord hero__coord--tr">{coords.right}</span>
        <span className="hero__coord hero__coord--bl">{coords.frame}</span>
      </div>

      <div className="container hero__inner">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              <span className="status-dot" aria-hidden="true" />
              {hero.eyebrow}
            </p>

            <h1 id="hero-title" className="hero__title">
              {hero.titleLines.map((line, index) => (
                <span className="hero-line" key={`${index}-${line.text}`}>
                  <span className="hero-line__inner">{renderLine(line)}</span>
                </span>
              ))}
            </h1>

            <p className="hero__body">{hero.body}</p>

            <div className="hero__actions">
              <button type="button" className="btn btn--primary" onClick={() => onNavigate("work")}>
                {hero.primaryCta}
                <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => onNavigate("contact")}>
                {hero.secondaryCta}
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hero__stage">
            <RoutingPlane />
          </div>
        </div>

        <div className="hero__foot">
          <dl className="hero__proof" aria-label={hero.proofAria}>
            {hero.proof.map((item) => (
              <div className="hero__proof-item" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <TelemetryBar />
        </div>
      </div>
    </section>
  );
}
