"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, CheckCircle2, Copy, Send } from "lucide-react";
import { site, type PortfolioContent } from "@/fixtures/profile";
import { useI18n } from "@/lib/i18n";

type FieldName = "name" | "email" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type Touched = Partial<Record<FieldName, boolean>>;
type CopyState = "idle" | "copied" | "error";

const FIELD_ORDER: FieldName[] = ["name", "email", "message"];

function validate(values: FormValues, messages: PortfolioContent["contact"]["form"]["errors"]): FormErrors {
  const errors: FormErrors = {};
  const nameLength = values.name.trim().length;
  const messageLength = values.message.trim().length;
  if (nameLength < 2) {
    errors.name = messages.name;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = messages.email;
  }
  if (messageLength < 20) {
    errors.message = messages.message(Math.max(20 - messageLength, 0));
  }
  return errors;
}

async function writeToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Clipboard permission can be denied (for example in embedded previews); fall back below.
    }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  if (!ok) throw new Error("Copy command was rejected");
}

type ContactFooterProps = {
  onNavigate: (id: string) => void;
};

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  const { c } = useI18n();
  const contact = c.contact;
  const formCopy = contact.form;
  const [values, setValues] = useState<FormValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Touched>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [mailtoHref, setMailtoHref] = useState(`mailto:${site.email}`);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>({});
  const copyTimer = useRef<number | null>(null);
  const wordmarkParts = site.wordmark.split("/");

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const flashCopy = (state: CopyState) => {
    setCopyState(state);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2400);
  };

  const copyEmail = async () => {
    try {
      await writeToClipboard(site.email);
      flashCopy("copied");
    } catch {
      flashCopy("error");
    }
  };

  const updateField = (field: FieldName, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next, formCopy.errors));
  };

  const onBlur = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validate(values, formCopy.errors));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values, formCopy.errors);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    const name = values.name.trim();
    const subject = formCopy.subject(name);
    const body = `${values.message.trim()}\n\n—\n${name}\n${values.email.trim()}`;
    setMailtoHref(
      `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
    setStatus("success");
  };

  const showError = (field: FieldName) => Boolean(touched[field] && errors[field]);
  const copyLabel = contact.copyLabels[copyState];
  const topline = [...contact.topline, ...contact.topline].slice(0, 5);

  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__topline" aria-hidden="true">
        {topline.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>

      <div className="container contact__inner">
        <div className="contact__intro" data-reveal>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 id="contact-title" className="contact__title">
            {contact.title.before}
            <em>{contact.title.em}</em>
            {contact.title.after ?? ""}
          </h2>
          <p className="contact__body">{contact.body}</p>

          <div className="contact__direct">
            <span className="eyebrow">{contact.directLine}</span>
            <div className="contact__email-row">
              <a className="contact__email" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <button
                type="button"
                className="btn btn--small btn--outline contact__copy"
                onClick={copyEmail}
                aria-label={contact.copyAria}
              >
                {copyState === "copied" ? (
                  <Check size={15} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                )}
                <span aria-live="polite">{copyLabel}</span>
              </button>
            </div>
            <p className="contact__availability">
              <span className="signal-dot" aria-hidden="true" />
              {c.profile.availability}
            </p>
          </div>
        </div>

        <div className="contact__form-wrap" data-reveal>
          {status === "success" ? (
            <div className="contact-success" role="status">
              <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" />
              <p className="eyebrow">{formCopy.success.eyebrow}</p>
              <h3>{formCopy.success.title}</h3>
              <p>{formCopy.success.body}</p>
              <dl className="contact-success__summary">
                <div>
                  <dt>{formCopy.success.from}</dt>
                  <dd>
                    {values.name.trim()} · {values.email.trim()}
                  </dd>
                </div>
                <div>
                  <dt>{formCopy.success.subject}</dt>
                  <dd>{formCopy.subject(values.name.trim())}</dd>
                </div>
                <div>
                  <dt>{formCopy.success.message}</dt>
                  <dd>{values.message.trim()}</dd>
                </div>
              </dl>
              <div className="contact-success__actions">
                <a className="btn btn--primary" href={mailtoHref}>
                  {formCopy.success.openDraft}
                  <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setStatus("idle")}
                >
                  {formCopy.success.edit}
                </button>
              </div>
            </div>
          ) : (
            <form className="contact-form" noValidate onSubmit={handleSubmit} aria-label={formCopy.aria}>
              <div className="contact-form__head">
                <p className="eyebrow">{formCopy.eyebrow}</p>
                <span>{formCopy.range}</span>
              </div>

              <div className="field">
                <label htmlFor="contact-name">
                  {formCopy.nameLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.name = node;
                  }}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={formCopy.namePlaceholder}
                  suppressHydrationWarning
                  value={values.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  onBlur={() => onBlur("name")}
                  aria-invalid={showError("name")}
                  aria-describedby={showError("name") ? "contact-name-error" : undefined}
                  required
                />
                {showError("name") && (
                  <p id="contact-name-error" className="field__error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-email">
                  {formCopy.emailLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.email = node;
                  }}
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder={formCopy.emailPlaceholder}
                  suppressHydrationWarning
                  value={values.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  onBlur={() => onBlur("email")}
                  aria-invalid={showError("email")}
                  aria-describedby={showError("email") ? "contact-email-error" : undefined}
                  required
                />
                {showError("email") && (
                  <p id="contact-email-error" className="field__error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field">
                <div className="field__label-row">
                  <label htmlFor="contact-message">
                    {formCopy.messageLabel} <span aria-hidden="true">*</span>
                  </label>
                  <span className="field__counter" aria-hidden="true">
                    {formCopy.counter(values.message.trim().length)}
                  </span>
                </div>
                <textarea
                  ref={(node) => {
                    fieldRefs.current.message = node;
                  }}
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder={formCopy.messagePlaceholder}
                  suppressHydrationWarning
                  value={values.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  onBlur={() => onBlur("message")}
                  aria-invalid={showError("message")}
                  aria-describedby={
                    showError("message") ? "contact-message-error" : "contact-message-hint"
                  }
                  required
                />
                <p id="contact-message-hint" className="field__hint">
                  {formCopy.messageHint}
                </p>
                {showError("message") && (
                  <p id="contact-message-error" className="field__error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-form__foot">
                <p className="contact-form__note">{formCopy.note}</p>
                <button type="submit" className="btn btn--primary">
                  {formCopy.submit}
                  <Send size={17} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="container contact__bottom">
        <button
          type="button"
          className="brand brand--footer"
          aria-label={`${site.wordmark} — ${site.name} (${c.common.backToTop})`}
          onClick={() => onNavigate("home")}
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
        <p>{contact.footer.copyright}</p>
        <p className="contact__built">Next.js · GSAP · Lenis</p>
        <button type="button" className="contact__top" onClick={() => onNavigate("home")}>
          {c.common.backToTop}
          <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
