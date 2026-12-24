"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { useI18n } from "@/lib/i18n";
import { prefersReducedMotion, setLenis, scrollToSection } from "@/lib/scroll";
import { AboutSection } from "./AboutSection";
import { BuildSection } from "./BuildSection";
import { ContactFooter } from "./ContactFooter";
import { Hero } from "./Hero";
import { LoaderScreen } from "./LoaderScreen";
import { Marquee } from "./Marquee";
import { ProfileSection } from "./ProfileSection";
import { Projects } from "./Projects";
import { RecordSection } from "./RecordSection";
import { RobotCompanion } from "./RobotCompanion";
import { SiteNav } from "./SiteNav";
import { SkillsSection } from "./SkillsSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SECTION_IDS = ["home", "build", "work", "profile", "skills", "about", "record", "contact"];
const pad = (value: number) => String(value).padStart(2, "0");

export function PortfolioPage() {
  const { c, locale } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const switchRef = useRef<HTMLDivElement>(null);
  const switchLabelRef = useRef<HTMLSpanElement>(null);
  const activeSectionRef = useRef("home");
  const switchingRef = useRef(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  const onNavigate = useCallback((id: string) => {
    scrollToSection(id);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 140);
    return () => window.clearTimeout(timer);
  }, [locale]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
    });
    setLenis(lenis);

    const sync = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", sync);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const focusSectionHeading = useCallback((id: string) => {
    const section = document.getElementById(id);
    const heading = section?.querySelector<HTMLElement>("h1, h2");
    if (!heading) return;
    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }, []);

  const switchToSection = useCallback(
    (index: number, moveFocus = true) => {
      const nextIndex = Math.min(SECTION_IDS.length - 1, Math.max(0, index));
      const nextId = SECTION_IDS[nextIndex];
      if (switchingRef.current || nextId === activeSectionRef.current) return;

      const previousIndex = SECTION_IDS.indexOf(activeSectionRef.current);
      const direction = nextIndex > previousIndex ? 1 : -1;
      const navItem = c.nav.find((item) => item.id === nextId);
      const stage = stageRef.current;
      const overlay = switchRef.current;

      if (prefersReducedMotion() || !stage || !overlay) {
        scrollToSection(nextId, { immediate: true });
        setActiveSection(nextId);
        if (moveFocus) requestAnimationFrame(() => focusSectionHeading(nextId));
        return;
      }

      switchingRef.current = true;
      const label = switchLabelRef.current;
      const core = overlay.querySelector<HTMLElement>(".switch-warp__core");
      const outer = overlay.querySelector<HTMLElement>(".switch-warp__ring--outer");
      const inner = overlay.querySelector<HTMLElement>(".switch-warp__ring--inner");
      const labelEl = overlay.querySelector<HTMLElement>(".switch-warp__label");

      if (label) {
        label.textContent = `${navItem?.index ?? pad(nextIndex)} / ${pad(SECTION_IDS.length - 1)} · ${navItem?.label ?? nextId}`;
      }

      gsap.killTweensOf([stage, overlay, core, outer, inner, labelEl]);
      gsap.set(overlay, { autoAlpha: 1 });
      gsap.set(core, { autoAlpha: 0, scale: 0.2 });
      gsap.set(labelEl, { autoAlpha: 0, y: 14 });

      const timeline = gsap.timeline({
        onComplete: () => {
          switchingRef.current = false;
          gsap.set(stage, { clearProps: "transform,opacity,visibility" });
          gsap.set(overlay, { autoAlpha: 0 });
          if (moveFocus) focusSectionHeading(nextId);
        },
      });

      timeline
        .to(
          stage,
          {
            rotationX: direction * 8,
            rotationY: direction * -5,
            z: -110,
            scale: 0.93,
            autoAlpha: 0.45,
            transformPerspective: 1500,
            transformOrigin: "50% 50%",
            duration: 0.34,
            ease: "power2.in",
          },
          0,
        )
        .fromTo(
          outer,
          { scale: 0.2, rotate: 0, autoAlpha: 0.9 },
          { scale: 1.9, rotate: direction * 85, duration: 0.46, ease: "power2.in" },
          0,
        )
        .fromTo(
          inner,
          { scale: 0.35, rotate: 0, autoAlpha: 0.85 },
          { scale: 2.6, rotate: direction * -130, duration: 0.48, ease: "power2.in" },
          0.04,
        )
        .to(core, { autoAlpha: 1, scale: 1, duration: 0.22, ease: "power2.out" }, 0.14)
        .to(labelEl, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0.1)
        .add(() => {
          scrollToSection(nextId, { immediate: true });
          activeSectionRef.current = nextId;
          setActiveSection(nextId);
        }, 0.4)
        .to(
          stage,
          {
            rotationX: 0,
            rotationY: 0,
            z: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.62,
            ease: "power3.out",
          },
          0.43,
        )
        .to(core, { scale: 3.2, autoAlpha: 0, duration: 0.45, ease: "power2.out" }, 0.45)
        .to(outer, { scale: 3.4, autoAlpha: 0, duration: 0.38, ease: "power2.out" }, 0.45)
        .to(inner, { scale: 5, autoAlpha: 0, duration: 0.4, ease: "power2.out" }, 0.47)
        .to(labelEl, { autoAlpha: 0, y: -12, duration: 0.18 }, 0.47)
        .to(overlay, { autoAlpha: 0, duration: 0.22, ease: "power1.out" }, 0.63);
    },
    [c.nav, focusSectionHeading],
  );

  useEffect(() => {
    const handleArrowKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          'input, textarea, select, [contenteditable="true"], [role="tablist"], [role="tab"], [data-arrow-ignore]',
        )
      ) {
        return;
      }
      if (
        document.querySelector(
          'dialog[open], [role="dialog"][aria-modal="true"], .robot-companion[data-panel-open="true"]',
        )
      ) {
        return;
      }

      const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
      const current = Math.max(0, SECTION_IDS.indexOf(activeSectionRef.current));
      const next = Math.min(SECTION_IDS.length - 1, Math.max(0, current + (forward ? 1 : -1)));
      if (next === current) return;

      event.preventDefault();
      switchToSection(next);
    };

    window.addEventListener("keydown", handleArrowKey);
    return () => window.removeEventListener("keydown", handleArrowKey);
  }, [switchToSection]);

  useGSAP(
    () => {
      const progress = document.getElementById("scroll-progress");
      const progressTrigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (progress) progress.style.transform = `scaleX(${self.progress})`;
        },
      });

      if (prefersReducedMotion()) {
        return () => progressTrigger.kill();
      }

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
          motionOk: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { desktop } = context.conditions as { desktop: boolean };
          if (!context.conditions?.motionOk) return;

          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro
            .from(".hero__eyebrow", { y: 14, autoAlpha: 0, duration: 0.55 }, 0.05)
            .from(
              ".hero-line__inner",
              { yPercent: 112, duration: 1.05, stagger: 0.085, ease: "expo.out" },
              0.1,
            )
            .from(".hero__body", { y: 18, autoAlpha: 0, duration: 0.6 }, 0.55)
            .from(
              ".hero__actions > *",
              { y: 14, autoAlpha: 0, duration: 0.5, stagger: 0.07 },
              0.65,
            )
            .from(
              ".route-scene",
              { autoAlpha: 0, scale: 0.88, y: 32, duration: 1.15, ease: "power3.out" },
              0.25,
            )
            .from(
              ".route-chip, .route-caption",
              { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.08 },
              0.7,
            )
            .from(
              ".hero__foot > *",
              { y: 16, autoAlpha: 0, duration: 0.55, stagger: 0.08 },
              0.8,
            );

          const heroTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });

          heroTimeline
            .to(
              ".route-stage",
              {
                rotationX: desktop ? 32 : 40,
                rotationZ: desktop ? -9 : -22,
                y: desktop ? -66 : -28,
                scale: desktop ? 1.08 : 0.98,
                ease: "none",
              },
              0,
            )
            .to(".route-plane--links", { z: desktop ? 104 : 62, ease: "none" }, 0)
            .to(".route-plane--nodes", { z: desktop ? 188 : 110, ease: "none" }, 0)
            .to(
              ".route-chip--path",
              { y: desktop ? -56 : -22, x: desktop ? -18 : -8, ease: "none" },
              0,
            )
            .to(
              ".route-chip--uptime",
              { y: desktop ? -24 : -10, x: desktop ? 16 : 6, ease: "none" },
              0,
            )
            .to(".route-caption", { autoAlpha: 0, ease: "none" }, 0)
            .to(
              ".hero__copy",
              { y: desktop ? -54 : -18, autoAlpha: 0.3, ease: "none" },
              0,
            )
            .to(".hero__backdrop", { autoAlpha: 0.35, ease: "none" }, 0);

          gsap.utils.toArray<HTMLElement>(".section-head").forEach((head) => {
            const eyebrow = head.querySelector<HTMLElement>(".eyebrow");
            const title = head.querySelector<HTMLElement>(".section-title");
            const introEl = head.querySelector<HTMLElement>(".section-intro");
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: head, start: "top 86%", once: true },
              defaults: { ease: "power3.out" },
            });

            if (eyebrow) {
              timeline.fromTo(eyebrow, { x: -28, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.55 }, 0);
            }
            if (title) {
              timeline.fromTo(
                title,
                {
                  yPercent: 34,
                  rotationX: -16,
                  transformPerspective: 1100,
                  transformOrigin: "50% 100%",
                  autoAlpha: 0,
                },
                {
                  yPercent: 0,
                  rotationX: 0,
                  autoAlpha: 1,
                  duration: 0.95,
                  ease: "expo.out",
                  clearProps: "transform,opacity,visibility",
                },
                0.06,
              );
            }
            if (introEl) {
              timeline.fromTo(
                introEl,
                { y: 26, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.7 },
                0.28,
              );
            }
          });

          gsap.utils
            .toArray<HTMLElement>("[data-reveal]")
            .filter(
              (element) =>
                !element.classList.contains("section-head") &&
                !element.closest(".section-head") &&
                !element.matches(".work__tabs, .work__lab, .work__theme-row, .principle, .about__quote, .record__experience"),
            )
            .forEach((element, index) => {
              const tilt = element.matches(
                ".credential-card, .principle, .work__tabs, .work-panel, .record-entry, .skill-browser, .id-card, .lab, .about__banner, .work-panel__nav, .contact__panel",
              );
              gsap.fromTo(
                element,
                {
                  y: tilt ? 46 : 30,
                  rotationX: tilt ? -7 : 0,
                  transformPerspective: 1200,
                  transformOrigin: "50% 100%",
                  autoAlpha: 0,
                },
                {
                  y: 0,
                  rotationX: 0,
                  autoAlpha: 1,
                  duration: 0.82,
                  ease: "power3.out",
                  delay: (index % 4) * 0.04,
                  scrollTrigger: { trigger: element, start: "top 90%", once: true },
                  onComplete: () => gsap.set(element, { clearProps: "transform,opacity,visibility" }),
                },
              );
            });

          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
            const image = element.querySelector("img");
            if (!image) return;
            gsap.fromTo(
              image,
              { yPercent: -7, scale: 1.14 },
              {
                yPercent: 7,
                scale: 1.14,
                ease: "none",
                scrollTrigger: {
                  trigger: element,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
            if (section.classList.contains("hero") || section.classList.contains("work")) return;
            const backdrop = section.querySelector<HTMLElement>(".section-depth");
            if (!backdrop) return;
            gsap.fromTo(
              backdrop,
              { yPercent: -6, autoAlpha: 0.65 },
              {
                yPercent: 6,
                autoAlpha: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.5,
                },
              },
            );
          });

          // Scan bar: a 2px line that fills left-to-right as each section scrolls through view.
          const scanNodes: HTMLElement[] = [];
          gsap.utils.toArray<HTMLElement>("main > section, #contact").forEach((section) => {
            const bar = document.createElement("span");
            bar.className = "section-scan";
            bar.setAttribute("aria-hidden", "true");
            section.appendChild(bar);
            scanNodes.push(bar);
            gsap.fromTo(
              bar,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top 85%",
                  end: "bottom 60%",
                  scrub: 0.4,
                },
              },
            );
          });

          // Scroll velocity skews the marquee strip so fast scrolling feels wired to the page.
          const marquee = document.querySelector<HTMLElement>(".marquee");
          if (marquee) {
            const skewMarquee = gsap.quickTo(marquee, "skewX", { duration: 0.6, ease: "power3.out" });
            ScrollTrigger.create({
              trigger: ".marquee",
              start: "top bottom",
              end: "bottom top",
              onUpdate: (self) => {
                skewMarquee(gsap.utils.clamp(-7, 7, self.getVelocity() / -220));
              },
              onLeave: () => skewMarquee(0),
              onLeaveBack: () => skewMarquee(0),
            });
          }

          // Hero proof stats ride up as the footer strip enters.
          gsap.fromTo(
            ".hero__proof-item",
            { y: desktop ? 34 : 20, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: { trigger: ".hero__foot", start: "top 98%", end: "top 66%", scrub: 0.5 },
            },
          );

          // Work tabs fan in with a 3D stagger.
          const workTabs = gsap.utils.toArray<HTMLElement>(".work-tab");
          if (workTabs.length) {
            gsap.fromTo(
              workTabs,
              { y: desktop ? 52 : 28, rotationX: desktop ? -14 : -8, transformPerspective: 1200, transformOrigin: "50% 100%", autoAlpha: 0 },
              {
                y: 0,
                rotationX: 0,
                autoAlpha: 1,
                duration: 0.85,
                stagger: 0.09,
                ease: "power3.out",
                scrollTrigger: { trigger: ".work__tabs", start: "top 90%", once: true },
                onComplete: () => gsap.set(workTabs, { clearProps: "transform,opacity,visibility" }),
              },
            );
          }

          // Profile details slide in row by row from the right.
          gsap.fromTo(
            ".profile__row",
            { x: desktop ? 48 : 22, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              stagger: 0.08,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: { trigger: ".profile__details", start: "top 88%", once: true },
            },
          );

          // Skills: each row slides in, and the panel lifts slightly with scroll.
          gsap.fromTo(
            ".skill-row",
            { x: desktop ? 32 : 16, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              stagger: 0.07,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: ".skill-list", start: "top 90%", once: true },
            },
          );

          // About: the quote swings straight as it scrolls, principles step in one by one.
          gsap.fromTo(
            ".about__quote",
            { rotate: desktop ? -2.6 : -1.2, y: 34, autoAlpha: 0 },
            {
              rotate: 0,
              y: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: { trigger: ".about__quote", start: "top 96%", end: "top 58%", scrub: 0.5 },
            },
          );
          gsap.fromTo(
            ".principle",
            { y: desktop ? 42 : 22, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: ".principles", start: "top 88%", once: true },
            },
          );

          // Record: timeline entries slide in from the left.
          gsap
            .timeline({ scrollTrigger: { trigger: ".record__experience", start: "top 84%", once: true } })
            .fromTo(".record__label", { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" }, 0)
            .fromTo(
              ".record__item",
              { x: desktop ? -46 : -22, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 0.7, stagger: 0.13, ease: "power3.out" },
              0.12,
            );

          // Contact: headline drifts up and the topline strip pans as the footer arrives.
          gsap.fromTo(
            ".contact__title",
            { yPercent: desktop ? 6 : 3 },
            {
              yPercent: desktop ? -14 : -5,
              ease: "none",
              scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
            },
          );
          gsap.fromTo(
            ".contact__topline",
            { xPercent: desktop ? -3 : -5 },
            {
              xPercent: desktop ? 3 : 5,
              ease: "none",
              scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom bottom", scrub: true },
            },
          );

          const refresh = () => ScrollTrigger.refresh();
          window.addEventListener("load", refresh);
          const refreshTimer = window.setTimeout(refresh, 900);
          document.fonts?.ready.then(refresh).catch(() => undefined);

          return () => {
            window.removeEventListener("load", refresh);
            window.clearTimeout(refreshTimer);
            scanNodes.forEach((node) => node.remove());
          };
        },
      );

      return () => {
        mm.revert();
        progressTrigger.kill();
      };
    },
    { scope: rootRef },
  );

  const refreshScroll = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <div ref={rootRef} className="site">
      <LoaderScreen onDone={refreshScroll} />
      <a className="skip-link" href="#main">
        {c.common.skipToContent}
      </a>
      <SiteNav activeSection={activeSection} />

      <div ref={stageRef} className="page-stage">
        <main id="main">
          <Hero onNavigate={onNavigate} />
          <Marquee items={c.marquee.items} />
          <BuildSection />
          <Projects onNavigate={onNavigate} />
          <ProfileSection />
          <SkillsSection />
          <AboutSection />
          <RecordSection />
        </main>
        <ContactFooter onNavigate={onNavigate} />
      </div>

      <nav
        className="section-rail"
        aria-label={locale === "id" ? "Navigasi bagian dengan efek 3D" : "Section navigation with 3D switch"}
      >
        <span className="section-rail__hint" aria-hidden="true">
          ↑↓ 3D
        </span>
        <span className="section-rail__line" aria-hidden="true" />
        {c.nav.map((item, index) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`section-rail__dot ${active ? "is-active" : ""}`}
              aria-label={`${item.index} · ${item.label}`}
              aria-current={active ? "true" : undefined}
              onClick={() => switchToSection(index)}
            >
              <span aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      <div ref={switchRef} className="switch-warp" aria-hidden="true">
        <div className="switch-warp__grid" />
        <div className="switch-warp__ring switch-warp__ring--outer" />
        <div className="switch-warp__ring switch-warp__ring--inner" />
        <div className="switch-warp__core" />
        <div className="switch-warp__label">
          <span className="switch-warp__kicker">3D SECTION SWITCH</span>
          <strong ref={switchLabelRef} />
        </div>
      </div>

      <RobotCompanion activeSection={activeSection} onNavigate={onNavigate} />
    </div>
  );
}
