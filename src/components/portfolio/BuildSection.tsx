"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/lib/i18n";
import { prefersReducedMotion } from "@/lib/scroll";
import type { BuildStageControl } from "./BuildDeviceScene";

gsap.registerPlugin(ScrollTrigger);

const BuildDeviceScene = dynamic(
  () => import("./BuildDeviceScene").then((mod) => mod.BuildDeviceScene),
  { ssr: false },
);

type Word = { text: string; key: boolean };

function normalize(token: string) {
  return token.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, "");
}

function tokenize(text: string, highlight: string): Word[] {
  const tokens = text.split(/\s+/).filter(Boolean);
  const words: Word[] = tokens.map((t) => ({ text: t, key: false }));
  const hl = highlight.split(/\s+/).filter(Boolean).map(normalize);
  if (hl.length === 0) return words;
  for (let i = 0; i + hl.length <= tokens.length; i += 1) {
    const matches = hl.every((part, j) => normalize(tokens[i + j]) === part);
    if (matches) {
      for (let j = 0; j < hl.length; j += 1) words[i + j].key = true;
      break;
    }
  }
  return words;
}

const INTRO = 0.07;

export function BuildSection() {
  const { c } = useI18n();
  const build = c.build;
  const sectionRef = useRef<HTMLElement>(null);
  const meterRef = useRef<HTMLSpanElement>(null);
  const controlRef = useRef<BuildStageControl>({ device: 0, progress: 0, chapterProgress: 0 });
  const stageRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [stageState, setStageState] = useState<"loading" | "ready" | "failed">("loading");
  const [stageInView, setStageInView] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !("IntersectionObserver" in window)) {
      setStageInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setStageInView(true);
      },
      { rootMargin: "600px 0px", threshold: 0 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const kinds = useMemo(() => build.chapters.map((chapter) => chapter.device), [build.chapters]);
  const words = useMemo(
    () => build.chapters.map((chapter) => tokenize(chapter.text, chapter.highlight)),
    [build.chapters],
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const chapters = Array.from(section.querySelectorAll<HTMLElement>(".build__chapter"));
      const total = chapters.length;
      if (total === 0) return;

      const onProgress = (progress: number) => {
        const clamped = gsap.utils.clamp(0, 1, progress);
        const mapped = gsap.utils.clamp(0, 0.9999, (clamped - INTRO) / (1 - INTRO));
        const idx = Math.min(total - 1, Math.floor(mapped * total));
        controlRef.current.progress = clamped;
        controlRef.current.device = idx;
        controlRef.current.chapterProgress = mapped * total - idx;
        if (meterRef.current) meterRef.current.style.transform = `scaleX(${clamped})`;
        setActive((prev) => (prev === idx ? prev : idx));
      };
      onProgress(0);

      if (prefersReducedMotion()) {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => onProgress(self.progress),
        });
        return () => trigger.kill();
      }

      const totalTime = 4 + total * 2.6;
      const introTime = totalTime * INTRO;
      const chapterTime = (totalTime - introTime) / total;

      const allWords = Array.from(section.querySelectorAll<HTMLElement>(".build__word"));
      gsap.set(allWords, { opacity: 0.14, yPercent: 32, rotateX: -50 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => onProgress(self.progress),
        },
      });

      chapters.forEach((chapter, i) => {
        const wordEls = Array.from(chapter.querySelectorAll<HTMLElement>(".build__word"));
        if (wordEls.length === 0) return;
        const span = chapterTime * 0.88;
        const wordDur = Math.min(0.65, span / Math.max(2, wordEls.length * 0.55));
        const stagger = wordEls.length > 1 ? (span - wordDur) / (wordEls.length - 1) : 0;
        tl.fromTo(
          wordEls,
          { opacity: 0.14, yPercent: 32, rotateX: -50 },
          {
            opacity: 1,
            yPercent: 0,
            rotateX: 0,
            duration: wordDur,
            stagger,
            ease: "power2.out",
            immediateRender: false,
          },
          introTime + i * chapterTime,
        );
        if (i < total - 1) {
          tl.to(
            wordEls,
            { opacity: 0.52, duration: chapterTime * 0.14, ease: "none" },
            introTime + (i + 1) * chapterTime,
          );
        }
      });
      tl.to({}, { duration: 0.01 }, totalTime);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: sectionRef },
  );

  const chapter = build.chapters[active] ?? build.chapters[0];

  return (
    <section ref={sectionRef} id="build" className="section build" aria-labelledby="build-title">
      <div className="build__pin">
        <div className="container build__inner">
          <div className="build__head">
            <p className="eyebrow build__eyebrow">{build.eyebrow}</p>
            <p className="build__hint" aria-hidden="true">
              <span className="build__hint-line" />
              {build.scrollHint}
            </p>
          </div>

          <div className="build__grid">
            <h2 id="build-title" className="build__statement">
              {build.chapters.map((item, ci) => (
                <span className="build__chapter" data-chapter={ci} key={item.device}>
                  {words[ci].map((word, wi) => (
                    <Fragment key={wi}>
                      <span className={`build__word${word.key ? " is-key" : ""}`}>{word.text}</span>{" "}
                    </Fragment>
                  ))}
                </span>
              ))}
            </h2>

            <figure ref={stageRef} className="build__stage">
              <div className="build__canvas" role="img" aria-label={build.stageAria}>
                {stageInView && (
                  <BuildDeviceScene
                    control={controlRef}
                    kinds={kinds}
                    onReady={() => setStageState("ready")}
                    onFail={() => setStageState("failed")}
                  />
                )}
                {stageState === "loading" && (
                  <div className="build__skeleton" aria-hidden="true">
                    <span className="build__skeleton-body skeleton" />
                    <span className="build__skeleton-line skeleton" />
                  </div>
                )}
                {stageState === "failed" && (
                  <div className="build__fallback">
                    <span className="build__fallback-tag">{build.fallbackLabel}</span>
                    <ul>
                      {build.chapters.map((item) => (
                        <li key={item.device}>
                          <strong>{item.tag}</strong>
                          <span>{item.spec}</span>
                        </li>
                      ))}
                    </ul>
                    <p>{build.stageUnavailable}</p>
                  </div>
                )}
              </div>
              <figcaption className="build__hud">
                <div className="build__hud-row">
                  <span className="build__hud-index">{build.deviceOf(active + 1, build.chapters.length)}</span>
                  <span className="build__meter" aria-hidden="true">
                    <span ref={meterRef} className="build__meter-fill" />
                  </span>
                </div>
                <div className="build__hud-body" key={active}>
                  <span className="build__hud-tag">{chapter.tag}</span>
                  <span className="build__hud-spec">{chapter.spec}</span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
