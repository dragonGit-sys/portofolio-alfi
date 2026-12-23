"use client";

import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function RecordSection() {
  const { c } = useI18n();
  const record = c.record;
  return (
    <section id="record" className="section record" aria-labelledby="record-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">{record.eyebrow}</p>
          <h2 id="record-title" className="section-title">
            {record.title.before}
            <em>{record.title.em}</em>
            {record.title.after ?? ""}
          </h2>
          <p className="section-intro">{record.intro}</p>
        </header>

        <div className="record__layout">
          <div className="record__experience" data-reveal>
            <p className="record__label">{record.experienceLabel}</p>
            <ol className="record__timeline">
              {record.timeline.map((item) => (
                <li className="record__item" key={item.period}>
                  <span className="record__period">{item.period}</span>
                  <div className="record__body">
                    <strong className="record__role">{item.role}</strong>
                    <span className="record__place">{item.place}</span>
                    <ul className="record__points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="record__side">
            <div className="credential-card" data-reveal>
              <p className="credential-card__label">
                <GraduationCap size={15} strokeWidth={1.75} aria-hidden="true" />
                {record.educationLabel}
              </p>
              {record.education.map((item) => (
                <div className="credential-item" key={item.degree}>
                  <strong>{item.degree}</strong>
                  <span>{item.school}</span>
                  <span>
                    {item.detail} · {item.period}
                  </span>
                </div>
              ))}
            </div>

            <div className="credential-card" data-reveal>
              <p className="credential-card__label">
                <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />
                {record.certificationsLabel}
              </p>
              {record.certifications.map((item) => (
                <div className="credential-item" key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.issuer}</span>
                  <span>{item.detail}</span>
                </div>
              ))}
            </div>

            <div className="credential-card" data-reveal>
              <p className="credential-card__label">
                <Award size={15} strokeWidth={1.75} aria-hidden="true" />
                {record.awardsLabel}
              </p>
              {record.awards.map((item) => (
                <div className="credential-item" key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
