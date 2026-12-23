const nodes = [
  { id: "edge", x: 64, y: 170, label: "JKT-EDGE-01", sub: "AS 64512" },
  { id: "sin", x: 286, y: 84, label: "SIN-POP-02", sub: "AS 64512" },
  { id: "fra", x: 512, y: 150, label: "FRA-TRANSIT", sub: "AS 1299" },
  { id: "dc", x: 430, y: 394, label: "DC-CORE-01", sub: "EVPN leaf" },
  { id: "br", x: 148, y: 422, label: "BRANCH-14", sub: "SD-WAN" },
  { id: "fw", x: 318, y: 262, label: "FW-HA", sub: "active / standby" },
];

const links: [string, string][] = [
  ["edge", "sin"],
  ["sin", "fra"],
  ["fra", "dc"],
  ["dc", "fw"],
  ["fw", "edge"],
  ["edge", "dc"],
  ["edge", "br"],
  ["br", "fw"],
  ["sin", "fw"],
  ["sin", "dc"],
  ["fw", "fra"],
  ["br", "dc"],
];

const hotPath = "M64 170 L180 82 L308 160 L510 76";
const returnPath = "M510 76 L430 394 L218 260 L64 170";

function byId(id: string) {
  return nodes.find((node) => node.id === id)!;
}

export function RoutingPlane() {
  return (
    <div className="route-scene" aria-hidden="true">
      <div className="route-stage">
        <div className="route-plane route-plane--floor">
          <svg viewBox="0 0 600 600" focusable="false">
            <defs>
              <pattern id="rp-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M36 0H0V36" fill="none" stroke="currentColor" strokeOpacity="0.28" />
              </pattern>
            </defs>
            <rect
              x="24"
              y="24"
              width="552"
              height="552"
              fill="url(#rp-grid)"
              stroke="currentColor"
              strokeOpacity="0.32"
            />
            <circle cx="300" cy="300" r="236" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 7" />
            <circle cx="300" cy="300" r="136" fill="none" stroke="currentColor" strokeOpacity="0.18" />
            <path d="M300 8V42M300 558V592M8 300H42M558 300H592" stroke="currentColor" strokeOpacity="0.45" />
            <path d="M24 72V24H72M528 24H576V72M576 528V576H528M72 576H24V528" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="route-plane route-plane--links">
          <svg viewBox="0 0 600 600" focusable="false">
            <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="6" strokeLinecap="round">
              {links.map(([from, to]) => {
                const a = byId(from);
                const b = byId(to);
                return <line key={`${from}-${to}-halo`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
              })}
            </g>
            <g stroke="currentColor" strokeOpacity="0.66" strokeWidth="1.35" strokeLinecap="round">
              {links.map(([from, to]) => {
                const a = byId(from);
                const b = byId(to);
                return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
              })}
            </g>
            <path d={hotPath} fill="none" stroke="#F2F2F0" strokeWidth="2.4" strokeLinejoin="round" />
            <path d={returnPath} fill="none" stroke="#F2F2F0" strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="5 7" strokeLinejoin="round" />

            <circle className="route-packet route-packet--a" r="6">
              <animateMotion dur="4.8s" repeatCount="indefinite" path={hotPath} />
            </circle>
            <circle className="route-packet route-packet--b" r="4">
              <animateMotion dur="6.2s" begin="-2.1s" repeatCount="indefinite" path={returnPath} />
            </circle>
            <circle className="route-packet route-packet--c" r="3.5">
              <animateMotion dur="5.4s" begin="-1.2s" repeatCount="indefinite" path="M64 170 L218 260 L446 276 L534 182" />
            </circle>
          </svg>
        </div>

        <div className="route-plane route-plane--nodes">
          <svg viewBox="0 0 600 600" focusable="false">
            {nodes.map((node, index) => {
              const hot = node.id === "edge" || node.id === "fw" || node.id === "core" || node.id === "dc" || node.id === "sin" || node.id === "fra";
              return (
                <g key={node.id} className={`route-node ${hot ? "is-hot" : ""}`}>
                  <circle cx={node.x} cy={node.y} r="22" className="route-node__halo" />
                  <circle cx={node.x} cy={node.y} r="13" className="route-node__disc" />
                  <rect
                    x={node.x - 4.5}
                    y={node.y - 4.5}
                    width="9"
                    height="9"
                    transform={`rotate(45 ${node.x} ${node.y})`}
                    className="route-node__core"
                  />
                  <text x={node.x} y={node.y + 31} textAnchor="middle" className="route-node__label">
                    {node.label}
                  </text>
                  <text x={node.x} y={node.y + 42} textAnchor="middle" className="route-node__sub">
                    {node.sub}
                  </text>
                  <text x={node.x - 24} y={node.y - 14} className="route-node__id">
                    N{String(index + 1).padStart(2, "0")}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="route-chip route-chip--path">
        <span className="route-chip__k">PATH TRACE</span>
        <strong>JKT → FRA</strong>
        <span className="route-chip__meta">
          <i aria-hidden="true" />4 HOPS · 18 MS · 0% LOSS
        </span>
      </div>

      <div className="route-chip route-chip--uptime">
        <span className="route-chip__k">UPTIME / 90D</span>
        <strong>99.995%</strong>
        <svg className="route-chip__spark" viewBox="0 0 132 30" focusable="false">
          <path d="M2 24 L18 22 L32 23 L46 18 L60 20 L74 12 L88 15 L102 8 L118 10 L130 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="130" cy="4" r="3" fill="currentColor" />
        </svg>
      </div>

      <div className="route-caption">
        <span>TOPOLOGY 01</span>
        <span>6 POPS · 32 NODES</span>
      </div>
    </div>
  );
}
