"use client";

import { useEffect, useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/fixtures/profile";
import { useI18n } from "@/lib/i18n";

export function ProfileSection() {
  const { c } = useI18n();
  const profile = c.profile;
  const [time, setTime] = useState("--:--:--");
  const [day, setDay] = useState("---");

  const formatters = useMemo(
    () => ({
      clock: new Intl.DateTimeFormat(profile.clockLocale, {
        timeZone: site.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }),
      day: new Intl.DateTimeFormat(profile.clockLocale, {
        timeZone: site.timezone,
        weekday: "short",
        day: "2-digit",
        month: "short",
      }),
    }),
    [profile.clockLocale],
  );

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(formatters.clock.format(now));
      setDay(formatters.day.format(now));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [formatters]);

  return (
    <section id="profile" className="section profile" aria-labelledby="profile-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">{profile.eyebrow}</p>
          <h2 id="profile-title" className="section-title">
            {profile.title.before}
            <em>{profile.title.em}</em>
            {profile.title.after ?? ""}
          </h2>
          <p className="section-intro">{profile.intro}</p>
        </header>

        <div className="profile__grid">
          <div className="id-card" role="group" aria-label={profile.cardAria} data-reveal>
            <div className="id-card__top">
              <span>{profile.cardLabel}</span>
              <span>
                {profile.cardIdLabel} {site.fileId}
              </span>
            </div>

            <div className="id-card__monogram" aria-hidden="true">
              <span className="id-card__initials">{site.initials}</span>
              <span className="id-card__number">027</span>
            </div>

            <div className="id-card__body">
              <p className="id-card__role">
                {profile.cardRole} · {profile.cardFocus}
              </p>
              <p className="id-card__name">{site.name}</p>
              <p className="id-card__status">
                <span className="status-dot status-dot--dark" aria-hidden="true" />
                {profile.cardStatus} — {profile.availability}
              </p>
            </div>

            <div className="id-card__foot">
              <span className="id-card__barcode" aria-hidden="true" />
              <span className="id-card__place">
                <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
                {profile.place}
              </span>
            </div>
          </div>

          <div className="profile__content">
            <div className="profile__summary" data-reveal>
              {profile.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="profile__details" data-reveal>
              {profile.details.map((detail) => (
                <div className="profile__row" key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>

            <div className="profile__live" data-reveal>
              <div className="profile__clock">
                <span className="profile__clock-label">
                  {profile.clockLabel} · {site.timezoneLabel}
                </span>
                <time className="profile__clock-time" dateTime={time.replace(/:/g, "")}>
                  {time}
                </time>
                <span className="profile__clock-day">{day}</span>
              </div>
              <div className="profile__window">
                <span className="signal-dot" aria-hidden="true" />
                <p>
                  <strong>{profile.replyTitle}</strong>
                  {profile.replyBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
