/**
 * GUIDE-01 — the little rail-walking robot.
 * Pure SVG sprite; all motion (walk bob, climb, jet flames, blink) is driven
 * by CSS from the parent's data-mode attribute.
 */
export function RobotSprite() {
  return (
    <svg className="robot-sprite" viewBox="0 0 150 200" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="robot-shell" x1="0.18" y1="0" x2="0.86" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#efefec" />
          <stop offset="1" stopColor="#c9c9c4" />
        </linearGradient>
        <linearGradient id="robot-head" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.62" stopColor="#f1f1ee" />
          <stop offset="1" stopColor="#cfcfca" />
        </linearGradient>
        <radialGradient id="robot-lens" cx="0.34" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#3d3d3b" />
          <stop offset="0.45" stopColor="#161616" />
          <stop offset="1" stopColor="#020202" />
        </radialGradient>
        <linearGradient id="robot-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2c2a" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id="robot-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f2f0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#f2f2f0" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* floor contact shadow */}
      <ellipse className="robot-sprite__shadow" cx="75" cy="193" rx="38" ry="6.5" fill="rgba(0,0,0,0.55)" />

      {/* jetpack flames (behind body, shown only in jet/guide mode) */}
      <g className="robot-sprite__jet">
        <g className="robot-jet-flame robot-jet-flame--a">
          <path d="M47 166 L61 166 L54 200 Z" fill="url(#robot-flame)" />
          <path d="M50 166 L58 166 L54 186 Z" fill="#ffffff" opacity="0.92" />
        </g>
        <g className="robot-jet-flame robot-jet-flame--b">
          <path d="M89 166 L103 166 L96 200 Z" fill="url(#robot-flame)" />
          <path d="M92 166 L100 166 L96 186 Z" fill="#ffffff" opacity="0.92" />
        </g>
      </g>

      {/* legs & feet */}
      <g className="robot-sprite__legs">
        <g className="robot-leg robot-leg--left">
          <rect x="53" y="168" width="9" height="20" rx="4.5" fill="#141414" />
          <rect x="46" y="184" width="23" height="9" rx="4.5" fill="#e9e9e6" />
          <rect x="46" y="190" width="23" height="3.5" rx="1.75" fill="#0b0b0b" />
        </g>
        <g className="robot-leg robot-leg--right">
          <rect x="88" y="168" width="9" height="20" rx="4.5" fill="#141414" />
          <rect x="81" y="184" width="23" height="9" rx="4.5" fill="#e9e9e6" />
          <rect x="81" y="190" width="23" height="3.5" rx="1.75" fill="#0b0b0b" />
        </g>
      </g>

      {/* arms */}
      <g className="robot-sprite__arms">
        <g className="robot-arm robot-arm--left">
          <rect x="20" y="124" width="10" height="30" rx="5" fill="#e4e4e1" />
          <circle cx="25" cy="156" r="6.5" fill="#101010" />
          <circle cx="25" cy="156" r="2.4" fill="#8f8f8b" />
        </g>
        <g className="robot-arm robot-arm--right">
          <rect x="120" y="124" width="10" height="30" rx="5" fill="#e4e4e1" />
          <circle cx="125" cy="156" r="6.5" fill="#101010" />
          <circle cx="125" cy="156" r="2.4" fill="#8f8f8b" />
        </g>
      </g>

      {/* torso */}
      <g className="robot-sprite__body">
        <rect x="35" y="102" width="80" height="76" rx="30" fill="url(#robot-shell)" />
        <path d="M35 148 H115" stroke="rgba(11,11,11,0.16)" strokeWidth="2" />
        <rect x="41" y="160" width="68" height="17" rx="8.5" fill="url(#robot-metal)" />
        <rect x="55" y="112" width="40" height="5" rx="2.5" fill="rgba(11,11,11,0.16)" />
        <circle className="robot-sprite__led" cx="102" cy="114.5" r="3.4" fill="#0b0b0b" />
        <circle cx="102" cy="114.5" r="1.5" fill="#f2f2f0" opacity="0.85" />
      </g>

      {/* head */}
      <g className="robot-sprite__head">
        {/* antennas */}
        <g className="robot-antennas">
          <line x1="55" y1="52" x2="45" y2="16" stroke="#d8d8d4" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M49 36 L58 33 L48 30 L57 27 L47 24"
            fill="none"
            stroke="#c6c6c2"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="45" cy="14" r="4" fill="#f6f6f4" />
          <line x1="95" y1="52" x2="105" y2="16" stroke="#d8d8d4" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M101 36 L92 33 L102 30 L93 27 L103 24"
            fill="none"
            stroke="#c6c6c2"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="105" cy="14" r="4" fill="#f6f6f4" />
        </g>

        {/* side caps */}
        <circle cx="29" cy="78" r="8.5" fill="#e6e6e3" />
        <circle cx="121" cy="78" r="8.5" fill="#e6e6e3" />
        <circle cx="29" cy="78" r="3.6" fill="#101010" />
        <circle cx="121" cy="78" r="3.6" fill="#101010" />

        <rect x="30" y="44" width="90" height="60" rx="24" fill="url(#robot-head)" />
        <path d="M38 52 Q75 42 112 52" stroke="rgba(255,255,255,0.85)" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* goggle bridge */}
        <rect x="66" y="72" width="20" height="9" rx="4.5" fill="#0b0b0b" />

        {/* left goggle */}
        <g className="robot-goggle robot-goggle--left">
          <circle cx="54" cy="76.5" r="18.5" fill="#0b0b0b" />
          <circle cx="54" cy="76.5" r="14.5" fill="url(#robot-lens)" />
          <circle cx="54" cy="76.5" r="14.5" fill="none" stroke="rgba(242,242,240,0.22)" strokeWidth="1.4" />
          <circle cx="48.5" cy="70.5" r="4.2" fill="#f2f2f0" opacity="0.92" />
          <circle cx="59" cy="83" r="1.9" fill="#f2f2f0" opacity="0.4" />
          <rect className="robot-lid" x="38" y="61" width="32" height="31" rx="8" fill="#efefec" />
        </g>

        {/* right goggle */}
        <g className="robot-goggle robot-goggle--right">
          <circle cx="97" cy="76.5" r="17" fill="#0b0b0b" />
          <circle cx="97" cy="76.5" r="13" fill="url(#robot-lens)" />
          <circle cx="97" cy="76.5" r="13" fill="none" stroke="rgba(242,242,240,0.22)" strokeWidth="1.4" />
          <circle cx="92" cy="70.5" r="3.8" fill="#f2f2f0" opacity="0.92" />
          <circle cx="101.5" cy="82.5" r="1.7" fill="#f2f2f0" opacity="0.4" />
          <rect className="robot-lid" x="82" y="61" width="30" height="31" rx="8" fill="#efefec" />
        </g>
      </g>
    </svg>
  );
}
