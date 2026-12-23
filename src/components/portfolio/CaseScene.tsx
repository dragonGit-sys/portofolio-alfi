import type { CSSProperties } from "react";
import type { ProjectFlowStep, ProjectScene } from "@/fixtures/profile";

type CaseSceneProps = {
  scene: ProjectScene;
  step: number;
  steps: ProjectFlowStep[];
  room: string;
};

const pad = (value: number) => String(value).padStart(2, "0");
const isLit = (step: number, targets: number[]) => targets.includes(step);

function NetworkRoom({ step }: { step: number }) {
  return (
    <div className="scene-net">
      <svg className="scene-net__links" viewBox="0 0 800 460" preserveAspectRatio="none" aria-hidden="true">
        <path className="scene-net__link" d="M148 352 C218 352 250 282 330 282" />
        <path className="scene-net__link" d="M148 386 C238 386 262 318 330 306" />
        <path className="scene-net__link" d="M470 278 L592 238" />
        <path className="scene-net__link" d="M592 238 C646 190 662 142 688 118" />
        <circle className="scene-net__packet" r="4.5">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M148 352 C218 352 250 282 330 282" />
        </circle>
        <circle className="scene-net__packet scene-net__packet--b" r="4.5">
          <animateMotion dur="3.2s" repeatCount="indefinite" path="M330 282 C400 280 430 264 470 278" />
        </circle>
        <circle className="scene-net__packet scene-net__packet--c" r="4.5">
          <animateMotion dur="3.8s" repeatCount="indefinite" path="M592 238 C646 190 662 142 688 118" />
        </circle>
        <circle className="scene-net__packet scene-net__packet--return" r="3.5">
          <animateMotion dur="4.2s" repeatCount="indefinite" path="M688 118 C600 130 540 202 470 278" />
        </circle>
      </svg>

      <div className="scene-net__frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className={`net-box net-box--wan ${isLit(step, [0, 4, 5]) ? "is-on" : ""}`}>
        <span className="net-box__led" />
        <strong>WAN</strong>
        <small>uplink</small>
      </div>

      <div className={`net-box net-box--router ${isLit(step, [0, 3, 4, 5]) ? "is-on" : ""}`}>
        <div className="net-box__top">
          <span className="net-box__led" />
          <strong>RT-GATEWAY</strong>
        </div>
        <div className="net-box__ports">
          {Array.from({ length: 6 }).map((_, index) => (
            <i key={index} className={index < 4 ? "is-blinking" : ""} />
          ))}
        </div>
        <small>{isLit(step, [4]) ? "NAT ACTIVE" : "ROUTE TABLE"}</small>
      </div>

      <div className="scene-net__rack" aria-hidden="true">
        <span className="scene-net__rack-unit">
          <i />
          <i />
          <i />
        </span>
        <span className="scene-net__rack-unit">
          <i />
          <i />
        </span>
        <span className="scene-net__rack-unit">
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className={`net-box net-box--switch ${isLit(step, [0, 1, 2, 3, 4, 5]) ? "is-on" : ""}`}>
        <div className="net-box__top">
          <span className="net-box__led" />
          <strong>SW-CORE</strong>
        </div>
        <div className="net-box__ports">
          {Array.from({ length: 12 }).map((_, index) => (
            <i key={index} className={index % 3 === 0 ? "is-blinking" : ""} />
          ))}
        </div>
        <small>{isLit(step, [2]) ? "VLAN A / B / C" : "802.1Q TRUNK"}</small>
      </div>

      <div className="scene-net__clients">
        {["VLAN-A", "VLAN-B", "VLAN-C"].map((label, index) => (
          <span
            key={label}
            className={`net-client ${isLit(step, [0, 1, 5]) || (step === 2 && index === 0) ? "is-on" : ""}`}
          >
            <i />
            {label}
          </span>
        ))}
      </div>

      <div className="scene-net__note">
        <span>00 / PLAN</span>
        <b>{step === 0 ? "segments" : step === 1 ? "patch + mount" : step === 2 ? "VLAN tags" : step === 3 ? "route" : step === 4 ? "NAT" : "verify"}</b>
      </div>
    </div>
  );
}

function ServerRoom({ step }: { step: number }) {
  const services = [
    { label: "UBUNTU", active: step >= 0, lit: step === 0 || step === 5 },
    { label: "WEB", active: step >= 2, lit: step === 2 || step === 4 || step === 5 },
    { label: "MYSQL", active: step >= 3, lit: step === 3 || step === 4 || step === 5 },
    { label: "BACKUP", active: step >= 5, lit: step === 1 || step === 5 },
  ];
  const prompt = [
    "apt update && apt upgrade",
    "lsblk / df -h",
    "nginx -t && systemctl reload",
    "mysql -u app -p",
    "systemctl status web db",
    "reboot && uptime",
  ];

  return (
    <div className="scene-srv">
      <div className="scene-srv__aisle" aria-hidden="true">
        <span className="scene-srv__column scene-srv__column--l1" />
        <span className="scene-srv__column scene-srv__column--r1" />
        <span className="scene-srv__column scene-srv__column--l2" />
        <span className="scene-srv__column scene-srv__column--r2" />
        <span className="scene-srv__floorline" />
      </div>

      <div className={`srv-rack ${step >= 0 ? "is-on" : ""}`}>
        <div className="srv-rack__cap">
          <span className="net-box__led" />
          <strong>RACK-02 / UBUNTU-SRV</strong>
          <em>{step === 5 ? "UP 00:01" : "UP 41D"}</em>
        </div>
        <div className="srv-rack__body">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className={`srv-unit ${
                (index === 1 && step >= 1) ||
                (index === 2 && step >= 2) ||
                (index === 3 && step >= 3) ||
                (index === 4 && step >= 4) ||
                (index === 5 && step >= 5)
                  ? "is-lit"
                  : ""
              }`}
            >
              <span className="srv-unit__bay" />
              <span className="srv-unit__bay" />
              <span className="srv-unit__bay" />
              <span className="srv-unit__bay" />
              <span className="srv-unit__bay" />
              <span className="srv-unit__bay srv-unit__bay--wide" />
              <i className="srv-unit__led" />
              <i className="srv-unit__led srv-unit__led--alt" />
            </div>
          ))}
        </div>
        <div className="srv-rack__fan" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="srv-terminal">
        <div className="srv-terminal__bar">
          <span />
          <span />
          <span />
          <strong>ssh root@ubuntu-srv</strong>
        </div>
        <ul className="srv-services">
          {services.map((service) => (
            <li
              key={service.label}
              className={`${service.active ? "is-up" : ""} ${service.lit ? "is-lit" : ""}`}
            >
              <i />
              <span>{service.label}</span>
              <em>{service.active ? "● up" : "○ idle"}</em>
            </li>
          ))}
        </ul>
        <div className="srv-prompt">
          <span>root@ubuntu-srv:~$</span>
          <b>{prompt[step] ?? prompt[0]}</b>
          <i className="srv-caret" />
        </div>
      </div>

      <div className="scene-srv__label">
        <span>02 / SERVICE CHAIN</span>
        <b>{step === 0 ? "base OS" : step === 1 ? "storage layout" : step === 2 ? "web root" : step === 3 ? "schema" : step === 4 ? "app ↔ db" : "reboot test"}</b>
      </div>
    </div>
  );
}

function DatabaseRoom({ step }: { step: number }) {
  return (
    <div className="scene-db">
      <div className={`db-node db-node--legacy ${isLit(step, [0, 1]) ? "is-on" : ""}`}>
        <div className="db-node__head">
          <span className="db-node__dot" />
          <strong>LEGACY</strong>
          <small>site DB</small>
        </div>
        <div className="db-node__rows" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, index) => (
            <span key={index} style={{ width: `${64 + ((index * 17) % 34)}%` }} />
          ))}
        </div>
      </div>

      <svg className="scene-db__paths" viewBox="0 0 800 460" preserveAspectRatio="none" aria-hidden="true">
        <path className="scene-db__path" d="M250 208 C320 208 322 196 390 196" />
        <path className="scene-db__path" d="M486 196 C548 196 554 142 612 142" />
        <path className="scene-db__path scene-db__path--soft" d="M612 232 C556 268 548 318 470 330" />
        {Array.from({ length: 5 }).map((_, index) => (
          <rect key={index} className="scene-db__row" width="12" height="4" rx="1">
            <animateMotion
              dur={`${2.4 + index * 0.35}s`}
              begin={`${index * 0.4}s`}
              repeatCount="indefinite"
              path="M250 208 C320 208 322 196 390 196"
            />
          </rect>
        ))}
        {Array.from({ length: 3 }).map((_, index) => (
          <rect key={`b-${index}`} className="scene-db__row scene-db__row--alt" width="10" height="4" rx="1">
            <animateMotion
              dur={`${3 + index * 0.4}s`}
              begin={`${index * 0.5}s`}
              repeatCount="indefinite"
              path="M486 196 C548 196 554 142 612 142"
            />
          </rect>
        ))}
      </svg>

      <div className={`db-node db-node--mysql ${isLit(step, [1, 2, 3]) ? "is-on" : ""}`}>
        <div className="db-node__head">
          <span className="db-node__dot" />
          <strong>MYSQL</strong>
          <small>migrated</small>
        </div>
        <div className="db-node__rows" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, index) => (
            <span key={index} style={{ width: `${58 + ((index * 13) % 38)}%` }} />
          ))}
        </div>
      </div>

      <div className={`db-node db-node--pg ${isLit(step, [2, 3, 4]) ? "is-on" : ""}`}>
        <div className="db-node__head">
          <span className="db-node__dot" />
          <strong>POSTGRESQL</strong>
          <small>{step === 4 ? "restore verified" : "backup routine"}</small>
        </div>
        <div className="db-node__rows" aria-hidden="true">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} style={{ width: `${66 + ((index * 11) % 28)}%` }} />
          ))}
        </div>
        <div className="db-node__tape" aria-hidden="true">
          <i />
        </div>
      </div>

      <div className={`db-node db-node--employee ${isLit(step, [5]) ? "is-on" : ""}`}>
        <div className="db-node__head">
          <span className="db-node__dot" />
          <strong>EMPLOYEE</strong>
          <small>new schema</small>
        </div>
        <div className="db-employee" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="scene-db__label">
        <span>03 / DATA ROUTE</span>
        <b>{step === 0 ? "read legacy" : step === 1 ? "map fields" : step === 2 ? "batch import" : step === 3 ? "reconcile" : step === 4 ? "restore test" : "design schema"}</b>
      </div>
    </div>
  );
}

function CctvRoom({ step }: { step: number }) {
  const feeds = [
    { label: "CAM 01 · GATE", tone: "gate" },
    { label: "CAM 02 · FORECOURT", tone: "yard" },
    { label: "CAM 03 · OFFICE", tone: "office" },
    { label: "CAM 04 · SERVER", tone: "server" },
  ];
  return (
    <div className="scene-cctv">
      <div className={`cctv-wall ${isLit(step, [2, 3, 4, 5]) ? "is-on" : ""}`}>
        <div className="cctv-wall__cap">
          <span className="net-box__led" />
          <strong>MONITORING WALL</strong>
          <em>4 FEEDS</em>
        </div>
        <div className="cctv-wall__grid">
          {feeds.map((feed, index) => (
            <div
              key={feed.label}
              className={`cctv-feed cctv-feed--${feed.tone} ${
                (index === 3 && step === 4) || (step === 2 && index !== 3) || step === 5 ? "is-live" : ""
              }`}
            >
              <span className="cctv-feed__scan" />
              <span className="cctv-feed__rec">● REC</span>
              <span className="cctv-feed__label">{feed.label}</span>
              <span className="cctv-feed__shape cctv-feed__shape--a" />
              <span className="cctv-feed__shape cctv-feed__shape--b" />
            </div>
          ))}
        </div>
      </div>

      <div className="scene-cctv__wire scene-cctv__wire--a" aria-hidden="true" />
      <div className="scene-cctv__wire scene-cctv__wire--b" aria-hidden="true" />

      <div className={`cctv-node cctv-node--camera ${isLit(step, [0, 2, 5]) ? "is-on" : ""}`}>
        <span className="cctv-cam" aria-hidden="true">
          <i />
        </span>
        <strong>CAM</strong>
        <small>field</small>
      </div>

      <div className={`cctv-node cctv-node--jb ${isLit(step, [1, 2, 5]) ? "is-on" : ""}`}>
        <span className="cctv-node__led" />
        <strong>JB-01</strong>
        <small>junction</small>
      </div>

      <div className={`cctv-node cctv-node--display ${isLit(step, [3, 4, 5]) ? "is-on" : ""}`}>
        <span className="cctv-node__screen" aria-hidden="true" />
        <strong>DISPLAY</strong>
        <small>ops desk</small>
      </div>

      <div className={`cctv-node cctv-node--nvr ${isLit(step, [4, 5]) ? "is-on" : ""}`}>
        <div className="cctv-node__bays" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <strong>NVR / SERVER ROOM</strong>
        <small>24/7 record</small>
      </div>

      <div className="scene-cctv__hud">
        <span>{isLit(step, [0, 1, 2, 3, 4, 5]) ? "05 / CAM → JB → DISPLAY → NVR" : "SURVEY"}</span>
        <b>{step === 0 ? "walk + aim" : step === 1 ? "pull cable" : step === 2 ? "mount lens" : step === 3 ? "ops display" : step === 4 ? "record link" : "handover"}</b>
      </div>
    </div>
  );
}

function AuditRoom({ step }: { step: number }) {
  const needle = (step - 2) * 14 + 8;
  return (
    <div className="scene-audit">
      <div className="audit-floor" aria-hidden="true" />
      <div className={`audit-pump ${isLit(step, [0, 3, 5]) ? "is-on" : ""}`}>
        <div className="audit-pump__screen">
          <span>SPBU</span>
          <b>{step === 3 ? "FILL" : "IDLE"}</b>
        </div>
        <div className="audit-pump__hose" aria-hidden="true" />
        <small>FUEL PUMP</small>
      </div>

      <div className={`audit-atg ${isLit(step, [0, 3, 4, 5]) ? "is-on" : ""}`}>
        <div className="audit-atg__dial">
          <span className="audit-atg__arc" aria-hidden="true" />
          <i style={{ transform: `rotate(${needle}deg)` }} aria-hidden="true" />
          <b>ATG</b>
        </div>
        <small>TANK LEVEL</small>
      </div>

      <svg className="scene-audit__paths" viewBox="0 0 800 460" preserveAspectRatio="none" aria-hidden="true">
        <path className="scene-audit__path" d="M252 300 C320 300 330 268 404 268" />
        <path className="scene-audit__path" d="M490 252 C548 252 562 218 612 218" />
        {Array.from({ length: 4 }).map((_, index) => (
          <circle key={index} className="scene-audit__packet" r="4">
            <animateMotion
              dur={`${2.6 + index * 0.4}s`}
              begin={`${index * 0.5}s`}
              repeatCount="indefinite"
              path="M252 300 C320 300 330 268 404 268"
            />
          </circle>
        ))}
      </svg>

      <div className={`audit-pos ${isLit(step, [2, 3, 4, 5]) ? "is-on" : ""}`}>
        <div className="audit-pos__screen">
          <span>POS</span>
          <b>{step === 3 ? "SALE OK" : "READY"}</b>
        </div>
        <div className="audit-pos__keys" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, index) => (
            <i key={index} />
          ))}
        </div>
        <small>KIOSK</small>
      </div>

      <div className={`audit-net ${isLit(step, [2, 4, 5]) ? "is-on" : ""}`}>
        <span className="audit-net__box">
          <i />
          SW
        </span>
        <span className="audit-net__link" aria-hidden="true" />
        <span className="audit-net__box">
          <i />
          RT
        </span>
        <small>SWITCH + ROUTER</small>
      </div>

      <div className={`audit-server ${isLit(step, [1, 4, 5]) ? "is-on" : ""}`}>
        <div className="audit-server__units" aria-hidden="true">
          <span>
            <i />
            <i />
          </span>
          <span>
            <i />
            <i />
            <i />
          </span>
          <span>
            <i />
            <i />
          </span>
        </div>
        <strong>SPBU SERVER</strong>
        <small>{step === 1 ? "health check" : "on-site"}</small>
      </div>

      <div className={`audit-report ${isLit(step, [4, 5]) ? "is-on" : ""}`}>
        <span>FIELD REPORT</span>
        <div aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <b>{step === 5 ? "HANDED OVER" : "DRAFT / 3 REGIONS"}</b>
      </div>

      <div className="scene-audit__hud">
        <span>05 / FORECOURT → POS → SERVER</span>
        <b>{step === 0 ? "Kediri · Madiun · Magetan" : step === 1 ? "server health" : step === 2 ? "link trace" : step === 3 ? "device test" : step === 4 ? "site evidence" : "report"}</b>
      </div>
    </div>
  );
}

function WebRoom({ step }: { step: number }) {
  return (
    <div className="scene-web">
      <div className={`web-browser ${isLit(step, [0, 1, 2, 3, 4, 5]) ? "is-on" : ""}`}>
        <div className="web-browser__bar">
          <span />
          <span />
          <span />
          <strong>learning.local / rekomendasi</strong>
        </div>
        <div className="web-browser__body">
          <div className="web-browser__nav" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="web-browser__main">
            <div className="web-browser__hero" aria-hidden="true">
              <span />
              <span />
            </div>
            <div className="web-cards" aria-hidden="true">
              {[0, 1, 2].map((index) => (
                <span key={index} className={step === 1 && index === 1 ? "is-lit" : ""}>
                  <i />
                  <i />
                  <i />
                </span>
              ))}
            </div>
            <div className="web-recs">
              <small>RECOMMENDED FOR YOU</small>
              {[84, 67, 51].map((width, index) => (
                <span key={width} className="web-rec">
                  <i style={{ width: `${step === 3 ? Math.max(24, width - index * 8) : width}%` }} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`web-api ${isLit(step, [2, 3, 5]) ? "is-on" : ""}`}>
        <div className="web-api__cap">
          <span className="net-box__led" />
          <strong>FASTAPI</strong>
        </div>
        <code>GET /recommend</code>
        <code>POST /feedback</code>
        <span className="web-api__pulse" aria-hidden="true" />
      </div>

      <div className={`web-graph ${isLit(step, [0, 2, 3]) ? "is-on" : ""}`} aria-hidden="true">
        <span className="web-graph__node web-graph__node--a" />
        <span className="web-graph__node web-graph__node--b" />
        <span className="web-graph__node web-graph__node--c" />
        <span className="web-graph__node web-graph__node--d" />
        <span className="web-graph__node web-graph__node--e" />
        <i className="web-graph__edge web-graph__edge--a" />
        <i className="web-graph__edge web-graph__edge--b" />
        <i className="web-graph__edge web-graph__edge--c" />
        <i className="web-graph__edge web-graph__edge--d" />
      </div>

      <div className={`web-sus ${isLit(step, [4, 5]) ? "is-on" : ""}`}>
        <div className="web-sus__ring" aria-hidden="true">
          <span>+16%</span>
        </div>
        <strong>SUS SCORE</strong>
        <small>{step === 4 ? "after iteration" : "usability test"}</small>
      </div>

      <div className={`web-sprint ${isLit(step, [3]) ? "is-on" : ""}`}>
        <span>SPRINT 01</span>
        <i aria-hidden="true" />
        <span>SPRINT 02</span>
        <i aria-hidden="true" />
        <span>SPRINT 03</span>
      </div>

      <div className={`web-poster ${isLit(step, [5]) ? "is-on" : ""}`}>
        <span>PKM-AI</span>
        <b>CENIM 2025</b>
        <small>POSTER · PAPER</small>
      </div>

      <div className="scene-web__hud">
        <span>06 / REACT → FASTAPI → SUS</span>
        <b>{step === 0 ? "learning brief" : step === 1 ? "UI screens" : step === 2 ? "API endpoints" : step === 3 ? "agile sprint" : step === 4 ? "SUS +16%" : "dissemination"}</b>
      </div>
    </div>
  );
}

export function CaseScene({ scene, step, steps, room }: CaseSceneProps) {
  const camX = 1.5 + ((step % 3) - 1) * -1.05;
  const camY = ((step % 4) - 1.5) * -1.8;
  const style = {
    "--cam-x": `${camX}deg`,
    "--cam-y": `${camY}deg`,
    "--flow-progress": `${((step + 1) / Math.max(steps.length, 1)) * 100}%`,
  } as CSSProperties;
  const active = steps[step] ?? steps[0];

  return (
    <div className={`case-scene case-scene--${scene}`} style={style} aria-hidden="true">
      <div className="case-scene__camera">
        <div className="room">
          <div className="room__ceiling" />
          <div className="room__wall" />
          <div className="room__floor" />
          {scene === "network" && <NetworkRoom step={step} />}
          {scene === "server" && <ServerRoom step={step} />}
          {scene === "database" && <DatabaseRoom step={step} />}
          {scene === "cctv" && <CctvRoom step={step} />}
          {scene === "audit" && <AuditRoom step={step} />}
          {scene === "web" && <WebRoom step={step} />}
        </div>
      </div>
      <div className="case-scene__vignette" />
      <div className="case-scene__hud case-scene__hud--top">
        <span className="case-scene__rec">
          <i />
          REC · POV
        </span>
        <span>{room}</span>
      </div>
      <div className="case-scene__hud case-scene__hud--bottom">
        <span>
          STEP {pad(step + 1)} / {pad(steps.length)}
        </span>
        <strong>{active?.signal}</strong>
      </div>
    </div>
  );
}
