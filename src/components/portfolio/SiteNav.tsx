"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/fixtures/profile";
import { useI18n } from "@/lib/i18n";
import { lockScroll, scrollToSection } from "@/lib/scroll";

type SiteNavProps = {
  activeSection: string;
};

const LOCALES = [
  { code: "en", label: "English" },
  { code: "id", label: "Bahasa Indonesia" },
] as const;

export function LanguageSwitch() {
  const { locale, setLocale, c } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label={c.common.languageLabel}>
      {LOCALES.map((item) => (
        <button
          key={item.code}
          type="button"
          lang={item.code}
          aria-pressed={locale === item.code}
          aria-label={`${item.code.toUpperCase()} — ${item.label}`}
          className={locale === item.code ? "is-active" : undefined}
          onClick={() => setLocale(item.code)}
        >
          {item.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function SiteNav({ activeSection }: SiteNavProps) {
  const { c } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const wordmarkParts = site.wordmark.split("/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    document.body.classList.toggle("menu-open", open);

    if (open) {
      const first = menuRef.current?.querySelector<HTMLElement>("button");
      first?.focus();
    } else if (wasOpen.current) {
      toggleRef.current?.focus();
    }
    wasOpen.current = open;

    return () => {
      if (open) {
        lockScroll(false);
        document.body.classList.remove("menu-open");
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const desktop = window.matchMedia("(min-width: 1100px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const go = useCallback(
    (id: string) => {
      if (open) {
        setOpen(false);
        window.setTimeout(() => scrollToSection(id), 90);
      } else {
        scrollToSection(id);
      }
    },
    [open],
  );

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const nodes = menuRef.current?.querySelectorAll<HTMLElement>("button");
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container site-header__inner">
        <button
          type="button"
          className="brand"
          aria-label={`${site.wordmark} — ${site.name} (${c.common.backToTop})`}
          onClick={() => go("home")}
        >
          <span className="brand__mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="brand__text">
            {wordmarkParts[0]}
            <span>/</span>
            {wordmarkParts[1]}
          </span>
        </button>

        <nav className="site-nav" aria-label={c.navLabels.primaryAria}>
          <ul>
            {c.nav.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`site-nav__link ${activeSection === item.id ? "is-active" : ""}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  onClick={() => go(item.id)}
                >
                  <span className="site-nav__index" data-index={item.index} aria-hidden="true" />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageSwitch />
          <button
            type="button"
            className="btn btn--small btn--outline site-header__cta"
            onClick={() => go("contact")}
          >
            {c.common.openChannel}
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? c.common.closeMenu : c.common.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <span className="scroll-progress" id="scroll-progress" aria-hidden="true" />

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={c.navLabels.menuAria}
          onKeyDown={trapFocus}
        >
          <div className="mobile-menu__meta">
            <span>{c.navLabels.indexLabel}</span>
            <span>{site.timezoneLabel}</span>
          </div>
          <nav aria-label={c.navLabels.mobileAria}>
            <ul>
              {c.nav.map((item, position) => (
                <li key={item.id} style={{ "--menu-i": position } as React.CSSProperties}>
                  <button
                    type="button"
                    className={`mobile-menu__link ${activeSection === item.id ? "is-active" : ""}`}
                    onClick={() => go(item.id)}
                  >
                    <span>{item.index}</span>
                    {item.label}
                    <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__foot">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p>{c.profile.availability}</p>
          </div>
        </div>
      )}
    </header>
  );
}
