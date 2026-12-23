"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { useI18n } from "@/lib/i18n";

type TelemetryData = {
  source: string;
  window: string;
  uptime: string;
  p95: string;
  openP1: string;
  region: string;
  updatedAt: string;
  sample: boolean;
};

type Status = "loading" | "ready" | "error";

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function TelemetryBar() {
  const { c } = useI18n();
  const t = c.telemetry;
  const [status, setStatus] = useState<Status>("loading");
  const [data, setData] = useState<TelemetryData | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    setStatus("loading");

    fetch("/api/telemetry", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Telemetry request failed with ${response.status}`);
        return (await response.json()) as TelemetryData;
      })
      .then((payload) => {
        if (!alive) return;
        setData(payload);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (!alive || (error instanceof DOMException && error.name === "AbortError")) return;
        setStatus("error");
      });

    return () => {
      alive = false;
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return (
    <div
      className={`telemetry telemetry--${status}`}
      role="group"
      aria-label={t.groupAria}
      aria-live="polite"
      aria-busy={status === "loading"}
    >
      <div className="telemetry__label">
        <span className="telemetry__title">
          <span className={`signal-dot ${status === "error" ? "is-error" : ""}`} aria-hidden="true" />
          {t.title}
        </span>
        {status === "ready" && data ? (
          <span className="telemetry__sub">
            {data.source} · {t.window}
          </span>
        ) : (
          <span className="telemetry__sub">{t.sampleLabel}</span>
        )}
      </div>

      {status === "loading" && (
        <div className="telemetry__cells" aria-label={t.loadingAria}>
          {t.loadingLabels.map((label) => (
            <div className="telemetry__cell" key={label}>
              <span className="telemetry__k">{label}</span>
              <span className="skeleton skeleton--value" aria-hidden="true" />
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="telemetry__error">
          <TriangleAlert size={17} strokeWidth={1.75} aria-hidden="true" />
          <span>{t.error}</span>
          <button type="button" className="btn btn--tiny btn--outline" onClick={retry}>
            <RefreshCw size={14} strokeWidth={1.75} aria-hidden="true" />
            {t.retry}
          </button>
        </div>
      )}

      {status === "ready" && data && (
        <div className="telemetry__cells">
          <div className="telemetry__cell">
            <span className="telemetry__k">{t.labels.uptime}</span>
            <span className="telemetry__v">{data.uptime}</span>
          </div>
          <div className="telemetry__cell">
            <span className="telemetry__k">{t.labels.p95}</span>
            <span className="telemetry__v">{data.p95}</span>
          </div>
          <div className="telemetry__cell">
            <span className="telemetry__k">{t.labels.openP1}</span>
            <span className="telemetry__v">
              {data.openP1}
              <span className="telemetry__ok">{t.allClear}</span>
            </span>
          </div>
          <div className="telemetry__cell telemetry__cell--sync">
            <span className="telemetry__k">{t.labels.synced}</span>
            <span className="telemetry__v telemetry__v--small">
              {timeFormatter.format(new Date(data.updatedAt))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
