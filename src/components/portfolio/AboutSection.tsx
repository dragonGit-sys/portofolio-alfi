"use client";

import { useState } from "react";
import { ImageOff, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function AboutSection() {
  const { c } = useI18n();
  const about = c.about;
  const [imageState, setImageState] = useState<"loading" | "loaded" | "error">("loading");
  const [imageAttempt, setImageAttempt] = useState(0);

  const retryImage = () => {
    setImageState("loading");
    setImageAttempt((value) => value + 1);
  };
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-title" className="section-title">
            {about.title.before}
            <em>{about.title.em}</em>
            {about.title.after ?? ""}
          </h2>
          <p className="section-intro">{about.intro}</p>
        </header>

        <figure className="about__banner" data-reveal data-parallax>
          <div className="about__banner-frame">
            {imageState === "error" ? (
              <div className="media-fallback about__banner-fallback" role="img" aria-label={about.bannerAlt}>
                <ImageOff size={28} strokeWidth={1.5} aria-hidden="true" />
                <p>{about.bannerUnavailable}</p>
                <button type="button" className="btn btn--tiny btn--outline" onClick={retryImage}>
                  <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                  {c.work.media.retry}
                </button>
              </div>
            ) : (
              <>
                <img
                  key={imageAttempt}
                  className={imageState === "loaded" ? "is-loaded" : ""}
                  src={
                    imageAttempt === 0
                      ? "/stock/dc-corridor.jpg"
                      : `/stock/dc-corridor.jpg?retry=${imageAttempt}`
                  }
                  alt={about.bannerAlt}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  ref={(node) => {
                    if (!node?.complete) return;
                    setImageState(node.naturalWidth > 0 ? "loaded" : "error");
                  }}
                  onLoad={() => setImageState("loaded")}
                  onError={() => setImageState("error")}
                />
                {imageState === "loading" && (
                  <div className="media-skeleton media-skeleton--banner" aria-hidden="true">
                    <span className="media-skeleton__block skeleton" />
                    <span className="media-skeleton__bar skeleton" />
                    <span className="media-skeleton__bar media-skeleton__bar--short skeleton" />
                  </div>
                )}
              </>
            )}
          </div>
          <figcaption className="about__banner-caption">
            <span>{about.bannerCaption}</span>
            <span>{about.stockPhoto}</span>
          </figcaption>
        </figure>

        <div className="about__grid">
          <div className="about__copy" data-reveal>
            {about.copy.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? "about__lead" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about__side">
            <blockquote className="about__quote" data-reveal>
              <p>{about.quote}</p>
              <cite>{about.quoteCite}</cite>
            </blockquote>

            <ol className="principles" aria-label={about.principlesAria}>
              {about.principles.map((principle) => (
                <li key={principle.index} className="principle" data-reveal>
                  <span className="principle__index">{principle.index}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
