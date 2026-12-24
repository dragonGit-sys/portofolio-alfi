/**
 * Portfolio data for Alfi Nur Danialin.
 * Language-neutral values (site, telemetry, lab topology) sit alongside the
 * English (en) and Indonesian (id) content dictionaries at the bottom.
 * This is a .ts file: no JSX here — [trace] markers in lab.hint are turned
 * into bold labels by the component.
 */

export type Locale = "en" | "id";

export type Metric = { value: string; label: string };

export type RichTitle = { before: string; em: string; after?: string };

export type RichLine = { text: string; em?: string };

export type NavItem = { id: string; label: string; index: string };

export type ProjectScene =
  | "network"
  | "server"
  | "database"
  | "cctv"
  | "audit"
  | "web"
  | "campus"
  | "ospf"
  | "dualwan"
  | "vpn"
  | "firewall"
  | "qos"
  | "noc";

export type BuildDeviceKind = "switch" | "fortigate" | "ap" | "router";

export type ProjectFlowStep = {
  key: string;
  short: string;
  title: string;
  detail: string;
  signal: string;
};

export type ProjectContent = {
  slug: string;
  index: string;
  title: string;
  context: string;
  period: string;
  duration: string;
  discipline: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  metrics: Metric[];
  stack: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  scene: ProjectScene;
  room: string;
  roomNote: string;
  flow: ProjectFlowStep[];
};

export type SkillLevel = "Expert" | "Advanced" | "Working";

export type SkillContent = { name: string; level: SkillLevel; score: number };

export type SkillDomainContent = {
  id: string;
  index: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  skills: SkillContent[];
};

export type LabHop = {
  node: string;
  name: string;
  ip: string;
  rtt: string;
  note: string;
};

export type LabScenarioContent = {
  id: string;
  label: string;
  from: string;
  destination: string;
  path: string[];
  hops: LabHop[];
  summary: string;
};

export type ProfileDetail = { label: string; value: string };

export type TimelineEntry = {
  period: string;
  role: string;
  place: string;
  points: string[];
};

export type EducationEntry = { degree: string; school: string; detail: string; period: string };

export type CertificationEntry = { title: string; issuer: string; detail: string };

export type AwardEntry = { title: string; detail: string };

export type PortfolioContent = {
  meta: { title: string; description: string };
  nav: NavItem[];
  navLabels: { primaryAria: string; mobileAria: string; menuAria: string; indexLabel: string };
  common: {
    skipToContent: string;
    languageLabel: string;
    brandAria: (suffix: string) => string;
    openChannel: string;
    backToTop: string;
    openMenu: string;
    closeMenu: string;
  };
  loader: {
    ariaLabel: string;
    system: string;
    kicker: string;
    heading: string;
    phases: string[];
    ready: string;
    skip: string;
    hudLeft: string;
    hudRight: string;
  };
  hero: {
    eyebrow: string;
    titleLines: RichLine[];
    body: string;
    primaryCta: string;
    secondaryCta: string;
    coords: { left: string; right: string; frame: string };
    proofAria: string;
    proof: Metric[];
  };
  marquee: { items: string[] };
  build: {
    eyebrow: string;
    scrollHint: string;
    stageAria: string;
    stageLoading: string;
    stageUnavailable: string;
    fallbackLabel: string;
    deviceOf: (current: number, total: number) => string;
    chapters: {
      device: BuildDeviceKind;
      tag: string;
      spec: string;
      text: string;
      highlight: string;
    }[];
  };
  telemetry: {
    groupAria: string;
    title: string;
    window: string;
    sampleLabel: string;
    loadingAria: string;
    loadingLabels: string[];
    error: string;
    retry: string;
    labels: { uptime: string; p95: string; openP1: string; synced: string };
    allClear: string;
  };
  work: {
    eyebrow: string;
    title: RichTitle;
    intro: string;
    tabsAria: string;
    caseFile: string;
    stockPhoto: string;
    disciplineLabel: string;
    storyLabels: { problem: string; approach: string; outcome: string };
    metricsAria: string;
    stackAria: string;
    prevAria: string;
    nextAria: string;
    media: { unavailable: (title: string) => string; text: string; retry: string };
    empty: { title: string; body: string; cta: string };
    openCase: string;
    portal: { kicker: string; title: string; body: string };
    roomUi: {
      close: string;
      prevProject: string;
      nextProject: string;
      roomPov: string;
      flowLabel: string;
      flowAria: string;
      stepsAria: string;
      stepOf: (current: number, total: number) => string;
      signalLabel: string;
      back: string;
      next: string;
      play: string;
      pause: string;
      keyboardHint: string;
      exitHint: string;
      labEyebrow: string;
      casePrefix: string;
      projectLibrary: string;
      projectCount: (count: number) => string;
      projectTabsAria: string;
      searchPlaceholder: string;
      searchClear: string;
      searchEmpty: string;
      themeLabel: string;
      themeWarm: string;
      themeMono: string;
      replay: string;
      legendPacket: string;
      legendLink: string;
      legendNode: string;
      stepStart: string;
      stepBuild: string;
      stepDone: string;
      lessonsTitle: string;
      outcomeLabel: string;
      watchOutLabel: string;
      simNote: string;
      sceneLoading: string;
      progressLabel: string;
    };
    projects: ProjectContent[];
  };
  profile: {
    eyebrow: string;
    title: RichTitle;
    intro: string;
    cardAria: string;
    cardLabel: string;
    cardIdLabel: string;
    cardRole: string;
    cardFocus: string;
    cardStatus: string;
    availability: string;
    place: string;
    summary: string[];
    details: ProfileDetail[];
    clockLabel: string;
    clockLocale: string;
    replyTitle: string;
    replyBody: string;
  };
  skills: {
    eyebrow: string;
    title: RichTitle;
    intro: string;
    tabsAria: string;
    levels: Record<SkillLevel, string>;
    levelAria: (name: string, level: string, score: number) => string;
    domains: SkillDomainContent[];
  };
  lab: {
    eyebrow: string;
    badge: string;
    title: string;
    description: string;
    destinationsAria: string;
    idle: string;
    tracing: string;
    runTrace: string;
    runAgain: string;
    outputLabel: string;
    resolving: string;
    hopCount: (revealed: number, total: number) => string;
    hint: (destination: string, from: string) => string;
    resolvingAria: string;
    topologyAria: (from: string, destination: string, path: string) => string;
    resultStrong: string;
    resultTail: string;
    scenarios: LabScenarioContent[];
  };
  about: {
    eyebrow: string;
    title: RichTitle;
    intro: string;
    bannerCaption: string;
    stockPhoto: string;
    bannerAlt: string;
    bannerUnavailable: string;
    copy: string[];
    quote: string;
    quoteCite: string;
    principlesAria: string;
    principles: { index: string; title: string; body: string }[];
  };
  record: {
    eyebrow: string;
    title: RichTitle;
    intro: string;
    experienceLabel: string;
    timeline: TimelineEntry[];
    educationLabel: string;
    education: EducationEntry[];
    certificationsLabel: string;
    certifications: CertificationEntry[];
    awardsLabel: string;
    awards: AwardEntry[];
  };
  contact: {
    eyebrow: string;
    topline: string[];
    title: RichTitle;
    body: string;
    directLine: string;
    copyLabels: { idle: string; copied: string; error: string };
    copyAria: string;
    form: {
      aria: string;
      eyebrow: string;
      range: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageHint: string;
      counter: (length: number) => string;
      errors: {
        name: string;
        email: string;
        message: (remaining: number) => string;
      };
      note: string;
      submit: string;
      subject: (name: string) => string;
      success: {
        eyebrow: string;
        title: string;
        body: string;
        from: string;
        subject: string;
        message: string;
        openDraft: string;
        edit: string;
      };
    };
    footer: { copyright: string };
  };
};

export const site = {
  name: "Alfi Nur Danialin",
  initials: "AN",
  wordmark: "AN/NET",
  fileId: "AN-027",
  email: "alfinurdanialin900@gmail.com",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB · UTC+7",
};

export const telemetry = {
  source: "CORE-01 · JKT",
  window: "90-day rolling sample",
  uptime: "99.995%",
  p95: "18 ms",
  openP1: "0",
  region: "JKT → SIN → FRA",
};

export const labNodes = [
  { id: "edge", label: "EDGE-01", sub: "Jakarta", x: 64, y: 170 },
  { id: "fw", label: "FW-HA", sub: "Zone 0/1", x: 180, y: 82 },
  { id: "core", label: "CORE-01", sub: "Core router", x: 308, y: 160 },
  { id: "dc", label: "DC-CORE", sub: "Server room", x: 510, y: 76 },
  { id: "wan", label: "WAN-EDGE", sub: "SD-WAN", x: 218, y: 260 },
  { id: "branch", label: "BRANCH-14", sub: "Surabaya", x: 446, y: 276 },
  { id: "dr", label: "DR-SITE", sub: "Batam", x: 534, y: 182 },
];

export const labLinks: [string, string][] = [
  ["edge", "fw"],
  ["fw", "core"],
  ["core", "dc"],
  ["edge", "wan"],
  ["core", "wan"],
  ["wan", "branch"],
  ["branch", "dr"],
  ["wan", "dr"],
  ["core", "dr"],
];

const en: PortfolioContent = {
  meta: {
    title: "Alfi Nur Danialin — Network & IT Infrastructure",
    description:
      "Portfolio of Alfi Nur Danialin, an informatics engineering graduate working in network and IT infrastructure: VLAN, NAT and MikroTik, Linux servers, CCTV, SPBU device audits and databases.",
  },
  nav: [
    { id: "home", label: "Home", index: "00" },
    { id: "build", label: "Build", index: "01" },
    { id: "work", label: "Work", index: "02" },
    { id: "profile", label: "Profile", index: "03" },
    { id: "skills", label: "Skills", index: "04" },
    { id: "about", label: "About", index: "05" },
    { id: "record", label: "Career", index: "06" },
    { id: "contact", label: "Contact", index: "07" },
  ],
  navLabels: {
    primaryAria: "Primary",
    mobileAria: "Mobile",
    menuAria: "Site menu",
    indexLabel: "INDEX",
  },
  common: {
    skipToContent: "Skip to content",
    languageLabel: "Language",
    brandAria: (suffix) => `${site.name} — ${suffix}`,
    openChannel: "Open channel",
    backToTop: "Back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  loader: {
    ariaLabel: "Loading portfolio",
    system: "SYSTEM BOOT",
    kicker: "Initializing network",
    heading: "Bringing links up.",
    phases: [
      "Powering the switches",
      "Mapping VLAN segments",
      "Converging routes",
      "Translating NAT",
      "Verifying end to end",
    ],
    ready: "Network online",
    skip: "Skip intro",
    hudLeft: "TOPOLOGY · LEAF–SPINE",
    hudRight: "PACKETS IN FLIGHT",
  },
  hero: {
    eyebrow: "Network & IT infrastructure — On-Site Engineer",
    titleLines: [
      { text: "Networks kept" },
      { text: "up, secure", em: "up, secure" },
      { text: "and documented." },
    ],
    body: "Portfolio of Alfi Nur Danialin — an informatics engineering graduate who configures, maintains and audits networks, servers, CCTV and field devices so operations stay connected and documented.",
    primaryCta: "Inspect the work",
    secondaryCta: "Open channel",
    coords: { left: "07.2575° S / 112.7521° E", right: "ID · WIB · UTC+7", frame: "FRAME 001 / 006" },
    proofAria: "Profile at a glance",
    proof: [
      { value: "3.64/4", label: "GPA · Informatics Engineering" },
      { value: "BNSP", label: "Junior network technician" },
      { value: "6", label: "Roles across network, IT & research" },
    ],
  },
  marquee: {
    items: ["ROUTING", "VLAN & NAT", "MIKROTIK", "CCTV & SERVERS", "FIBER OPTIC", "DATABASES"],
  },
  build: {
    eyebrow: "01 / WHAT I BUILD",
    scrollHint: "Scroll — the rack turns as the sentence lights up",
    stageAria: "Interactive 3D models of the network hardware I deploy: a switch, a FortiGate firewall, an access point and a MikroTik router",
    stageLoading: "Loading the 3D rack",
    stageUnavailable: "This device needs WebGL. The rack summary is below.",
    fallbackLabel: "HARDWARE IN THIS RACK",
    deviceOf: (current, total) =>
      `Device ${String(current).padStart(2, "0")} of ${String(total).padStart(2, "0")}`,
    chapters: [
      {
        device: "switch",
        tag: "SWITCH",
        spec: "24-port L2/L3 · VLAN segmented",
        text: "I build segmented networks — stacked switches, clean VLANs, every port patched and labelled.",
        highlight: "switches",
      },
      {
        device: "fortigate",
        tag: "FORTIGATE",
        spec: "Edge firewall · NAT & policy",
        text: "I stand a FortiGate at the edge — NAT, policy, and a firewall rule for every flow.",
        highlight: "FortiGate",
      },
      {
        device: "ap",
        tag: "ACCESS POINT",
        spec: "Wi-Fi coverage · PoE",
        text: "I hang access points where signal has to reach every room.",
        highlight: "access points",
      },
      {
        device: "router",
        tag: "MIKROTIK ROUTER",
        spec: "Routing · NAT · QoS",
        text: "I route it all through MikroTik, then document every cable so the next engineer can follow.",
        highlight: "MikroTik",
      },
    ],
  },
  telemetry: {
    groupAria: "Sample network telemetry",
    title: "Network pulse",
    window: "90-day rolling sample",
    sampleLabel: "sample telemetry",
    loadingAria: "Loading telemetry",
    loadingLabels: ["Uptime", "p95 latency", "Open P1"],
    error: "Telemetry unavailable. The portfolio still works — only this sample feed is offline.",
    retry: "Retry",
    labels: { uptime: "Uptime 90d", p95: "p95 latency", openP1: "Open P1", synced: "Synced · WIB" },
    allClear: "all clear",
  },
  work: {
    eyebrow: "02 / SELECTED WORK",
    title: { before: "Hands-on work, ", em: "documented end to end." },
    intro:
      "Thirteen case files: six hands-on builds from coursework, practice and field IT work, plus seven network lab blueprints — campus LAN, OSPF multi-site, dual ISP, IPsec VPN, DMZ firewall, QoS and NOC monitoring.",
    tabsAria: "Project list",
    caseFile: "PROJECT",
    stockPhoto: "Stock photo · illustrative",
    disciplineLabel: "Discipline",
    storyLabels: { problem: "Goal", approach: "What I did", outcome: "Result" },
    metricsAria: "Project highlights",
    stackAria: "Tools used",
    prevAria: "Previous project",
    nextAria: "Next project",
    media: {
      unavailable: (title) => `${title} — image unavailable`,
      text: "Visual unavailable. The project details continue below.",
      retry: "Retry image",
    },
    empty: {
      title: "Projects are being prepared.",
      body: "No projects are published here yet. In the meantime, tell me what you need installed, fixed or audited.",
      cta: "Open a channel",
    },
    openCase: "Enter case room",
    portal: {
      kicker: "CASE ROOM · FULL SCREEN",
      title: "The rack is open.",
      body: "Drop into the room, follow the packets and step through how each case actually ran.",
    },
    roomUi: {
      close: "Close case room",
      prevProject: "Previous case",
      nextProject: "Next case",
      roomPov: "ROOM POV",
      flowLabel: "CASE FLOW",
      flowAria: "Case flow steps",
      stepsAria: "Project case steps",
      stepOf: (current, total) =>
        `Step ${String(current).padStart(2, "0")} of ${String(total).padStart(2, "0")}`,
      signalLabel: "SIGNAL",
      back: "Back",
      next: "Next",
      play: "Play flow",
      pause: "Pause flow",
      keyboardHint: "← → change step",
      exitHint: "Esc closes the room",
      labEyebrow: "CASE LAB",
      casePrefix: "CASE",
      projectLibrary: "Case library",
      projectCount: (count) => `${count} cases`,
      projectTabsAria: "Portfolio projects",
      searchPlaceholder: "Search cases…",
      searchClear: "Clear search",
      searchEmpty: "No cases match your search.",
      themeLabel: "Case room theme",
      themeWarm: "Warm",
      themeMono: "Black & white",
      replay: "Replay",
      legendPacket: "packet",
      legendLink: "link",
      legendNode: "active stage",
      stepStart: "Problem",
      stepBuild: "Build",
      stepDone: "Verified",
      lessonsTitle: "You'll learn",
      outcomeLabel: "Outcome",
      watchOutLabel: "Watch out",
      simNote: "Simulated readout that follows the project flow.",
      sceneLoading: "Loading the lab scene",
      progressLabel: "Progress",
    },
    projects: [
      {
        slug: "network-topology",
        index: "01",
        title: "A small-scale network with proper segmentation",
        context: "Network infrastructure",
        period: "Project",
        duration: "Hands-on build",
        discipline: "Routing, VLAN & NAT",
        summary:
          "Designed and configured a small-scale network topology: hardware installation, routing configuration, VLAN segmentation and NAT for shared internet access.",
        problem:
          "Build a small-scale network where segments are separated cleanly and internet access is shared in a controlled way.",
        approach:
          "Installed the network hardware, configured routing, created VLANs for the separate segments and set up NAT so every host reaches the internet through the router.",
        outcome:
          "A working topology that routes between segments, keeps VLAN traffic apart and gives clients controlled internet access through NAT.",
        metrics: [
          { value: "VLAN", label: "Traffic segmented" },
          { value: "NAT", label: "Controlled internet access" },
          { value: "Routing", label: "Configured end to end" },
        ],
        stack: ["MikroTik", "Routing", "VLAN", "NAT"],
        image: "/stock/field-tech.jpg",
        imageAlt: "Field engineer working on fibre-optic connections at a network cabinet",
        imagePosition: "50% 45%",
        scene: "network",
        room: "Lab floor · rack, switch and patch panel",
        roomNote: "Packets leave the client, cross the switch and meet the router before NAT sends them to the WAN.",
        flow: [
          {
            key: "design",
            short: "Design",
            title: "Map segments before patching",
            detail:
              "Start from the small-network brief: list the clients, group them into separate segments and decide which device routes between them.",
            signal: "PLAN · segments mapped",
          },
          {
            key: "hardware",
            short: "Hardware",
            title: "Mount and cable the devices",
            detail:
              "Install the router, switch and access points, then patch the links that connect each segment to the distribution device.",
            signal: "L1 · devices mounted",
          },
          {
            key: "vlan",
            short: "VLAN",
            title: "Separate traffic with VLANs",
            detail:
              "Create a VLAN for each segment and assign switch ports so broadcast traffic and client groups stay apart.",
            signal: "L2 · segments isolated",
          },
          {
            key: "routing",
            short: "Routing",
            title: "Configure inter-segment routing",
            detail:
              "Bring up the router interfaces and routing so a host in one VLAN can reach another VLAN through a controlled path.",
            signal: "L3 · route table up",
          },
          {
            key: "nat",
            short: "NAT",
            title: "Share one internet path",
            detail:
              "Add NAT on the router so every private segment reaches the WAN uplink through one managed gateway.",
            signal: "NAT · WAN shared",
          },
          {
            key: "verify",
            short: "Verify",
            title: "Test every segment",
            detail:
              "Check gateway reachability, cross-VLAN routing and internet access from clients on each segment before handover.",
            signal: "TEST · segments reachable",
          },
        ],
      },
      {
        slug: "linux-server",
        index: "02",
        title: "Linux server for internal web hosting",
        context: "Systems & infrastructure",
        period: "Project",
        duration: "Hands-on build",
        discipline: "Linux · MySQL",
        summary:
          "Installed and configured an Ubuntu Linux server to host an internal web application and manage its MySQL database.",
        problem:
          "Give an internal web application a server that hosts the site and stores its data in a managed database.",
        approach:
          "Performed a basic Ubuntu server installation, configured the web hosting environment and set up MySQL database management.",
        outcome:
          "The internal web application runs from the Ubuntu server with its data managed in MySQL.",
        metrics: [
          { value: "Ubuntu", label: "Server operating system" },
          { value: "MySQL", label: "Database managed" },
          { value: "Web", label: "Internal app hosted" },
        ],
        stack: ["Ubuntu Linux", "MySQL", "Web server"],
        image: "/stock/dc-corridor.jpg",
        imageAlt: "Rows of server racks along a data-centre aisle",
        imagePosition: "50% 50%",
        scene: "server",
        room: "Server room · rack aisle 02",
        roomNote: "One Ubuntu host carries the internal web app and its MySQL data; each service is a link in the same chain.",
        flow: [
          {
            key: "provision",
            short: "Provision",
            title: "Install the Ubuntu base",
            detail:
              "Install Ubuntu Server on the host, set the machine identity and bring the network interface up before any service is added.",
            signal: "OS · Ubuntu ready",
          },
          {
            key: "layout",
            short: "Layout",
            title: "Plan storage and folders",
            detail:
              "Decide where the web root, application files and database data live so backups and permissions have clean boundaries.",
            signal: "DISK · layout planned",
          },
          {
            key: "web",
            short: "Web",
            title: "Configure the web server",
            detail:
              "Install and configure the web hosting environment, publish the internal site and confirm the host serves it on the local network.",
            signal: "HTTP · internal site",
          },
          {
            key: "mysql",
            short: "MySQL",
            title: "Prepare the database",
            detail:
              "Install MySQL, create the application database and user, then load the schema the internal web app expects.",
            signal: "DB · schema loaded",
          },
          {
            key: "join",
            short: "Connect",
            title: "Link app and database",
            detail:
              "Point the web application at MySQL, restart the services in order and follow one request from the browser to the stored record.",
            signal: "SERVICE · app online",
          },
          {
            key: "reboot",
            short: "Verify",
            title: "Reboot and re-test",
            detail:
              "Restart the host, confirm web and database services come back on their own, and check logs for errors before sign-off.",
            signal: "TEST · survives reboot",
          },
        ],
      },
      {
        slug: "database-migration",
        index: "03",
        title: "Database migration, backup and an internal employee system",
        context: "Government IT · Sidoarjo",
        period: "2023 — 2024",
        duration: "Internship",
        discipline: "PostgreSQL · MySQL",
        summary:
          "At DISKOMINFO Sidoarjo: migrated legacy site data to MySQL, set up periodic PostgreSQL backup and recovery, and designed the database for an internal employee management system.",
        problem:
          "Move legacy site data safely and give the office a dependable internal employee management system with tested backups.",
        approach:
          "Migrated and synchronised legacy data into MySQL, ran periodic PostgreSQL backups with recovery checks, and designed the PostgreSQL database for the employee management system.",
        outcome:
          "Cleaner data management, scheduled backups with a recovery procedure, and a working internal employee management database design.",
        metrics: [
          { value: "MySQL", label: "Legacy data migrated" },
          { value: "PostgreSQL", label: "Periodic backup & recovery" },
          { value: "Internal", label: "Employee management system" },
        ],
        stack: ["PostgreSQL", "MySQL", "Backup & recovery", "Data migration"],
        image: "/stock/rack-panel.jpg",
        imageAlt: "Network and server cabling wired into a patch panel",
        imagePosition: "50% 55%",
        scene: "database",
        room: "Government data room · database console",
        roomNote: "Legacy rows travel into MySQL while PostgreSQL holds the backup routine and the new employee schema.",
        flow: [
          {
            key: "inventory",
            short: "Inventory",
            title: "Read the legacy database",
            detail:
              "List the legacy site tables, columns and relationships first, so nothing silently disappears in the move.",
            signal: "AUDIT · legacy map",
          },
          {
            key: "mapping",
            short: "Map",
            title: "Pair old fields with new",
            detail:
              "Write a field-by-field mapping from the old structure to the MySQL schema, flagging type changes before export.",
            signal: "MAP · field pairs",
          },
          {
            key: "migrate",
            short: "Migrate",
            title: "Move data into MySQL",
            detail:
              "Export the legacy data in controlled batches, import it into MySQL and compare counts after each run.",
            signal: "MIGRATE · MySQL",
          },
          {
            key: "sync",
            short: "Sync",
            title: "Reconcile while the site moves",
            detail:
              "Repeat the migrate-and-check cycle so changes made during the transition are captured and mismatches are visible.",
            signal: "CHECK · mismatch list",
          },
          {
            key: "backup",
            short: "Backup",
            title: "Schedule and test recovery",
            detail:
              "Set up periodic PostgreSQL backups, then restore a copy and verify it so the routine is proven, not just scheduled.",
            signal: "RESTORE · routine tested",
          },
          {
            key: "employee",
            short: "Design",
            title: "Model the employee system",
            detail:
              "Design the PostgreSQL tables for the internal employee management system: people, roles and the records the office needs.",
            signal: "DESIGN · employee DB",
          },
        ],
      },
      {
        slug: "cctv-server-room",
        index: "04",
        title: "CCTV and server-room monitoring across site offices",
        context: "Field IT · Pertamina Patra Niaga MOR V",
        period: "2024 — 2025",
        duration: "On-site IT internship",
        discipline: "CCTV · Cabling · Server room",
        summary:
          "Installed and maintained CCTV, junction boxes and display links at Pertamina Patra Niaga MOR V, including server-room camera checks and troubleshooting in the server room.",
        problem:
          "Give site offices working camera coverage and keep the recording path from camera to server room available for daily operations.",
        approach:
          "Mapped camera positions, pulled and terminated cabling, mounted cameras and junction boxes, connected displays, and checked server-room links and records with the site IT team.",
        outcome:
          "CCTV points and server-room connections documented and working, with on-site troubleshooting routines for the IT team.",
        metrics: [
          { value: "CCTV", label: "Installed and maintained" },
          { value: "Server room", label: "Checked on site" },
          { value: "24/7", label: "Operational target" },
        ],
        stack: ["CCTV", "Junction box", "Cabling", "Display", "Server room"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Network operations desk with monitoring screens and a server rack",
        imagePosition: "50% 50%",
        scene: "cctv",
        room: "Site office · CCTV wall to server room",
        roomNote: "Follow one camera feed from the lens, through the junction box, to the recording host and the monitoring wall.",
        flow: [
          {
            key: "survey",
            short: "Survey",
            title: "Walk the site first",
            detail:
              "Visit the area, note blind spots and pick camera positions that cover the entrance, work zones and the path to the server room.",
            signal: "SURVEY · camera spots",
          },
          {
            key: "cabling",
            short: "Cabling",
            title: "Pull cable to the junction box",
            detail:
              "Route cable through the ceiling or trunking, leave service loops and terminate into the junction box with clear labels.",
            signal: "L1 · cable to JB",
          },
          {
            key: "camera",
            short: "Cameras",
            title: "Mount and aim the cameras",
            detail:
              "Fix each camera to its bracket, set the field of view and confirm the image is steady, focused and not backlit.",
            signal: "CAM · field of view",
          },
          {
            key: "display",
            short: "Display",
            title: "Connect the monitoring display",
            detail:
              "Link the camera signal to the site display and confirm the operator can read the feed from the monitoring desk.",
            signal: "VIEW · control display",
          },
          {
            key: "server",
            short: "Server room",
            title: "Check the recording path",
            detail:
              "Trace the link into the server room, confirm the host records the feed and check the rack link for loose or damaged cable.",
            signal: "LINK · server room",
          },
          {
            key: "handover",
            short: "Handover",
            title: "Label, test and document",
            detail:
              "Run a live view and playback check, label the cables and leave notes so the next shift can troubleshoot the same path.",
            signal: "OPS · documented",
          },
        ],
      },
      {
        slug: "spbu-device-audit",
        index: "05",
        title: "Digital device audit at SPBU sites across three regions",
        context: "Field IT · Kediri, Madiun, Magetan",
        period: "2024 — 2025",
        duration: "On-site IT internship",
        discipline: "Server & network checks · ATG & POS",
        summary:
          "Audited servers, switches, routers and field devices at SPBU sites in Kediri, Madiun and Magetan, covering automatic tank gauges and point-of-sale units before writing the inspection report.",
        problem:
          "Check that each SPBU site's server, network and fuel-flow devices are connected and working, with evidence the operations team can act on.",
        approach:
          "Followed an inspection route per site, tested the server and network equipment, checked ATG and POS functions, recorded findings and compiled a formal report.",
        outcome:
          "Each visited site had an inspection record covering server health, network links and field devices, ready for follow-up.",
        metrics: [
          { value: "3 regions", label: "Kediri, Madiun, Magetan" },
          { value: "ATG + POS", label: "Field devices checked" },
          { value: "Report", label: "Findings documented" },
        ],
        stack: ["Server check", "Switch & router", "ATG", "POS", "Inspection report"],
        image: "/stock/field-tech.jpg",
        imageAlt: "Field engineer working on fibre-optic connections at a network cabinet",
        imagePosition: "25% 45%",
        scene: "audit",
        room: "SPBU · forecourt to POS room",
        roomNote: "A pump reading becomes a tank level on the ATG, reaches the POS in the kiosk and is checked against the site server.",
        flow: [
          {
            key: "route",
            short: "Route",
            title: "Plan the inspection route",
            detail:
              "Group SPBU sites in Kediri, Madiun and Magetan into a route and agree the arrival window with each station before travelling.",
            signal: "ROUTE · 3 regions",
          },
          {
            key: "server",
            short: "Server",
            title: "Inspect the site server",
            detail:
              "Check the SPBU server's power, indicator state, storage and basic service health, noting anything unusual for the report.",
            signal: "SERVER · inspected",
          },
          {
            key: "network",
            short: "Network",
            title: "Trace switch and router links",
            detail:
              "Confirm the switch and router are powered and linked, check cabling and identify the path that carries device data to the server.",
            signal: "L1/L2 · link up",
          },
          {
            key: "devices",
            short: "ATG + POS",
            title: "Test the field devices",
            detail:
              "Verify the automatic tank gauge reports tank levels and the POS terminals complete a normal transaction on the station network.",
            signal: "ATG/POS · tested",
          },
          {
            key: "evidence",
            short: "Evidence",
            title: "Capture findings per site",
            detail:
              "Record the state of each device, note faults or risks on site and photograph the evidence needed for follow-up.",
            signal: "LOG · site notes",
          },
          {
            key: "report",
            short: "Report",
            title: "Write the inspection report",
            detail:
              "Compile the site records into the formal report, separate working items from open findings and hand it to the operations team.",
            signal: "REPORT · handed over",
          },
        ],
      },
      {
        slug: "learning-media-platform",
        index: "06",
        title: "Learning media platform with a recommendation model",
        context: "Research · PKM-AI · Universitas Trunojoyo Madura",
        period: "2025",
        duration: "Team research",
        discipline: "React · FastAPI · Agile Scrum",
        summary:
          "Built the learning media platform for a recommendation-system research project: a React and Tailwind interface with a FastAPI backend, developed in Agile Scrum sprints and tested with students.",
        problem:
          "Turn the recommendation model into a learning media product students can actually use, and prove the interface improves as the team iterates.",
        approach:
          "Designed the React and Tailwind interface, connected it to a FastAPI backend, ran the work in Agile Scrum sprints and measured usability with the System Usability Scale before presenting the research.",
        outcome:
          "A working learning media interface around the recommendation model, a positive SUS improvement after iteration, and research outputs shared through PKM-AI, a poster and CENIM 2025.",
        metrics: [
          { value: "+16%", label: "SUS improvement after iteration" },
          { value: "React + FastAPI", label: "Frontend and backend stack" },
          { value: "CENIM 2025", label: "Research presented" },
        ],
        stack: ["React", "Tailwind CSS", "FastAPI", "Agile Scrum", "SUS"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Network operations desk with monitoring screens and a server rack",
        imagePosition: "80% 45%",
        scene: "web",
        room: "Lab · research desk and product screen",
        roomNote: "A student opens the React interface, FastAPI serves the recommendation and the SUS score tracks each UX iteration.",
        flow: [
          {
            key: "research",
            short: "Research",
            title: "Frame the learning problem",
            detail:
              "Review the recommendation research, define who the media is for and list the study behaviours the interface must support.",
            signal: "BRIEF · user needs",
          },
          {
            key: "ui",
            short: "UI",
            title: "Design the React interface",
            detail:
              "Lay out the learning screens in React with Tailwind: course list, recommendation panel and the feedback controls students need.",
            signal: "UI · screens mapped",
          },
          {
            key: "api",
            short: "API",
            title: "Connect the FastAPI service",
            detail:
              "Expose the recommendation logic through FastAPI endpoints and wire the React client to request and display results.",
            signal: "API · endpoints live",
          },
          {
            key: "sprint",
            short: "Sprint",
            title: "Iterate in Agile Scrum",
            detail:
              "Run short sprints: review the working build with the team, pick the highest-friction screen and ship a fix in the next cycle.",
            signal: "SPRINT · review loop",
          },
          {
            key: "sus",
            short: "SUS test",
            title: "Measure usability with students",
            detail:
              "Ask test participants to complete core learning tasks, score the System Usability Scale and compare the result with the earlier round.",
            signal: "SUS · +16% after iteration",
          },
          {
            key: "publish",
            short: "Share",
            title: "Present the research outputs",
            detail:
              "Document the model and interface, produce the poster and present the work through PKM-AI and CENIM 2025.",
            signal: "PAPER · CENIM 2025",
          },
        ],
      },
      {
        slug: "campus-lan",
        index: "07",
        title: "A three-floor campus LAN with department segments",
        context: "Network lab · Blueprint",
        period: "Lab blueprint",
        duration: "Designed · not yet built",
        discipline: "VLAN · STP · Inter-VLAN routing",
        summary:
          "Blueprint for a campus LAN on a core–distribution–access topology: VLANs per department, 802.1Q trunks with EtherChannel and STP, inter-VLAN routing with DHCP relay, and ACLs enforced at the core.",
        problem:
          "One flat network lets broadcasts cross every floor, guests reach staff servers, and a single loop take the building down.",
        approach:
          "Planned VLANs and an ACL policy map first, then access switches with port security, redundant trunks to the distribution layer, SVI gateways and DHCP relay on the core, and a default route with NAT at the edge.",
        outcome:
          "A build-ready design and test plan — VLAN isolation, inter-VLAN routing, and ACL allow/deny tests including cases that must fail — ready to build in Packet Tracer.",
        metrics: [
          { value: "3", label: "VLANs: staff, lab, guest" },
          { value: "CORE-L3", label: "Inter-VLAN gateway and DHCP relay" },
          { value: "ACL", label: "Applied at the core" },
        ],
        stack: ["Cisco Packet Tracer", "VLAN", "802.1Q", "EtherChannel", "STP", "ACL"],
        image: "/stock/rack-panel.jpg",
        imageAlt: "Network and server cabling wired into a patch panel",
        imagePosition: "50% 55%",
        scene: "campus",
        room: "Campus wiring closet and core rack",
        roomNote:
          "Departments land on the access switch, trunks climb to distribution, and the core routes between VLANs before the edge reaches the ISP.",
        flow: [
          {
            key: "plan",
            short: "Plan",
            title: "Map the VLAN and ACL policy",
            detail:
              "Before any config: list departments, VLAN IDs, subnets and which segments may reach which — a policy map first.",
            signal: "PLAN · VLAN + ACL map",
          },
          {
            key: "topology",
            short: "Topology",
            title: "Wire core, distribution and access",
            detail:
              "Access switches per floor feed the distribution switch over bundled trunks; distribution uplinks redundantly to the core, and the core reaches the edge router.",
            signal: "LINK · core–dist–access",
          },
          {
            key: "vlan",
            short: "VLAN",
            title: "Split access ports and trunks",
            detail:
              "Assign access ports to one VLAN each, enable port security, and tag only the allowed VLANs on 802.1Q trunks with a non-default native VLAN.",
            signal: "L2 · 802.1Q · port-security",
          },
          {
            key: "route",
            short: "Route",
            title: "Inter-VLAN gateways and DHCP relay",
            detail:
              "Put gateways in SVIs on the core and relay DHCP requests from each subnet to the central server so every VLAN gets addresses.",
            signal: "L3 · SVI · ip helper",
          },
          {
            key: "edge",
            short: "Edge",
            title: "Default route and NAT at the edge",
            detail:
              "Give the edge router a default route to the ISP and NAT/PAT for the campus subnets — without NAT it is a design, not an internet service.",
            signal: "EDGE · default · PAT",
          },
          {
            key: "verify",
            short: "Verify",
            title: "Prove ACLs with tests that must fail",
            detail:
              "Test guest to staff on tcp/3389 (must fail), staff to server, internet reachability and VLAN isolation; record real outputs as evidence.",
            signal: "TEST · pass + negative",
          },
        ],
      },
      {
        slug: "ospf-multi-site",
        index: "08",
        title: "HQ plus three branches on multi-area OSPF",
        context: "Network lab · Blueprint",
        period: "Lab blueprint",
        duration: "Designed · not yet built",
        discipline: "OSPF · ABR · Failover",
        summary:
          "Blueprint for a headquarters and three branches: OSPF across four areas with HQ as ABR, /30 transit links, route summarization, cost-based primary and backup links, MD5 authentication and DHCP relay.",
        problem:
          "Each branch only knows static routes to HQ; when a transit link fails traffic dies instead of moving to a backup, and route tables keep growing.",
        approach:
          "Planned the /30 transit links and loopbacks first, then OSPF adjacencies in area 0 at HQ and areas 1–3 at the branches, passive interfaces on LAN ports, a default route originated to the ISP, tuned link costs with an ABR summary, MD5 authentication and DHCP relay.",
        outcome:
          "A documented plan with expected test results — adjacencies Full, summarized routes visible, primary/backup failover, and a negative test that guest traffic stays on ISP-B — ready to build in Packet Tracer or GNS3.",
        metrics: [
          { value: "4", label: "OSPF areas, HQ as ABR" },
          { value: "/16", label: "ABR summary route" },
          { value: "MD5", label: "Adjacency authentication" },
        ],
        stack: [
          "Packet Tracer / GNS3",
          "OSPF multi-area",
          "ABR",
          "Route summarization",
          "MD5 auth",
          "DHCP relay",
        ],
        image: "/stock/field-tech.jpg",
        imageAlt: "Field engineer working on fibre-optic connections at a network cabinet",
        imagePosition: "50% 45%",
        scene: "ospf",
        room: "Headquarters rack and branch WAN links",
        roomNote:
          "Branch loops enter HQ over /30 transit links; HQ summarises them toward area 0 and advertises the default route to the ISP.",
        flow: [
          {
            key: "ip-plan",
            short: "IP plan",
            title: "Lay out loopbacks and /30 links",
            detail:
              "Assign a loopback per router and a /30 for every transit link, with HQ as the ABR for each branch area, before touching OSPF.",
            signal: "PLAN · /30 links",
          },
          {
            key: "adjacency",
            short: "Peers",
            title: "Bring up OSPF neighbours",
            detail:
              "Put branch links in areas 1–3 and HQ in area 0; set passive-interface on LAN-facing ports so only transit links form adjacencies.",
            signal: "OSPF · neighbours Full",
          },
          {
            key: "default",
            short: "Default",
            title: "Originate a default route to the ISP",
            detail:
              "Give HQ a default route toward the ISP and advertise it into OSPF with default-information originate.",
            signal: "DEFAULT · advertised",
          },
          {
            key: "cost",
            short: "Cost",
            title: "Tune costs and summarise at the ABR",
            detail:
              "Set link costs so the primary link wins and the backup takes over on failure; summarise branch ranges at HQ to shrink the table.",
            signal: "METRIC · cost + summary",
          },
          {
            key: "auth",
            short: "Auth",
            title: "Lock adjacencies and relay DHCP",
            detail:
              "Add MD5 authentication between OSPF peers and ip helper addresses on each branch LAN so clients reach the HQ DHCP server.",
            signal: "SECURITY · MD5 · relay",
          },
          {
            key: "verify",
            short: "Verify",
            title: "Test failover and must-fail cases",
            detail:
              "Shut the primary link and confirm the backup carries traffic and routes return on failback; verify guest traffic stays on ISP-B.",
            signal: "TEST · failover + guest",
          },
        ],
      },
      {
        slug: "dual-isp-policy-routing",
        index: "09",
        title: "Dual ISP failover with policy routing",
        context: "Network lab · Blueprint",
        period: "Lab blueprint",
        duration: "Designed · not yet built",
        discipline: "Recursive routing · Mangle · Failover",
        summary:
          "Blueprint for a GNS3 + MikroTik router with two ISP uplinks: recursive routing to health-checked probes, mangle-based steering per client group, and automatic failover and failback.",
        problem:
          "A single ISP means one outage takes everyone offline; splitting traffic per group by hand does not survive an ISP going down.",
        approach:
          "Planned two WAN uplinks with recursive default routes checked by probes behind each ISP, mangle rules steering staff, lab and guest traffic, and firewall/route rules that move a group to the other ISP on failure and back on recovery.",
        outcome:
          "A documented plan with a test matrix: each group egresses via its assigned ISP, an ISP-A outage moves staff to ISP-B with measured loss, and failback restores the mapping — ready to build in GNS3.",
        metrics: [
          { value: "2", label: "ISP uplinks with probes" },
          { value: "3", label: "Traffic groups steered" },
          { value: "Auto", label: "Failover and failback" },
        ],
        stack: ["GNS3", "MikroTik CHR", "Recursive routing", "Mangle", "Health probes", "Firewall"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Network operations desk with monitoring screens and a server rack",
        imagePosition: "50% 50%",
        scene: "dualwan",
        room: "Head office router with dual uplinks",
        roomNote:
          "Both ISPs feed the same MikroTik; recursive routes follow health probes and mangle rules choose which uplink each group uses.",
        flow: [
          {
            key: "uplinks",
            short: "Uplinks",
            title: "Bring up both ISP links",
            detail:
              "Give each WAN its own gateway and subnet, verify each link alone, then set up recursive default routes with probes behind each ISP.",
            signal: "WAN · 2 uplinks ready",
          },
          {
            key: "groups",
            short: "Groups",
            title: "Define traffic groups and policy",
            detail:
              "List staff, lab/management and guest subnets, then write the steering policy for each group's primary and backup ISP.",
            signal: "POLICY · group to ISP",
          },
          {
            key: "steer",
            short: "Steer",
            title: "Mark and route with mangle",
            detail:
              "Mark new connections per group, route marked traffic with routing marks, and confirm each group actually leaves via its assigned ISP.",
            signal: "MANGLE · routing marks",
          },
          {
            key: "probe",
            short: "Probe",
            title: "Probe behind each ISP",
            detail:
              "Use probes beyond the ISP gateway so an upstream failure is detected, not just a dead local gateway; tie route distance to the probe result.",
            signal: "HEALTH · upstream probe",
          },
          {
            key: "failover",
            short: "Failover",
            title: "Fail over, then fail back",
            detail:
              "Kill ISP-A: staff must move to ISP-B with loss recorded, then return to ISP-A after recovery; guest traffic must stay on ISP-B.",
            signal: "FAILOVER · loss measured",
          },
          {
            key: "verify",
            short: "Verify",
            title: "Test with traceroutes and logs",
            detail:
              "Trace each group from client to internet, confirm the egress ISP before, during and after the outage, and log every result in the evidence table.",
            signal: "TEST · per-group egress",
          },
        ],
      },
      {
        slug: "site-to-site-vpn",
        index: "10",
        title: "Site-to-site IPsec VPN between HQ and a branch",
        context: "Network lab · Blueprint",
        period: "Lab blueprint",
        duration: "Designed · not yet built",
        discipline: "IPsec · IKEv2 · NAT exemption",
        summary:
          "Blueprint for an IPsec site-to-site VPN: IKE phase 1 and 2 proposals, an interesting-traffic ACL, NAT exemptions, and a routed tunnel so HQ and branch LANs reach each other privately over the internet.",
        problem:
          "The branch needs the HQ database and file server, but sending LAN traffic over the public internet in clear is not an option and a leased private line is costly.",
        approach:
          "Planned the LAN subnets and tunnel endpoints first, then IKEv2/ESP proposals, matched interesting traffic, exempted VPN traffic from NAT, and routed the remote subnet through the tunnel with keepalive.",
        outcome:
          "A documented plan with a handshake checklist: phase 1 and 2 up, SA counters rising, a ping across the tunnel, and a test that direct LAN access fails when the tunnel is down — ready to build in GNS3.",
        metrics: [
          { value: "IKEv2", label: "Phase 1 and 2 proposals" },
          { value: "ESP", label: "Encrypted tunnel between sites" },
          { value: "NAT-T", label: "UDP 4500 for NAT traversal" },
        ],
        stack: ["GNS3", "IPsec", "IKEv2", "ESP", "NAT exemption", "Cisco / MikroTik"],
        image: "/stock/dc-corridor.jpg",
        imageAlt: "Rows of server racks along a data-centre aisle",
        imagePosition: "50% 50%",
        scene: "vpn",
        room: "HQ edge and branch router over the internet",
        roomNote:
          "Branch LAN traffic is matched by an ACL, exempted from NAT and encrypted into the tunnel toward the HQ edge.",
        flow: [
          {
            key: "plan",
            short: "Plan",
            title: "Define sites, subnets and endpoints",
            detail:
              "Write down both LAN subnets, public endpoints and which hosts are allowed — the interesting-traffic ACL comes from this list.",
            signal: "PLAN · LAN + endpoints",
          },
          {
            key: "phase1",
            short: "Phase 1",
            title: "Agree IKE parameters",
            detail:
              "Match IKEv2, encryption, integrity, DH group and authentication on both edges; bring the ISAKMP SA to a quick mode.",
            signal: "IKE · QM established",
          },
          {
            key: "phase2",
            short: "Phase 2",
            title: "Build the ESP tunnel",
            detail:
              "Match transform sets, lifetimes and perfect forward secrecy, then confirm the IPsec SA is up and counters start rising.",
            signal: "IPSEC · SA up",
          },
          {
            key: "nat",
            short: "NAT",
            title: "Exempt VPN traffic from NAT",
            detail:
              "Put a deny statement before the PAT rule so traffic matching the ACL is routed into the tunnel instead of being translated.",
            signal: "NAT · bypass ACL",
          },
          {
            key: "route",
            short: "Route",
            title: "Route the remote subnet in",
            detail:
              "Route the branch subnet over the tunnel on both sides and add keepalive so the tunnel drops when a peer disappears.",
            signal: "ROUTE · remote via tunnel",
          },
          {
            key: "verify",
            short: "Verify",
            title: "Ping across, then prove isolation",
            detail:
              "Ping a HQ host from the branch and confirm encryption counters; stop the tunnel and show direct access fails as a negative test.",
            signal: "TEST · tunnel + negative",
          },
        ],
      },
      {
        slug: "firewall-dmz",
        index: "11",
        title: "Edge firewall with a segmented DMZ",
        context: "Network lab · Blueprint",
        period: "Lab blueprint",
        duration: "Designed · not yet built",
        discipline: "Zones · Stateful rules · DMZ",
        summary:
          "Blueprint for a core firewall with inside, DMZ and outside zones: default deny between zones, published servers reachable only on their real ports, and logging for blocked traffic.",
        problem:
          "Web and mail servers sit on the same flat LAN as staff PCs; one compromised server exposes the whole internal network.",
        approach:
          "Planned zones and a rule matrix first: inside to outside for user traffic, outside to DMZ only on published ports, DMZ to inside blocked, stateful return traffic allowed, with logging and default deny on every zone pair.",
        outcome:
          "A documented rule matrix and test plan — allowed web and mail access, blocked DMZ to inside and direct inside-to-DMZ admin access — ready to build in GNS3.",
        metrics: [
          { value: "3", label: "Zones: inside, DMZ, outside" },
          { value: "Default deny", label: "Between every zone pair" },
          { value: "Logged", label: "Blocked traffic is recorded" },
        ],
        stack: ["GNS3", "MikroTik CHR", "Zones", "Stateful firewall", "NAT", "Logging"],
        image: "/stock/dc-corridor.jpg",
        imageAlt: "Rows of server racks along a data-centre aisle",
        imagePosition: "50% 50%",
        scene: "firewall",
        room: "Edge firewall between LAN, DMZ and internet",
        roomNote:
          "The firewall is the only way between zones: inside users leave to the internet, the internet reaches the DMZ only on published ports, and the DMZ cannot start connections inward.",
        flow: [
          {
            key: "zones",
            short: "Zones",
            title: "Split inside, DMZ and outside",
            detail:
              "Assign each interface its zone: LAN is inside, servers are DMZ, the ISP link is outside — nothing sits in the firewall itself.",
            signal: "PLAN · 3 zones",
          },
          {
            key: "matrix",
            short: "Policy",
            title: "Write the rule matrix first",
            detail:
              "Decide allowed flows and the default deny: inside to outside allow, outside to DMZ only published ports, DMZ to inside deny, DMZ to outside deny.",
            signal: "POLICY · default deny",
          },
          {
            key: "rules",
            short: "Rules",
            title: "Apply stateful rules and NAT",
            detail:
              "Put allow rules in order, MASQUERADE/DNAT for internet access and server publishing, and log dropped packets.",
            signal: "RULE · stateful + NAT",
          },
          {
            key: "publish",
            short: "Publish",
            title: "Expose only the real ports",
            detail:
              "Forward 80/443 to the web server and mail ports to the mail server in the DMZ — nothing else inbound from outside.",
            signal: "DNAT · published ports",
          },
          {
            key: "audit",
            short: "Audit",
            title: "Test from each zone",
            detail:
              "From outside check that 80/443 work and 22/3389 fail; from the DMZ try to reach an inside host; from inside reach the internet; read the logs.",
            signal: "TEST · allow + deny",
          },
          {
            key: "harden",
            short: "Harden",
            title: "Log, review and document",
            detail:
              "Keep logging on drops, record the rules with comments, and save the export as evidence of the security policy.",
            signal: "EVIDENCE · rules + logs",
          },
        ],
      },
      {
        slug: "qos-voip-cctv-data",
        index: "12",
        title: "QoS that keeps voice and CCTV smooth under load",
        context: "Network lab · Blueprint",
        period: "Lab blueprint",
        duration: "Designed · not yet built",
        discipline: "Classification · Queueing · Measurement",
        summary:
          "Blueprint for QoS on a MikroTik router: classify VoIP, CCTV and data with mangle marks, put them into queues with priority and limits, and measure jitter, delay and bandwidth under load.",
        problem:
          "One saturated uplink makes calls choppy and CCTV streams stutter while bulk downloads take all the bandwidth.",
        approach:
          "Planned the traffic classes and bit budgets first, then marked VoIP and SIP ports, CCTV streams and bulk data, built queues with priority and ceilings, and wrote a test matrix for jitter, delay and throughput.",
        outcome:
          "A documented QoS plan and measurement table — VoIP jitter and delay before and after, CCTV continuity while a big download runs — ready to build in GNS3.",
        metrics: [
          { value: "3", label: "Classes: VoIP, CCTV, data" },
          { value: "Priority", label: "Voice ahead of data" },
          { value: "Measured", label: "Jitter, delay, throughput" },
        ],
        stack: ["GNS3", "MikroTik CHR", "Mangle", "Queues", "Priority and limits", "Test matrix"],
        image: "/stock/field-tech.jpg",
        imageAlt: "Field engineer working on fibre-optic connections at a network cabinet",
        imagePosition: "25% 45%",
        scene: "qos",
        room: "Branch uplink shared by voice, CCTV and data",
        roomNote:
          "All three traffic classes share one uplink; queue priority and limits decide who keeps their share when the link is full.",
        flow: [
          {
            key: "classes",
            short: "Classes",
            title: "Name the traffic and its budget",
            detail:
              "List VoIP (RTP/SIP ports), CCTV streams and bulk data, then set targets and ceilings for each class before configuring.",
            signal: "PLAN · class budgets",
          },
          {
            key: "marks",
            short: "Mark",
            title: "Classify with mangle marks",
            detail:
              "Mark each class in mangle — ports for RTP/SIP, address lists for CCTV, connection marks for data — and verify packets hit the marks.",
            signal: "MANGLE · marks hit",
          },
          {
            key: "queue",
            short: "Queue",
            title: "Build priority and limits",
            detail:
              "Use queues with priority for VoIP, reserved bandwidth for CCTV and a ceiling for data so one download cannot starve the rest.",
            signal: "QUEUE · priority + ceil",
          },
          {
            key: "load",
            short: "Load",
            title: "Push the link to its limit",
            detail:
              "Fill the uplink with bulk traffic and check that marks and queues keep serving voice and CCTV inside their limits.",
            signal: "LOAD · link saturated",
          },
          {
            key: "measure",
            short: "Measure",
            title: "Record jitter, delay and loss",
            detail:
              "Run ping and jitter tests for voice and throughput tests for data before and after QoS, and write the real numbers in the table.",
            signal: "METRIC · jitter + delay",
          },
          {
            key: "verify",
            short: "Verify",
            title: "Compare against the targets",
            detail:
              "Compare measured results to the class targets; a queue that exists but is never hit is not a QoS result.",
            signal: "TEST · target vs real",
          },
        ],
      },
      {
        slug: "noc-monitoring-automation",
        index: "13",
        title: "NOC monitoring and automation pipeline",
        context: "Network lab · Blueprint",
        period: "Lab blueprint",
        duration: "Designed · not yet built",
        discipline: "SNMP · Zabbix · Config backup",
        summary:
          "Blueprint for a monitoring and automation stack: SNMP polling and traps into Zabbix, alerting and escalation, scheduled config backups with change detection, and incident runbooks.",
        problem:
          "Device faults show up only when users complain, bandwidth and CPU are not tracked, and configs are lost when hardware fails because nobody backs them up.",
        approach:
          "Planned what to poll first — SNMP OIDs per device for interfaces, CPU, RAM and uptime — then Zabbix host templates and triggers, a trap receiver, scheduled config backups with checksums, and failover and incident scenarios to test the alerts.",
        outcome:
          "A documented monitoring plan with raw-data-first steps, alert and failover scenarios, and evidence (graphs, alerts, backup diffs) — ready to build on Linux with Zabbix, SNMP and scripts.",
        metrics: [
          { value: "SNMP", label: "Polls and traps into Zabbix" },
          { value: "Alerts", label: "Triggered, escalated, closed" },
          { value: "Backups", label: "Scheduled config capture" },
        ],
        stack: ["Linux", "Zabbix", "SNMP", "Traps", "Automation scripts", "Config backup"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Network operations desk with monitoring screens and a server rack",
        imagePosition: "25% 45%",
        scene: "noc",
        room: "NOC desk with monitoring server and managed devices",
        roomNote:
          "Devices answer SNMP polls and send traps to the monitor; the scheduler pulls a copy of every config into backup storage.",
        flow: [
          {
            key: "raw",
            short: "Raw data",
            title: "Poll devices before any dashboard",
            detail:
              "Enable SNMP on the router and switch, collect interfaces, CPU, RAM and uptime into raw text files first — no dashboard until the data is proven.",
            signal: "DATA · raw SNMP works",
          },
          {
            key: "monitor",
            short: "Monitor",
            title: "Build hosts, items and triggers",
            detail:
              "Create Zabbix hosts with SNMP templates, thresholds for link, CPU and disk, and a trigger for each condition that matters.",
            signal: "ZABBIX · triggers armed",
          },
          {
            key: "traps",
            short: "Traps",
            title: "Catch faults as they happen",
            detail:
              "Configure the trap receiver, send test traps for link down and high CPU, and confirm alerts arrive and escalate to the on-call channel.",
            signal: "TRAP · alert arrives",
          },
          {
            key: "backup",
            short: "Backup",
            title: "Back up configs on a schedule",
            detail:
              "Schedule config capture per device, store it with a timestamp and checksum, and flag when a config changed since the last run.",
            signal: "BACKUP · diff + checksum",
          },
          {
            key: "runbook",
            short: "Runbook",
            title: "Write incident and failover steps",
            detail:
              "Document what to check and who to call for link down, ISP outage and device crash, and how monitoring behaves during failover.",
            signal: "RUNBOOK · on-call steps",
          },
          {
            key: "verify",
            short: "Verify",
            title: "Prove alerts with failures",
            detail:
              "Unplug a link, cut an ISP path and change a config; every scenario must fire the right alert and record evidence.",
            signal: "TEST · alert + evidence",
          },
        ],
      },
    ],
  },
  profile: {
    eyebrow: "03 / PROFILE — DATA SHEET",
    title: { before: "The person behind ", em: "the racks." },
    intro:
      "Informatics engineering graduate with on-site experience across networks, servers, CCTV and field IT devices at PT Pertamina Patra Niaga MOR V Jatimbalinus.",
    cardAria: "Profile identity card",
    cardLabel: "Profile file",
    cardIdLabel: "ID //",
    cardRole: "On-Site Engineer",
    cardFocus: "IT Network & Infrastructure",
    cardStatus: "Available",
    availability: "Open to network & IT infrastructure roles",
    place: "Indonesia",
    summary: [
      "I install, configure and maintain network and IT infrastructure — switches, routers, MikroTik devices, servers, CCTV and field digitisation hardware — and keep cabling and documentation tidy enough for the next person to follow.",
      "My recent work is at PT Pertamina Patra Niaga MOR V Jatimbalinus: on-site engineering for CCTV and server rooms, plus field audits of SPBU servers, network equipment and digitisation modules.",
    ],
    details: [
      { label: "Based in", value: "Indonesia · WIB (UTC+7)" },
      { label: "Education", value: "S1 Informatics Engineering, Universitas Trunojoyo Madura · GPA 3.64/4" },
      { label: "Focus", value: "Networks (LAN/WAN, VLAN, NAT, MikroTik), server & CCTV infrastructure, databases" },
      { label: "Certification", value: "BNSP Junior Computer Network Technician" },
      { label: "Languages", value: "Indonesian · English (technical)" },
      { label: "Working style", value: "Hands-on on site, documentation-first, 24/7 operations mindset" },
    ],
    clockLabel: "Local time",
    clockLocale: "en-GB",
    replyTitle: "Reply window",
    replyBody: "Within one business day, 09:00–18:00 WIB, Monday to Friday.",
  },
  skills: {
    eyebrow: "04 / CAPABILITY STACK",
    title: { before: "From network topology ", em: "to database schema." },
    intro:
      "Four areas of practice: network and security, systems in the field, web and databases, and the tools that keep changes tracked. Pick a domain, then try the lab.",
    tabsAria: "Skill domains",
    levels: { Expert: "Expert", Advanced: "Advanced", Working: "Working" },
    levelAria: (name, level, score) => `${name}: ${level}, ${score} out of 100`,
    domains: [
      {
        id: "networking",
        index: "A",
        name: "Networking & security",
        short: "Networking & security",
        tagline: "A documented topology is easier to operate and secure.",
        description:
          "LAN/WAN administration, router and switch configuration, and firewall basics for segmented, controlled access.",
        skills: [
          { name: "LAN/WAN network administration", level: "Advanced", score: 84 },
          { name: "Routing, VLAN & NAT configuration", level: "Advanced", score: 85 },
          { name: "MikroTik configuration", level: "Advanced", score: 82 },
          { name: "Firewall & network security", level: "Working", score: 76 },
          { name: "Fiber optic fundamentals", level: "Working", score: 72 },
        ],
      },
      {
        id: "infrastructure",
        index: "B",
        name: "Systems & field infrastructure",
        short: "Systems & field IT",
        tagline: "If it is racked, cabled or monitored, it should be documented.",
        description:
          "Server, CCTV and field-device installation and maintenance that keep daily operations online around the clock.",
        skills: [
          { name: "Ubuntu Linux server installation", level: "Advanced", score: 82 },
          { name: "CCTV, junction box & display installation", level: "Advanced", score: 84 },
          { name: "Server hardware & network troubleshooting", level: "Advanced", score: 83 },
          { name: "SPBU digitisation devices (ATG, POS)", level: "Working", score: 76 },
          { name: "PC & laptop hardware maintenance", level: "Advanced", score: 80 },
        ],
      },
      {
        id: "web-data",
        index: "C",
        name: "Web & databases",
        short: "Web & databases",
        tagline: "Interfaces and data people can actually rely on.",
        description:
          "Front-end interfaces and relational databases built, migrated, backed up and documented.",
        skills: [
          { name: "React & Next.js", level: "Advanced", score: 82 },
          { name: "Tailwind CSS & Bootstrap", level: "Advanced", score: 82 },
          { name: "PHP web development", level: "Working", score: 76 },
          { name: "MySQL & PostgreSQL", level: "Advanced", score: 80 },
          { name: "Python & FastAPI", level: "Working", score: 75 },
        ],
      },
      {
        id: "tools",
        index: "D",
        name: "Tools & collaboration",
        short: "Tools & workflow",
        tagline: "Work tracked, changes reviewed, findings written down.",
        description:
          "Version control, issue tracking and documentation habits from research, internships and field audits.",
        skills: [
          { name: "Git & GitHub Actions", level: "Advanced", score: 80 },
          { name: "Trello & Jira", level: "Advanced", score: 80 },
          { name: "Postman", level: "Working", score: 75 },
          { name: "Technical documentation", level: "Advanced", score: 85 },
          { name: "Agile Scrum & SUS testing", level: "Advanced", score: 82 },
        ],
      },
    ],
  },
  lab: {
    eyebrow: "Routing & switching lab",
    badge: "LAB / 01",
    title: "Trace a packet before you touch it.",
    description:
      "A miniature topology. Choose a destination and run the trace to see the policy path, hop latency and egress.",
    destinationsAria: "Destination",
    idle: "idle",
    tracing: "Tracing…",
    runTrace: "Run trace",
    runAgain: "Run again",
    outputLabel: "Trace output",
    resolving: "resolving first hop…",
    hopCount: (revealed, total) => `hop ${revealed} of ${total}`,
    hint: (destination, from) =>
      `Destination ${destination} from ${from}. Press [trace] to walk the path.`,
    resolvingAria: "Resolving path",
    topologyAria: (from, destination, path) =>
      `Network topology, traced path from ${from} to ${destination}${
        path ? `: ${path}` : ""
      }. Scroll sideways on small screens.`,
    resultStrong: "Path established.",
    resultTail: "No policy drops, no asymmetric return.",
    scenarios: [
      {
        id: "dc-core",
        label: "DC-CORE-01",
        from: "HQ · Jakarta",
        destination: "DC-CORE-01",
        path: ["edge", "fw", "core", "dc"],
        hops: [
          { node: "edge", name: "EDGE-01", ip: "10.10.0.1", rtt: "1 ms", note: "ingress · policy match" },
          { node: "fw", name: "FW-HA", ip: "10.10.0.9", rtt: "2 ms", note: "permit · zone 0 → 1" },
          { node: "core", name: "CORE-01", ip: "10.20.0.1", rtt: "4 ms", note: "EVPN · vni 10400" },
          { node: "dc", name: "DC-CORE", ip: "10.30.0.1", rtt: "18 ms", note: "egress · service vlan 210" },
        ],
        summary: "4 hops · 18 ms · 0% loss",
      },
      {
        id: "branch-14",
        label: "BRANCH-14",
        from: "HQ · Jakarta",
        destination: "BRANCH-14 · Surabaya",
        path: ["edge", "wan", "branch"],
        hops: [
          { node: "edge", name: "EDGE-01", ip: "10.10.0.1", rtt: "1 ms", note: "ingress · policy match" },
          { node: "wan", name: "WAN-EDGE", ip: "10.40.0.1", rtt: "11 ms", note: "SD-WAN · path internet-1" },
          { node: "branch", name: "BRANCH-14", ip: "10.50.14.1", rtt: "14 ms", note: "egress · store vlan 14" },
        ],
        summary: "3 hops · 14 ms · 0% loss",
      },
      {
        id: "dr-site",
        label: "DR-SITE",
        from: "HQ · Jakarta",
        destination: "DR-SITE · Batam",
        path: ["edge", "fw", "core", "dc", "dr"],
        hops: [
          { node: "edge", name: "EDGE-01", ip: "10.10.0.1", rtt: "1 ms", note: "ingress · policy match" },
          { node: "fw", name: "FW-HA", ip: "10.10.0.9", rtt: "2 ms", note: "permit · zone 0 → 1" },
          { node: "core", name: "CORE-01", ip: "10.20.0.1", rtt: "4 ms", note: "EVPN · vni 10400" },
          { node: "dc", name: "DC-CORE", ip: "10.30.0.1", rtt: "17 ms", note: "replication · sync start" },
          { node: "dr", name: "DR-SITE", ip: "10.60.0.1", rtt: "24 ms", note: "egress · replication vlan 900" },
        ],
        summary: "5 hops · 24 ms · 0% loss",
      },
    ],
  },
  about: {
    eyebrow: "05 / ABOUT",
    title: { before: "Reliable networks start with ", em: "tidy work." },
    intro:
      "How I work on site, in the server room and at the desk — and what I check before a device goes live.",
    bannerCaption: "Fig. 04 — where the diagrams meet the racks",
    stockPhoto: "Stock photo · Pixabay",
    bannerAlt: "Rows of server racks receding down a data-centre aisle",
    bannerUnavailable:
      "The server-room photo could not be loaded. The section below stays readable while the network recovers.",
    copy: [
      "I am an Informatics Engineering graduate from Universitas Trunojoyo Madura (GPA 3.64/4) who started in web development and database administration before moving into network and IT infrastructure work on site.",
      "Today I work as an on-site engineer at PT Pertamina Patra Niaga MOR V Jatimbalinus: installing and configuring CCTV, servers, junction boxes and display devices, troubleshooting server hardware and network issues, and keeping the cabling between field devices and the server room tidy and secure.",
      "Before that I audited SPBU servers and digitisation devices, supported employee PCs and ERP systems, and built university web platforms with React, Tailwind and FastAPI. I like work that is documented, tested and easy for the next person to pick up.",
    ],
    quote: "“If the cabling is tidy and the document is right, the network is already half fixed.”",
    quoteCite: "— Working note, pinned above my desk",
    principlesAria: "Operating principles",
    principles: [
      {
        index: "01",
        title: "Document the change",
        body: "Every port, cable and device gets a label and a note, so the next person does not have to guess.",
      },
      {
        index: "02",
        title: "Test before claiming",
        body: "From server audits to SUS usability tests, findings come from checks and measurements, not assumptions.",
      },
      {
        index: "03",
        title: "Keep it running 24/7",
        body: "Patch, monitor and tidy up before something fails during an ongoing operation.",
      },
    ],
  },
  record: {
    eyebrow: "06 / TRACK RECORD",
    title: { before: "Experience, education and ", em: "recognition." },
    intro:
      "Roles across network operations, IT support, web development and research — plus the degree, certification and awards behind them.",
    experienceLabel: "Experience",
    timeline: [
      {
        period: "Feb 2026 — Now",
        role: "IT Support · Engineering On-Site",
        place: "PT Merpati Putih Jaya — PT Pertamina Patra Niaga MOR V Jatimbalinus",
        points: [
          "Installed and configured CCTV cameras, servers, junction boxes and display devices across the MOR V area.",
          "Ran routine maintenance and troubleshooting on server hardware and the CCTV network to keep security operations stable 24/7.",
          "Kept field-to-server cabling tidy and network connectivity secure.",
        ],
      },
      {
        period: "May 2026 — Jul 2026",
        role: "IT Device Surveyor · DIGI SPBU",
        place: "PT Kinanti Strategi Utama — PT Pertamina Patra Niaga MOR V Jatimbalinus · Kediri, Madiun & Magetan",
        points: [
          "Inspected and performance-tested SPBU servers at each site.",
          "Audited network infrastructure and digitisation devices: switches, routers, ATG and POS modules.",
          "Prepared official inspection reports and audit notes.",
        ],
      },
      {
        period: "Jan 2026 — Feb 2026",
        role: "IT Support Technician",
        place: "PT Rexline Engineering Indonesia",
        points: [
          "Maintained and troubleshot employee PCs and laptops to keep performance reliable.",
          "Managed software installation and updates, and gave responsive internal technical support.",
          "Supported daily operations and users on the company ERP system.",
        ],
      },
      {
        period: "Sep 2024 — Aug 2025",
        role: "Front-End Developer Intern · Research Assistant",
        place: "LPPM, Universitas Trunojoyo Madura",
        points: [
          "Designed the UI for a web-based learning platform on recommendation systems, built with React JS, Tailwind CSS and FastAPI.",
          "Produced posters and visual material for research dissemination.",
          "Tested the platform with the System Usability Scale (SUS): a 16% improvement after Agile Scrum design iterations.",
        ],
      },
      {
        period: "Sep 2023 — Jul 2024",
        role: "Technical Intern · Database Administration",
        place: "Dinas Komunikasi dan Informatika (DISKOMINFO) Sidoarjo",
        points: [
          "Developed OPD websites for Sidoarjo regional government agencies with PHP and Bootstrap.",
          "Led the migration of legacy site data to a new MySQL database to improve data management and site performance.",
          "Wrote technical specification documents for new features and system improvements.",
        ],
      },
      {
        period: "Jan 2022 — Jan 2023",
        role: "Informatics Laboratory Assistant",
        place: "Universitas Trunojoyo Madura",
        points: [
          "Coordinated informatics lab courses, schedules and communication between lecturers and students.",
          "Prepared learning materials and presentation decks, and mentored students during lab sessions.",
        ],
      },
    ],
    educationLabel: "Education",
    education: [
      {
        degree: "Bachelor of Informatics Engineering (S1)",
        school: "Universitas Trunojoyo Madura",
        detail: "GPA 3.64 / 4.00",
        period: "May 2021 — Sep 2025",
      },
    ],
    certificationsLabel: "Certification",
    certifications: [
      {
        title: "Junior Computer Network Technician",
        issuer: "BNSP — National Professional Certification Board",
        detail: "Competency certification",
      },
    ],
    awardsLabel: "Awards & presentations",
    awards: [
      {
        title: "PKM-AI Incentive Grant 2025 — Team Leader",
        detail:
          "Led planning, implementation and coordination for research applying Agile Scrum and System Usability Scale testing to a recommendation-model learning platform.",
      },
      {
        title: "Presenter — 6th International Conference CENIM 2025, Surabaya",
        detail:
          "Presented “Implementation of Agile Scrum and System Usability Scale Testing in the Development of Learning Media on User-Based and Item-Based Recommendation Models”.",
      },
    ],
  },
  contact: {
    eyebrow: "07 / OPEN CHANNEL",
    topline: ["OPEN CHANNEL", "RESPONSE WITHIN 1 BUSINESS DAY", "INDONESIA · WIB (UTC+7)"],
    title: { before: "Need a network or IT system that ", em: "stays up?" },
    body: "Tell me what needs installing, fixing or auditing — network devices, servers, CCTV, databases or field IT. I reply within one business day, Jakarta time.",
    directLine: "Direct line",
    copyLabels: { idle: "Copy email", copied: "Copied", error: "Copy failed" },
    copyAria: "Copy email address",
    form: {
      aria: "Project brief",
      eyebrow: "Project brief",
      range: "01 — 03",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Work email",
      emailPlaceholder: "you@company.com",
      messageLabel: "What needs to stay up?",
      messagePlaceholder: "What needs help, how it affects work, and when you need it fixed.",
      messageHint: "A few sentences is enough. No attachments, no sensitive details.",
      counter: (length) => `${length} / 20 min`,
      errors: {
        name: "Tell me who I am replying to — at least 2 characters.",
        email: "Use a valid email, for example you@company.com.",
        message: (remaining) => `A little more detail helps — ${remaining} more characters needed.`,
      },
      note: "This page prepares an email draft in your own mail app. Nothing is sent from here.",
      submit: "Prepare email",
      subject: (name) => `Network & IT brief — ${name}`,
      success: {
        eyebrow: "Draft compiled",
        title: "Brief ready to send.",
        body: "Nothing has left this page yet. Open the draft in your email app, give it a read, then press send there. I reply within one business day, Jakarta time.",
        from: "From",
        subject: "Subject",
        message: "Message",
        openDraft: "Open email draft",
        edit: "Edit brief",
      },
    },
    footer: { copyright: "© 2026 Alfi Nur Danialin." },
  },
};

const id: PortfolioContent = {
  meta: {
    title: "Alfi Nur Danialin — Jaringan & Infrastruktur TI",
    description:
      "Portofolio Alfi Nur Danialin, lulusan Teknik Informatika yang bekerja di jaringan dan infrastruktur TI: VLAN, NAT dan MikroTik, server Linux, CCTV, audit perangkat SPBU, serta basis data.",
  },
  nav: [
    { id: "home", label: "Beranda", index: "00" },
    { id: "build", label: "Rakit", index: "01" },
    { id: "work", label: "Proyek", index: "02" },
    { id: "profile", label: "Profil", index: "03" },
    { id: "skills", label: "Keahlian", index: "04" },
    { id: "about", label: "Tentang", index: "05" },
    { id: "record", label: "Karier", index: "06" },
    { id: "contact", label: "Kontak", index: "07" },
  ],
  navLabels: {
    primaryAria: "Navigasi utama",
    mobileAria: "Navigasi seluler",
    menuAria: "Menu situs",
    indexLabel: "INDEKS",
  },
  common: {
    skipToContent: "Langsung ke konten",
    languageLabel: "Bahasa",
    brandAria: (suffix) => `${site.name} — ${suffix}`,
    openChannel: "Hubungi saya",
    backToTop: "Kembali ke atas",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
  },
  loader: {
    ariaLabel: "Memuat portofolio",
    system: "BOOT SISTEM",
    kicker: "Menyiapkan jaringan",
    heading: "Menghubungkan tautan.",
    phases: [
      "Menyalakan switch",
      "Memetakan segmen VLAN",
      "Mengonvergensi rute",
      "Menerjemahkan NAT",
      "Memverifikasi ujung ke ujung",
    ],
    ready: "Jaringan online",
    skip: "Lewati intro",
    hudLeft: "TOPOLOGI · LEAF–SPINE",
    hudRight: "PAKET BERGERAK",
  },
  hero: {
    eyebrow: "Jaringan & infrastruktur TI — On-Site Engineer",
    titleLines: [
      { text: "Jaringan tetap" },
      { text: "hidup, aman,", em: "hidup, aman," },
      { text: "dan terdokumentasi." },
    ],
    body: "Portofolio Alfi Nur Danialin — lulusan Teknik Informatika yang mengonfigurasi, merawat, dan mengaudit jaringan, server, CCTV, serta perangkat lapangan agar operasional tetap terhubung dan terdokumentasi.",
    primaryCta: "Lihat proyek",
    secondaryCta: "Hubungi saya",
    coords: { left: "07.2575° S / 112.7521° E", right: "ID · WIB · UTC+7", frame: "BINGKAI 001 / 006" },
    proofAria: "Ringkasan profil",
    proof: [
      { value: "3.64/4", label: "IPK · Teknik Informatika" },
      { value: "BNSP", label: "Teknisi Jaringan Komputer Muda" },
      { value: "6", label: "Peran di jaringan, TI & riset" },
    ],
  },
  marquee: {
    items: ["ROUTING", "VLAN & NAT", "MIKROTIK", "CCTV & SERVER", "FIBER OPTIC", "BASIS DATA"],
  },
  build: {
    eyebrow: "01 / YANG SAYA RAKIT",
    scrollHint: "Gulir — rak berputar seiring kalimatnya menyala",
    stageAria: "Model 3D interaktif perangkat jaringan yang saya pasang: switch, firewall FortiGate, access point, dan router MikroTik",
    stageLoading: "Memuat rak 3D",
    stageUnavailable: "Perangkat ini butuh WebGL. Ringkasan rak ada di bawah.",
    fallbackLabel: "PERANGKAT DI RAK INI",
    deviceOf: (current, total) =>
      `Perangkat ${String(current).padStart(2, "0")} dari ${String(total).padStart(2, "0")}`,
    chapters: [
      {
        device: "switch",
        tag: "SWITCH",
        spec: "24 port L2/L3 · tersegmentasi VLAN",
        text: "Saya rakit jaringan tersegmentasi — switch bertumpuk, VLAN rapi, setiap port terpatch dan berlabel.",
        highlight: "switch",
      },
      {
        device: "fortigate",
        tag: "FORTIGATE",
        spec: "Firewall tepi · NAT & policy",
        text: "Saya pasang FortiGate di tepi — NAT, policy, dan aturan firewall untuk setiap alur.",
        highlight: "FortiGate",
      },
      {
        device: "ap",
        tag: "ACCESS POINT",
        spec: "Cakupan Wi-Fi · PoE",
        text: "Saya tempatkan access point supaya sinyal menjangkau setiap ruangan.",
        highlight: "access point",
      },
      {
        device: "router",
        tag: "ROUTER MIKROTIK",
        spec: "Routing · NAT · QoS",
        text: "Saya rutekan semuanya lewat MikroTik, lalu dokumentasikan tiap kabel agar teknisi berikutnya bisa mengikuti.",
        highlight: "MikroTik",
      },
    ],
  },
  telemetry: {
    groupAria: "Contoh telemetri jaringan",
    title: "Denyut jaringan",
    window: "sampel bergulir 90 hari",
    sampleLabel: "contoh telemetri",
    loadingAria: "Memuat telemetri",
    loadingLabels: ["Uptime", "Latensi p95", "P1 terbuka"],
    error: "Telemetri tidak tersedia. Portofolio tetap berjalan — hanya feed contoh ini yang offline.",
    retry: "Coba lagi",
    labels: {
      uptime: "Uptime 90 hari",
      p95: "Latensi p95",
      openP1: "P1 terbuka",
      synced: "Sinkron · WIB",
    },
    allClear: "semua aman",
  },
  work: {
    eyebrow: "02 / PROYEK TERPILIH",
    title: { before: "Kerja langsung di lapangan, ", em: "terdokumentasi rapi." },
    intro:
      "Tiga belas berkas kasus: enam hasil kerja langsung dari perkuliahan, latihan, dan kerja lapangan TI, ditambah tujuh blueprint lab jaringan — LAN kampus, OSPF multi-cabang, dual ISP, VPN IPsec, firewall DMZ, QoS, dan monitoring NOC.",
    tabsAria: "Daftar proyek",
    caseFile: "PROYEK",
    stockPhoto: "Foto stok · ilustrasi",
    disciplineLabel: "Disiplin",
    storyLabels: { problem: "Tujuan", approach: "Yang saya lakukan", outcome: "Hasil" },
    metricsAria: "Poin penting proyek",
    stackAria: "Alat yang digunakan",
    prevAria: "Proyek sebelumnya",
    nextAria: "Proyek berikutnya",
    media: {
      unavailable: (title) => `${title} — gambar tidak tersedia`,
      text: "Visual tidak tersedia. Detail proyek tetap ada di bawah.",
      retry: "Muat ulang gambar",
    },
    empty: {
      title: "Proyek sedang disiapkan.",
      body: "Belum ada proyek yang ditampilkan. Sementara itu, ceritakan apa yang perlu dipasang, diperbaiki, atau diaudit.",
      cta: "Hubungi saya",
    },
    openCase: "Masuk ruang kasus",
    portal: {
      kicker: "RUANG KASUS · LAYAR PENUH",
      title: "Raknya terbuka.",
      body: "Masuk ke ruangnya, ikuti paketnya, dan telusuri alur nyata tiap kasus langkah demi langkah.",
    },
    roomUi: {
      close: "Tutup ruang kasus",
      prevProject: "Kasus sebelumnya",
      nextProject: "Kasus berikutnya",
      roomPov: "POV RUANG",
      flowLabel: "ALUR KASUS",
      flowAria: "Langkah alur kasus",
      stepsAria: "Langkah kasus proyek",
      stepOf: (current, total) =>
        `Langkah ${String(current).padStart(2, "0")} dari ${String(total).padStart(2, "0")}`,
      signalLabel: "SINYAL",
      back: "Kembali",
      next: "Lanjut",
      play: "Putar alur",
      pause: "Jeda alur",
      keyboardHint: "← → ganti langkah",
      exitHint: "Esc menutup ruangan",
      labEyebrow: "LAB KASUS",
      casePrefix: "KASUS",
      projectLibrary: "Pustaka kasus",
      projectCount: (count) => `${count} kasus`,
      projectTabsAria: "Proyek portofolio",
      searchPlaceholder: "Cari kasus…",
      searchClear: "Hapus pencarian",
      searchEmpty: "Tidak ada kasus yang cocok.",
      themeLabel: "Tema ruang kasus",
      themeWarm: "Warm",
      themeMono: "Hitam putih",
      replay: "Putar ulang",
      legendPacket: "paket",
      legendLink: "tautan",
      legendNode: "tahap aktif",
      stepStart: "Masalah",
      stepBuild: "Proses",
      stepDone: "Teruji",
      lessonsTitle: "Yang dipelajari",
      outcomeLabel: "Hasil",
      watchOutLabel: "Perhatian",
      simNote: "Tampilan simulasi yang mengikuti alur proyek.",
      sceneLoading: "Memuat panggung lab",
      progressLabel: "Progres",
    },
    projects: [
      {
        slug: "network-topology",
        index: "01",
        title: "Jaringan skala kecil dengan segmentasi yang benar",
        context: "Infrastruktur jaringan",
        period: "Proyek",
        duration: "Praktik langsung",
        discipline: "Routing, VLAN & NAT",
        summary:
          "Merancang dan mengonfigurasi topologi jaringan skala kecil: instalasi perangkat keras, konfigurasi routing, segmentasi VLAN, dan NAT untuk akses internet bersama.",
        problem:
          "Membangun jaringan skala kecil dengan segmen yang terpisah rapi dan akses internet bersama yang terkendali.",
        approach:
          "Memasang perangkat jaringan, mengonfigurasi routing, membuat VLAN untuk tiap segmen, dan menyiapkan NAT agar semua host mengakses internet melalui router.",
        outcome:
          "Topologi berjalan yang merutekan antar-segmen, memisahkan lalu lintas VLAN, dan memberi klien akses internet terkendali melalui NAT.",
        metrics: [
          { value: "VLAN", label: "Lalu lintas tersegmentasi" },
          { value: "NAT", label: "Akses internet terkendali" },
          { value: "Routing", label: "Terkonfigurasi ujung ke ujung" },
        ],
        stack: ["MikroTik", "Routing", "VLAN", "NAT"],
        image: "/stock/field-tech.jpg",
        imageAlt: "Teknisi lapangan mengerjakan sambungan fiber optik di kabinet jaringan",
        imagePosition: "50% 45%",
        scene: "network",
        room: "Lantai lab · rak, switch, dan patch panel",
        roomNote: "Paket keluar dari klien, melewati switch, menemui router, lalu NAT mengantarnya ke WAN.",
        flow: [
          {
            key: "design",
            short: "Rancang",
            title: "Petakan segmen sebelum memasang kabel",
            detail:
              "Mulai dari kebutuhan jaringan skala kecil: daftar klien, kelompokkan ke segmen terpisah, dan tentukan perangkat yang merutekan antarsegmen.",
            signal: "RENCANA · segmen terpetakan",
          },
          {
            key: "hardware",
            short: "Perangkat",
            title: "Pasang dan kabeli perangkat",
            detail:
              "Pasang router, switch, dan access point, lalu sambungkan tautan yang menghubungkan tiap segmen ke perangkat distribusi.",
            signal: "L1 · perangkat terpasang",
          },
          {
            key: "vlan",
            short: "VLAN",
            title: "Pisahkan lalu lintas dengan VLAN",
            detail:
              "Buat VLAN untuk setiap segmen dan tetapkan port switch agar lalu lintas broadcast serta grup klien tetap terpisah.",
            signal: "L2 · segmen terisolasi",
          },
          {
            key: "routing",
            short: "Routing",
            title: "Konfigurasi routing antarsegmen",
            detail:
              "Aktifkan antarmuka router dan routing agar host di satu VLAN bisa mencapai VLAN lain lewat jalur yang terkendali.",
            signal: "L3 · tabel rute aktif",
          },
          {
            key: "nat",
            short: "NAT",
            title: "Berbagi satu jalur internet",
            detail:
              "Tambahkan NAT di router agar semua segmen privat mencapai uplink WAN melalui satu gateway terkelola.",
            signal: "NAT · WAN dibagi",
          },
          {
            key: "verify",
            short: "Uji",
            title: "Uji setiap segmen",
            detail:
              "Periksa akses gateway, routing antar-VLAN, dan internet dari klien di tiap segmen sebelum serah terima.",
            signal: "UJI · segmen terjangkau",
          },
        ],
      },
      {
        slug: "linux-server",
        index: "02",
        title: "Server Linux untuk hosting web internal",
        context: "Sistem & infrastruktur",
        period: "Proyek",
        duration: "Praktik langsung",
        discipline: "Linux · MySQL",
        summary:
          "Instalasi dan konfigurasi server Linux Ubuntu untuk menghosting aplikasi web internal dan mengelola basis data MySQL-nya.",
        problem:
          "Menyediakan server bagi aplikasi web internal yang menghosting situs sekaligus menyimpan datanya di basis data terkelola.",
        approach:
          "Melakukan instalasi dasar server Ubuntu, mengonfigurasi lingkungan hosting web, dan menyiapkan pengelolaan basis data MySQL.",
        outcome:
          "Aplikasi web internal berjalan dari server Ubuntu dengan data yang dikelola di MySQL.",
        metrics: [
          { value: "Ubuntu", label: "Sistem operasi server" },
          { value: "MySQL", label: "Basis data dikelola" },
          { value: "Web", label: "Aplikasi internal di-hosting" },
        ],
        stack: ["Ubuntu Linux", "MySQL", "Web server"],
        image: "/stock/dc-corridor.jpg",
        imageAlt: "Deretan rak server di sepanjang lorong pusat data",
        imagePosition: "50% 50%",
        scene: "server",
        room: "Ruang server · lorong rak 02",
        roomNote: "Satu host Ubuntu membawa aplikasi web internal dan basis data MySQL; tiap layanan adalah mata rantai yang sama.",
        flow: [
          {
            key: "provision",
            short: "Instal",
            title: "Pasang basis Ubuntu",
            detail:
              "Instal Ubuntu Server di host, atur identitas mesin, dan aktifkan antarmuka jaringan sebelum menambahkan layanan apa pun.",
            signal: "OS · Ubuntu siap",
          },
          {
            key: "layout",
            short: "Tata",
            title: "Rencanakan penyimpanan dan folder",
            detail:
              "Tentukan lokasi web root, berkas aplikasi, dan data basis data agar backup serta izin akses punya batas yang jelas.",
            signal: "DISK · tata letak siap",
          },
          {
            key: "web",
            short: "Web",
            title: "Konfigurasi web server",
            detail:
              "Instal dan konfigurasi lingkungan hosting web, terbitkan situs internal, lalu pastikan host menyajikannya di jaringan lokal.",
            signal: "HTTP · situs internal",
          },
          {
            key: "mysql",
            short: "MySQL",
            title: "Siapkan basis data",
            detail:
              "Instal MySQL, buat basis data dan pengguna aplikasi, lalu muat skema yang dibutuhkan aplikasi web internal.",
            signal: "DB · skema dimuat",
          },
          {
            key: "join",
            short: "Sambung",
            title: "Hubungkan aplikasi dan basis data",
            detail:
              "Arahkan aplikasi web ke MySQL, mulai ulang layanan sesuai urutan, dan ikuti satu permintaan dari browser ke record tersimpan.",
            signal: "LAYANAN · aplikasi online",
          },
          {
            key: "reboot",
            short: "Uji",
            title: "Reboot lalu uji ulang",
            detail:
              "Mulai ulang host, pastikan layanan web dan basis data hidup kembali sendiri, lalu periksa log sebelum serah terima.",
            signal: "UJI · bertahan setelah reboot",
          },
        ],
      },
      {
        slug: "database-migration",
        index: "03",
        title: "Migrasi basis data, backup, dan sistem karyawan internal",
        context: "TI pemerintah · Sidoarjo",
        period: "2023 — 2024",
        duration: "Magang",
        discipline: "PostgreSQL · MySQL",
        summary:
          "Di DISKOMINFO Sidoarjo: memigrasikan data situs lama ke MySQL, menyiapkan backup dan pemulihan PostgreSQL berkala, serta merancang basis data untuk sistem manajemen karyawan internal.",
        problem:
          "Memindahkan data situs lama dengan aman dan menyediakan sistem manajemen karyawan internal yang andal dengan backup teruji.",
        approach:
          "Memigrasikan dan menyinkronkan data lama ke MySQL, menjalankan backup PostgreSQL berkala dengan pengujian pemulihan, dan merancang basis data PostgreSQL untuk sistem manajemen karyawan.",
        outcome:
          "Pengelolaan data lebih rapi, backup terjadwal dengan prosedur pemulihan, dan rancangan basis data sistem karyawan internal yang berfungsi.",
        metrics: [
          { value: "MySQL", label: "Data lama dimigrasikan" },
          { value: "PostgreSQL", label: "Backup & pemulihan berkala" },
          { value: "Internal", label: "Sistem manajemen karyawan" },
        ],
        stack: ["PostgreSQL", "MySQL", "Backup & pemulihan", "Migrasi data"],
        image: "/stock/rack-panel.jpg",
        imageAlt: "Kabel jaringan dan server terpasang di panel patch",
        imagePosition: "50% 55%",
        scene: "database",
        room: "Ruang data pemerintah · konsol basis data",
        roomNote: "Baris data lama berjalan ke MySQL, sementara PostgreSQL menyimpan rutinitas backup dan skema karyawan baru.",
        flow: [
          {
            key: "inventory",
            short: "Inventaris",
            title: "Baca basis data lama",
            detail:
              "Daftar tabel, kolom, dan relasi situs lama lebih dulu agar tidak ada data yang hilang diam-diam saat dipindahkan.",
            signal: "AUDIT · peta data lama",
          },
          {
            key: "mapping",
            short: "Petakan",
            title: "Pasangkan kolom lama dan baru",
            detail:
              "Susun pemetaan kolom per kolom dari struktur lama ke skema MySQL, tandai perubahan tipe sebelum ekspor.",
            signal: "PETA · pasangan kolom",
          },
          {
            key: "migrate",
            short: "Migrasi",
            title: "Pindahkan data ke MySQL",
            detail:
              "Ekspor data lama per batch terkendali, impor ke MySQL, lalu bandingkan jumlah baris setelah tiap proses.",
            signal: "MIGRASI · MySQL",
          },
          {
            key: "sync",
            short: "Sinkron",
            title: "Selaraskan selama situs berpindah",
            detail:
              "Ulangi siklus migrasi dan pemeriksaan agar perubahan selama transisi ikut terbawa dan selisih langsung terlihat.",
            signal: "CEK · daftar selisih",
          },
          {
            key: "backup",
            short: "Backup",
            title: "Jadwalkan dan uji pemulihan",
            detail:
              "Siapkan backup PostgreSQL berkala, lalu pulihkan salinannya dan verifikasi agar prosedur benar-benar terbukti, bukan sekadar terjadwal.",
            signal: "PULIHKAN · rutinitas teruji",
          },
          {
            key: "employee",
            short: "Rancang",
            title: "Modelkan sistem karyawan",
            detail:
              "Rancang tabel PostgreSQL untuk sistem manajemen karyawan internal: data orang, peran, dan catatan yang dibutuhkan kantor.",
            signal: "DESAIN · DB karyawan",
          },
        ],
      },
      {
        slug: "cctv-server-room",
        index: "04",
        title: "CCTV dan pemantauan ruang server di kantor lapangan",
        context: "TI lapangan · Pertamina Patra Niaga MOR V",
        period: "2024 — 2025",
        duration: "Magang TI on-site",
        discipline: "CCTV · Pengabelan · Ruang server",
        summary:
          "Memasang dan merawat CCTV, junction box, serta tautan display di Pertamina Patra Niaga MOR V, termasuk pemeriksaan kamera ruang server dan troubleshooting di ruang server.",
        problem:
          "Memberi cakupan kamera yang bekerja bagi kantor lapangan dan menjaga jalur rekaman dari kamera ke ruang server tetap tersedia untuk operasi harian.",
        approach:
          "Memetakan posisi kamera, menarik dan mengakhiri kabel, memasang kamera dan junction box, menyambungkan display, lalu memeriksa tautan dan rekaman ruang server bersama tim TI lokasi.",
        outcome:
          "Titik CCTV dan koneksi ruang server terdokumentasi dan berjalan, dengan rutinitas troubleshooting on-site untuk tim TI.",
        metrics: [
          { value: "CCTV", label: "Dipasang dan dirawat" },
          { value: "Ruang server", label: "Diperiksa on-site" },
          { value: "24/7", label: "Target operasional" },
        ],
        stack: ["CCTV", "Junction box", "Pengabelan", "Display", "Ruang server"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Meja operasi jaringan dengan layar pemantauan dan rak server",
        imagePosition: "50% 50%",
        scene: "cctv",
        room: "Kantor lokasi · dinding CCTV ke ruang server",
        roomNote: "Ikuti satu feed kamera dari lensa, melewati junction box, ke host perekam dan dinding pemantauan.",
        flow: [
          {
            key: "survey",
            short: "Survei",
            title: "Keliling lokasi lebih dulu",
            detail:
              "Kunjungi area, catat titik buta, dan pilih posisi kamera yang mencakup pintu masuk, area kerja, dan jalur menuju ruang server.",
            signal: "SURVEI · titik kamera",
          },
          {
            key: "cabling",
            short: "Kabel",
            title: "Tarik kabel ke junction box",
            detail:
              "Lewatkan kabel di plafon atau trunking, sisakan service loop, dan akhiri di junction box dengan label yang jelas.",
            signal: "L1 · kabel ke JB",
          },
          {
            key: "camera",
            short: "Kamera",
            title: "Pasang dan arahkan kamera",
            detail:
              "Pasang kamera di braket, atur sudut pandang, dan pastikan gambar stabil, fokus, serta tidak terkena backlight.",
            signal: "CAM · sudut pandang",
          },
          {
            key: "display",
            short: "Display",
            title: "Sambungkan layar pemantauan",
            detail:
              "Hubungkan sinyal kamera ke display lokasi dan pastikan operator bisa membaca feed dari meja pemantauan.",
            signal: "TAMPILAN · layar kontrol",
          },
          {
            key: "server",
            short: "Ruang server",
            title: "Periksa jalur perekaman",
            detail:
              "Lacak tautan ke ruang server, pastikan host merekam feed, dan periksa sambungan rak dari kabel longgar atau rusak.",
            signal: "TAUTAN · ruang server",
          },
          {
            key: "handover",
            short: "Serah",
            title: "Beri label, uji, dan dokumentasikan",
            detail:
              "Jalankan cek live view dan playback, beri label kabel, dan tinggalkan catatan agar shift berikutnya bisa menelusuri jalur yang sama.",
            signal: "OPS · terdokumentasi",
          },
        ],
      },
      {
        slug: "spbu-device-audit",
        index: "05",
        title: "Audit perangkat digital SPBU di tiga wilayah",
        context: "TI lapangan · Kediri, Madiun, Magetan",
        period: "2024 — 2025",
        duration: "Magang TI on-site",
        discipline: "Cek server & jaringan · ATG & POS",
        summary:
          "Mengaudit server, switch, router, dan perangkat lapangan di SPBU wilayah Kediri, Madiun, dan Magetan, mencakup automatic tank gauge serta point-of-sale sebelum menyusun laporan pemeriksaan.",
        problem:
          "Memastikan server, jaringan, dan perangkat aliran bahan bakar di tiap SPBU terhubung serta bekerja, dengan bukti yang bisa ditindaklanjuti tim operasi.",
        approach:
          "Mengikuti rute pemeriksaan per lokasi, menguji server dan perangkat jaringan, memeriksa fungsi ATG dan POS, mencatat temuan, lalu menyusun laporan resmi.",
        outcome:
          "Setiap lokasi yang dikunjungi punya catatan pemeriksaan server, tautan jaringan, dan perangkat lapangan yang siap ditindaklanjuti.",
        metrics: [
          { value: "3 wilayah", label: "Kediri, Madiun, Magetan" },
          { value: "ATG + POS", label: "Perangkat lapangan diperiksa" },
          { value: "Laporan", label: "Temuan terdokumentasi" },
        ],
        stack: ["Cek server", "Switch & router", "ATG", "POS", "Laporan pemeriksaan"],
        image: "/stock/field-tech.jpg",
        imageAlt: "Teknisi lapangan mengerjakan sambungan fiber optik di kabinet jaringan",
        imagePosition: "25% 45%",
        scene: "audit",
        room: "SPBU · area pompa ke ruang POS",
        roomNote: "Pembacaan pompa menjadi level tangki di ATG, masuk ke POS di kios, lalu dicek terhadap server lokasi.",
        flow: [
          {
            key: "route",
            short: "Rute",
            title: "Susun rute pemeriksaan",
            detail:
              "Kelompokkan SPBU di Kediri, Madiun, dan Magetan ke dalam rute, lalu sepakati waktu kedatangan dengan tiap stasiun sebelum berangkat.",
            signal: "RUTE · 3 wilayah",
          },
          {
            key: "server",
            short: "Server",
            title: "Periksa server lokasi",
            detail:
              "Cek daya, indikator, penyimpanan, dan kesehatan layanan dasar server SPBU, catat yang tidak biasa untuk laporan.",
            signal: "SERVER · diperiksa",
          },
          {
            key: "network",
            short: "Jaringan",
            title: "Lacak tautan switch dan router",
            detail:
              "Pastikan switch dan router menyala serta tertaut, periksa kabel, dan kenali jalur data perangkat menuju server.",
            signal: "L1/L2 · tautan aktif",
          },
          {
            key: "devices",
            short: "ATG + POS",
            title: "Uji perangkat lapangan",
            detail:
              "Pastikan automatic tank gauge melaporkan level tangki dan terminal POS menyelesaikan transaksi normal di jaringan stasiun.",
            signal: "ATG/POS · diuji",
          },
          {
            key: "evidence",
            short: "Bukti",
            title: "Catat temuan per lokasi",
            detail:
              "Dokumentasikan kondisi tiap perangkat, tandai gangguan atau risiko di lokasi, dan foto bukti yang diperlukan untuk tindak lanjut.",
            signal: "LOG · catatan lokasi",
          },
          {
            key: "report",
            short: "Laporan",
            title: "Susun laporan pemeriksaan",
            detail:
              "Gabungkan catatan lokasi ke laporan resmi, pisahkan item yang bekerja dari temuan terbuka, lalu serahkan ke tim operasi.",
            signal: "LAPORAN · diserahkan",
          },
        ],
      },
      {
        slug: "learning-media-platform",
        index: "06",
        title: "Platform media pembelajaran dengan model rekomendasi",
        context: "Riset · PKM-AI · Universitas Trunojoyo Madura",
        period: "2025",
        duration: "Riset tim",
        discipline: "React · FastAPI · Agile Scrum",
        summary:
          "Membangun platform media pembelajaran untuk riset sistem rekomendasi: antarmuka React dan Tailwind dengan backend FastAPI, dikembangkan dalam sprint Agile Scrum dan diuji bersama mahasiswa.",
        problem:
          "Mengubah model rekomendasi menjadi media pembelajaran yang benar-benar bisa dipakai mahasiswa, sekaligus membuktikan antarmuka membaik seiring iterasi.",
        approach:
          "Merancang antarmuka React dan Tailwind, menghubungkannya ke backend FastAPI, bekerja dalam sprint Agile Scrum, dan mengukur kegunaan dengan System Usability Scale sebelum mempresentasikan riset.",
        outcome:
          "Antarmuka media pembelajaran yang bekerja di sekitar model rekomendasi, peningkatan SUS yang positif setelah iterasi, serta luaran riset lewat PKM-AI, poster, dan CENIM 2025.",
        metrics: [
          { value: "+16%", label: "Peningkatan SUS setelah iterasi" },
          { value: "React + FastAPI", label: "Stack frontend dan backend" },
          { value: "CENIM 2025", label: "Riset dipresentasikan" },
        ],
        stack: ["React", "Tailwind CSS", "FastAPI", "Agile Scrum", "SUS"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Meja operasi jaringan dengan layar pemantauan dan rak server",
        imagePosition: "80% 45%",
        scene: "web",
        room: "Lab · meja riset dan layar produk",
        roomNote: "Mahasiswa membuka antarmuka React, FastAPI melayani rekomendasi, dan skor SUS mencatat tiap iterasi UX.",
        flow: [
          {
            key: "research",
            short: "Riset",
            title: "Rumuskan masalah belajar",
            detail:
              "Telaah riset rekomendasi, tentukan siapa pengguna medianya, dan daftar perilaku belajar yang harus didukung antarmuka.",
            signal: "BRIEF · kebutuhan pengguna",
          },
          {
            key: "ui",
            short: "UI",
            title: "Rancang antarmuka React",
            detail:
              "Susun layar belajar di React dengan Tailwind: daftar materi, panel rekomendasi, dan kontrol umpan balik yang dibutuhkan mahasiswa.",
            signal: "UI · layar terpetakan",
          },
          {
            key: "api",
            short: "API",
            title: "Hubungkan layanan FastAPI",
            detail:
              "Buka logika rekomendasi lewat endpoint FastAPI dan sambungkan klien React untuk meminta serta menampilkan hasilnya.",
            signal: "API · endpoint aktif",
          },
          {
            key: "sprint",
            short: "Sprint",
            title: "Iterasi dalam Agile Scrum",
            detail:
              "Jalankan sprint pendek: tinjau build bersama tim, pilih layar dengan hambatan terbesar, dan kirim perbaikannya di siklus berikutnya.",
            signal: "SPRINT · siklus tinjau",
          },
          {
            key: "sus",
            short: "Uji SUS",
            title: "Ukur kegunaan bersama mahasiswa",
            detail:
              "Minta peserta menyelesaikan tugas belajar inti, nilai System Usability Scale, lalu bandingkan hasilnya dengan putaran sebelumnya.",
            signal: "SUS · +16% setelah iterasi",
          },
          {
            key: "publish",
            short: "Publikasi",
            title: "Presentasikan luaran riset",
            detail:
              "Dokumentasikan model dan antarmuka, buat poster, dan presentasikan karya melalui PKM-AI serta CENIM 2025.",
            signal: "KARYA · CENIM 2025",
          },
        ],
      },
      {
        slug: "campus-lan",
        index: "07",
        title: "LAN kampus tiga lantai dengan segmen per departemen",
        context: "Lab jaringan · Blueprint",
        period: "Blueprint lab",
        duration: "Sudah dirancang · belum dibangun",
        discipline: "VLAN · STP · Routing antar-VLAN",
        summary:
          "Blueprint LAN kampus dengan topologi core–distribution–access: VLAN per departemen, trunk 802.1Q dengan EtherChannel dan STP, routing antar-VLAN dengan DHCP relay, serta ACL di core.",
        problem:
          "Satu jaringan datar membuat broadcast melintasi semua lantai, tamu bisa menjangkau server staf, dan satu loop bisa menjatuhkan gedung.",
        approach:
          "Merencanakan VLAN dan peta kebijakan ACL lebih dulu, lalu switch access dengan port security, trunk redundan ke lapisan distribution, gateway SVI dan DHCP relay di core, serta rute default dan NAT di router tepi.",
        outcome:
          "Desain dan rencana uji siap bangun — isolasi VLAN, routing antar-VLAN, dan uji ACL allow/deny termasuk kasus yang harus gagal — siap dibangun di Packet Tracer.",
        metrics: [
          { value: "3", label: "VLAN: staf, lab, tamu" },
          { value: "CORE-L3", label: "Gateway antar-VLAN dan DHCP relay" },
          { value: "ACL", label: "Diterapkan di core" },
        ],
        stack: ["Cisco Packet Tracer", "VLAN", "802.1Q", "EtherChannel", "STP", "ACL"],
        image: "/stock/rack-panel.jpg",
        imageAlt: "Network and server cabling wired into a patch panel",
        imagePosition: "50% 55%",
        scene: "campus",
        room: "Lemari kabel kampus dan rak core",
        roomNote:
          "Departemen masuk ke switch access, trunk naik ke distribution, dan core merutekan antar-VLAN sebelum tepi mencapai ISP.",
        flow: [
          {
            key: "plan",
            short: "Rencana",
            title: "Petakan kebijakan VLAN dan ACL",
            detail:
              "Sebelum konfigurasi: daftar departemen, ID VLAN, subnet, dan segmen mana boleh menjangkau segmen mana — peta kebijakan dulu.",
            signal: "RENCANA · peta VLAN + ACL",
          },
          {
            key: "topology",
            short: "Topologi",
            title: "Sambungkan core, distribution, dan access",
            detail:
              "Switch access per lantai mengisi switch distribution lewat trunk bundle; distribution uplink redundan ke core, dan core menuju router tepi.",
            signal: "LINK · core–dist–access",
          },
          {
            key: "vlan",
            short: "VLAN",
            title: "Pisahkan port access dan trunk",
            detail:
              "Tetapkan port access ke satu VLAN, aktifkan port security, dan tag hanya VLAN yang diizinkan pada trunk 802.1Q dengan native VLAN bukan default.",
            signal: "L2 · 802.1Q · port-security",
          },
          {
            key: "route",
            short: "Rute",
            title: "Gateway antar-VLAN dan DHCP relay",
            detail:
              "Taruh gateway di SVI pada core dan relay permintaan DHCP tiap subnet ke server pusat agar semua VLAN dapat alamat.",
            signal: "L3 · SVI · ip helper",
          },
          {
            key: "edge",
            short: "Tepi",
            title: "Rute default dan NAT di tepi",
            detail:
              "Beri router tepi rute default ke ISP dan NAT/PAT untuk subnet kampus — tanpa NAT itu baru desain, belum layanan internet.",
            signal: "TEPI · default · PAT",
          },
          {
            key: "verify",
            short: "Uji",
            title: "Buktikan ACL dengan uji yang harus gagal",
            detail:
              "Uji tamu ke staf di tcp/3389 (harus gagal), staf ke server, akses internet, dan isolasi VLAN; catat output nyata sebagai bukti.",
            signal: "UJI · lulus + negatif",
          },
        ],
      },
      {
        slug: "ospf-multi-site",
        index: "08",
        title: "Kantor pusat plus tiga cabang pada OSPF multi-area",
        context: "Lab jaringan · Blueprint",
        period: "Blueprint lab",
        duration: "Sudah dirancang · belum dibangun",
        discipline: "OSPF · ABR · Failover",
        summary:
          "Blueprint kantor pusat dan tiga cabang: OSPF di empat area dengan HQ sebagai ABR, transit link /30, ringkasan rute, link utama dan cadangan berbasis cost, autentikasi MD5, dan DHCP relay.",
        problem:
          "Tiap cabang hanya tahu rute statis ke HQ; saat transit link putus, trafik mati bukan pindah ke cadangan, dan tabel rute terus membengkak.",
        approach:
          "Merencanakan transit link /30 dan loopback lebih dulu, lalu adjacensi OSPF di area 0 pada HQ dan area 1–3 pada cabang, passive interface di port LAN, rute default ke ISP, cost link yang diatur dengan ringkasan ABR, autentikasi MD5, dan DHCP relay.",
        outcome:
          "Rencana terdokumentasi dengan hasil uji yang diharapkan — adjacensi Full, rute ringkas terlihat, failover link utama/cadangan, dan uji negatif bahwa trafik tamu tetap lewat ISP-B — siap dibangun di Packet Tracer atau GNS3.",
        metrics: [
          { value: "4", label: "Area OSPF, HQ sebagai ABR" },
          { value: "/16", label: "Rute ringkas di ABR" },
          { value: "MD5", label: "Autentikasi adjacensi" },
        ],
        stack: [
          "Packet Tracer / GNS3",
          "OSPF multi-area",
          "ABR",
          "Ringkasan rute",
          "Autentikasi MD5",
          "DHCP relay",
        ],
        image: "/stock/field-tech.jpg",
        imageAlt: "Field engineer working on fibre-optic connections at a network cabinet",
        imagePosition: "50% 45%",
        scene: "ospf",
        room: "Rak kantor pusat dan link WAN cabang",
        roomNote:
          "Loopback cabang masuk ke HQ lewat transit link /30; HQ meringkasnya ke area 0 dan mengiklankan rute default ke ISP.",
        flow: [
          {
            key: "ip-plan",
            short: "IP plan",
            title: "Susun loopback dan link /30",
            detail:
              "Tetapkan loopback per router dan /30 untuk setiap transit link, dengan HQ sebagai ABR tiap area cabang, sebelum menyentuh OSPF.",
            signal: "RENCANA · link /30",
          },
          {
            key: "adjacency",
            short: "Tetangga",
            title: "Bangun tetangga OSPF",
            detail:
              "Masukkan link cabang ke area 1–3 dan HQ ke area 0; set passive-interface di port LAN agar hanya transit link membentuk adjacensi.",
            signal: "OSPF · tetangga Full",
          },
          {
            key: "default",
            short: "Default",
            title: "Iklankan rute default ke ISP",
            detail:
              "Beri HQ rute default ke ISP dan iklankan ke OSPF dengan default-information originate.",
            signal: "DEFAULT · diiklankan",
          },
          {
            key: "cost",
            short: "Cost",
            title: "Atur cost dan ringkas di ABR",
            detail:
              "Atur cost link agar link utama menang dan cadangan mengambil alih saat gagal; ringkas rentang rute cabang di HQ untuk mengecilkan tabel.",
            signal: "METRIK · cost + ringkasan",
          },
          {
            key: "auth",
            short: "Auth",
            title: "Kunci adjacensi dan relay DHCP",
            detail:
              "Tambahkan autentikasi MD5 antar-peer OSPF dan ip helper di LAN tiap cabang agar klien mencapai server DHCP HQ.",
            signal: "KEAMANAN · MD5 · relay",
          },
          {
            key: "verify",
            short: "Uji",
            title: "Uji failover dan kasus harus gagal",
            detail:
              "Matikan link utama dan pastikan link cadangan membawa trafik serta rute kembali saat failback; pastikan trafik tamu tetap lewat ISP-B.",
            signal: "UJI · failover + tamu",
          },
        ],
      },
      {
        slug: "dual-isp-policy-routing",
        index: "09",
        title: "Failover dual ISP dengan policy routing",
        context: "Lab jaringan · Blueprint",
        period: "Blueprint lab",
        duration: "Sudah dirancang · belum dibangun",
        discipline: "Recursive routing · Mangle · Failover",
        summary:
          "Blueprint router GNS3 + MikroTik dengan dua uplink ISP: recursive routing ke probe health-check, steering berbasis mangle per grup klien, serta failover dan failback otomatis.",
        problem:
          "Satu ISP berarti satu gangguan membuat semua orang offline; membagi trafik per grup secara manual tidak bertahan saat ISP mati.",
        approach:
          "Merencanakan dua uplink WAN dengan rute default rekursif yang dicek probe di belakang tiap ISP, aturan mangle untuk mengarahkan trafik staf, lab, dan tamu, serta aturan firewall/rute yang memindahkan grup ke ISP lain saat gagal dan kembali saat pulih.",
        outcome:
          "Rencana terdokumentasi dengan matriks uji: tiap grup keluar lewat ISP yang ditetapkan, gangguan ISP-A memindahkan staf ke ISP-B dengan packet loss tercatat, dan failback mengembalikan pemetaan — siap dibangun di GNS3.",
        metrics: [
          { value: "2", label: "Uplink ISP dengan probe" },
          { value: "3", label: "Grup trafik diarahkan" },
          { value: "Auto", label: "Failover dan failback" },
        ],
        stack: ["GNS3", "MikroTik CHR", "Recursive routing", "Mangle", "Health probe", "Firewall"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Network operations desk with monitoring screens and a server rack",
        imagePosition: "50% 50%",
        scene: "dualwan",
        room: "Router kantor pusat dengan dua uplink",
        roomNote:
          "Kedua ISP masuk ke MikroTik yang sama; rute rekursif mengikuti health probe dan aturan mangle memilih uplink tiap grup.",
        flow: [
          {
            key: "uplinks",
            short: "Uplink",
            title: "Aktifkan kedua link ISP",
            detail:
              "Beri tiap WAN gateway dan subnet sendiri, uji tiap link sendirian, lalu pasang rute default rekursif dengan probe di belakang tiap ISP.",
            signal: "WAN · 2 uplink siap",
          },
          {
            key: "groups",
            short: "Grup",
            title: "Definisikan grup trafik dan kebijakan",
            detail:
              "Daftar subnet staf, lab/manajemen, dan tamu, lalu tulis kebijakan steering untuk ISP utama dan cadangan tiap grup.",
            signal: "KEBIJAKAN · grup ke ISP",
          },
          {
            key: "steer",
            short: "Arah",
            title: "Tandai dan rute dengan mangle",
            detail:
              "Tandai koneksi baru per grup, rutekan trafik bertanda dengan routing mark, dan pastikan tiap grup benar-benar keluar lewat ISP yang ditetapkan.",
            signal: "MANGLE · routing mark",
          },
          {
            key: "probe",
            short: "Probe",
            title: "Probe di belakang tiap ISP",
            detail:
              "Gunakan probe melewati gateway ISP agar gangguan upstream terdeteksi, bukan hanya gateway lokal mati; kaitkan distance rute dengan hasil probe.",
            signal: "HEALTH · probe upstream",
          },
          {
            key: "failover",
            short: "Failover",
            title: "Failover, lalu failback",
            detail:
              "Matikan ISP-A: staf harus pindah ke ISP-B dengan loss tercatat, lalu kembali ke ISP-A setelah pulih; trafik tamu harus tetap di ISP-B.",
            signal: "FAILOVER · loss tercatat",
          },
          {
            key: "verify",
            short: "Uji",
            title: "Uji dengan traceroute dan log",
            detail:
              "Trace tiap grup dari klien ke internet, pastikan ISP keluar sebelum, selama, dan sesudah gangguan, lalu catat semua hasil di tabel bukti.",
            signal: "UJI · egress per grup",
          },
        ],
      },
      {
        slug: "site-to-site-vpn",
        index: "10",
        title: "VPN IPsec site-to-site antara HQ dan cabang",
        context: "Lab jaringan · Blueprint",
        period: "Blueprint lab",
        duration: "Sudah dirancang · belum dibangun",
        discipline: "IPsec · IKEv2 · Pengecualian NAT",
        summary:
          "Blueprint VPN IPsec site-to-site: proposal IKE fase 1 dan 2, ACL interesting traffic, pengecualian NAT, dan tunnel terutekan agar LAN HQ dan cabang saling menjangkau secara privat lewat internet.",
        problem:
          "Cabang perlu database dan file server HQ, tetapi mengirim trafik LAN lewat internet terbuka tidak aman dan menyewa jalur privat mahal.",
        approach:
          "Merencanakan subnet LAN dan endpoint tunnel lebih dulu, lalu proposal IKEv2/ESP, mencocokkan interesting traffic, mengecualikan trafik VPN dari NAT, dan merutekan subnet remote lewat tunnel dengan keepalive.",
        outcome:
          "Rencana terdokumentasi dengan daftar cek handshake: fase 1 dan 2 naik, counter SA bertambah, ping lintas tunnel, dan uji bahwa akses LAN langsung gagal saat tunnel mati — siap dibangun di GNS3.",
        metrics: [
          { value: "IKEv2", label: "Proposal fase 1 dan 2" },
          { value: "ESP", label: "Tunnel terenkripsi antar-site" },
          { value: "NAT-T", label: "UDP 4500 untuk traversal NAT" },
        ],
        stack: ["GNS3", "IPsec", "IKEv2", "ESP", "Pengecualian NAT", "Cisco / MikroTik"],
        image: "/stock/dc-corridor.jpg",
        imageAlt: "Rows of server racks along a data-centre aisle",
        imagePosition: "50% 50%",
        scene: "vpn",
        room: "Router tepi HQ dan router cabang lewat internet",
        roomNote:
          "Trafik LAN cabang dicocokkan ACL, dikecualikan dari NAT, dan dienkripsi ke tunnel menuju tepi HQ.",
        flow: [
          {
            key: "plan",
            short: "Rencana",
            title: "Definisikan site, subnet, dan endpoint",
            detail:
              "Tulis kedua subnet LAN, endpoint publik, dan host yang diizinkan — ACL interesting traffic berasal dari daftar ini.",
            signal: "RENCANA · LAN + endpoint",
          },
          {
            key: "phase1",
            short: "Fase 1",
            title: "Sepakati parameter IKE",
            detail:
              "Cocokkan IKEv2, enkripsi, integritas, grup DH, dan autentikasi di kedua tepi; naikkan SA ISAKMP ke quick mode.",
            signal: "IKE · QM terbentuk",
          },
          {
            key: "phase2",
            short: "Fase 2",
            title: "Bangun tunnel ESP",
            detail:
              "Cocokkan transform set, lifetime, dan perfect forward secrecy, lalu pastikan SA IPsec naik dan counter mulai bertambah.",
            signal: "IPSEC · SA naik",
          },
          {
            key: "nat",
            short: "NAT",
            title: "Kecualikan trafik VPN dari NAT",
            detail:
              "Taruh pernyataan deny sebelum aturan PAT agar trafik yang cocok ACL masuk tunnel, bukan diterjemahkan.",
            signal: "NAT · bypass ACL",
          },
          {
            key: "route",
            short: "Rute",
            title: "Rutekan subnet remote",
            detail:
              "Rutekan subnet cabang lewat tunnel di kedua sisi dan tambahkan keepalive agar tunnel jatuh saat peer hilang.",
            signal: "RUTE · remote via tunnel",
          },
          {
            key: "verify",
            short: "Uji",
            title: "Ping lintas tunnel, lalu buktikan isolasi",
            detail:
              "Ping host HQ dari cabang dan pastikan counter enkripsi bertambah; matikan tunnel dan tunjukkan akses langsung gagal sebagai uji negatif.",
            signal: "UJI · tunnel + negatif",
          },
        ],
      },
      {
        slug: "firewall-dmz",
        index: "11",
        title: "Firewall tepi dengan DMZ tersegmen",
        context: "Lab jaringan · Blueprint",
        period: "Blueprint lab",
        duration: "Sudah dirancang · belum dibangun",
        discipline: "Zona · Aturan stateful · DMZ",
        summary:
          "Blueprint firewall inti dengan zona inside, DMZ, dan outside: default deny antar-zona, server publik hanya bisa dijangkau di port aslinya, dan log untuk trafik yang diblokir.",
        problem:
          "Server web dan mail berada di LAN datar yang sama dengan PC staf; satu server terkompromi membuka seluruh jaringan internal.",
        approach:
          "Merencanakan zona dan matriks aturan lebih dulu: inside ke outside untuk trafik pengguna, outside ke DMZ hanya port yang dipublikasikan, DMZ ke inside diblokir, balasan stateful diizinkan, dengan log dan default deny di setiap pasangan zona.",
        outcome:
          "Matriks aturan dan rencana uji terdokumentasi — akses web dan mail yang diizinkan, DMZ ke inside dan akses admin langsung inside ke DMZ diblokir — siap dibangun di GNS3.",
        metrics: [
          { value: "3", label: "Zona: inside, DMZ, outside" },
          { value: "Default deny", label: "Di setiap pasangan zona" },
          { value: "Logged", label: "Trafik diblokir tercatat" },
        ],
        stack: ["GNS3", "MikroTik CHR", "Zona", "Firewall stateful", "NAT", "Logging"],
        image: "/stock/dc-corridor.jpg",
        imageAlt: "Rows of server racks along a data-centre aisle",
        imagePosition: "50% 50%",
        scene: "firewall",
        room: "Firewall tepi antara LAN, DMZ, dan internet",
        roomNote:
          "Firewall satu-satunya jalan antar-zona: pengguna inside keluar ke internet, internet hanya mencapai DMZ di port yang dipublikasikan, dan DMZ tak bisa memulai koneksi ke dalam.",
        flow: [
          {
            key: "zones",
            short: "Zona",
            title: "Pisahkan inside, DMZ, dan outside",
            detail:
              "Tetapkan zona tiap interface: LAN adalah inside, server adalah DMZ, link ISP adalah outside — tidak ada yang menumpang di firewall sendiri.",
            signal: "RENCANA · 3 zona",
          },
          {
            key: "matrix",
            short: "Kebijakan",
            title: "Tulis matriks aturan lebih dulu",
            detail:
              "Putuskan aliran yang diizinkan dan default deny: inside ke outside izinkan, outside ke DMZ hanya port publik, DMZ ke inside tolak, DMZ ke outside tolak.",
            signal: "KEBIJAKAN · default deny",
          },
          {
            key: "rules",
            short: "Aturan",
            title: "Terapkan aturan stateful dan NAT",
            detail:
              "Susun aturan izinkan berurutan, MASQUERADE/DNAT untuk akses internet dan publikasi server, serta log paket yang di-drop.",
            signal: "ATURAN · stateful + NAT",
          },
          {
            key: "publish",
            short: "Publikasi",
            title: "Buka hanya port yang asli",
            detail:
              "Teruskan 80/443 ke web server dan port mail ke mail server di DMZ — tidak ada yang lain masuk dari luar.",
            signal: "DNAT · port publik",
          },
          {
            key: "audit",
            short: "Audit",
            title: "Uji dari tiap zona",
            detail:
              "Dari luar cek 80/443 jalan dan 22/3389 gagal; dari DMZ coba jangkau host inside; dari inside jangkau internet; baca log.",
            signal: "UJI · izin + tolak",
          },
          {
            key: "harden",
            short: "Harden",
            title: "Log, tinjau, dan dokumentasikan",
            detail:
              "Pertahankan log pada drop, catat aturan dengan komentar, dan simpan ekspor sebagai bukti kebijakan keamanan.",
            signal: "BUKTI · aturan + log",
          },
        ],
      },
      {
        slug: "qos-voip-cctv-data",
        index: "12",
        title: "QoS yang menjaga voice dan CCTV tetap lancar saat beban penuh",
        context: "Lab jaringan · Blueprint",
        period: "Blueprint lab",
        duration: "Sudah dirancang · belum dibangun",
        discipline: "Klasifikasi · Queueing · Pengukuran",
        summary:
          "Blueprint QoS pada router MikroTik: klasifikasikan VoIP, CCTV, dan data dengan mangle mark, masukkan ke antrean dengan prioritas dan batas, lalu ukur jitter, delay, dan bandwidth di bawah beban.",
        problem:
          "Satu uplink yang penuh membuat panggilan terputus-putus dan stream CCTV tersendat, sementara unduhan besar menghabiskan bandwidth.",
        approach:
          "Merencanakan kelas trafik dan anggaran bit lebih dulu, lalu menandai port VoIP dan SIP, stream CCTV, dan data massal, membangun antrean dengan prioritas dan ceiling, serta menulis matriks uji jitter, delay, dan throughput.",
        outcome:
          "Rencana QoS dan tabel pengukuran terdokumentasi — jitter dan delay VoIP sebelum/sesudah, kelancaran CCTV saat unduhan besar berjalan — siap dibangun di GNS3.",
        metrics: [
          { value: "3", label: "Kelas: VoIP, CCTV, data" },
          { value: "Prioritas", label: "Voice di depan data" },
          { value: "Terukur", label: "Jitter, delay, throughput" },
        ],
        stack: ["GNS3", "MikroTik CHR", "Mangle", "Antrean", "Prioritas dan batas", "Matriks uji"],
        image: "/stock/field-tech.jpg",
        imageAlt: "Field engineer working on fibre-optic connections at a network cabinet",
        imagePosition: "25% 45%",
        scene: "qos",
        room: "Uplink cabang yang dipakai bersama voice, CCTV, dan data",
        roomNote:
          "Ketiga kelas trafik berbagi satu uplink; prioritas dan batas antrean menentukan siapa yang tetap dapat bagian saat link penuh.",
        flow: [
          {
            key: "classes",
            short: "Kelas",
            title: "Namai trafik dan anggarannya",
            detail:
              "Daftar VoIP (port RTP/SIP), stream CCTV, dan data massal, lalu tetapkan target dan ceiling tiap kelas sebelum konfigurasi.",
            signal: "RENCANA · anggaran kelas",
          },
          {
            key: "marks",
            short: "Tandai",
            title: "Klasifikasikan dengan mangle mark",
            detail:
              "Tandai tiap kelas di mangle — port untuk RTP/SIP, address list untuk CCTV, connection mark untuk data — dan pastikan paket kena mark.",
            signal: "MANGLE · mark kena",
          },
          {
            key: "queue",
            short: "Antrean",
            title: "Bangun prioritas dan batas",
            detail:
              "Pakai antrean dengan prioritas untuk VoIP, bandwidth cadangan untuk CCTV, dan ceiling untuk data agar satu unduhan tidak membuat yang lain kelaparan.",
            signal: "QUEUE · prioritas + ceil",
          },
          {
            key: "load",
            short: "Beban",
            title: "Dorong link sampai batasnya",
            detail:
              "Isi uplink dengan trafik massal dan cek bahwa mark dan antrean tetap melayani voice dan CCTV dalam batasnya.",
            signal: "BEBAN · link penuh",
          },
          {
            key: "measure",
            short: "Ukur",
            title: "Catat jitter, delay, dan loss",
            detail:
              "Jalankan uji ping dan jitter untuk voice serta uji throughput untuk data sebelum dan sesudah QoS, lalu tulis angka nyata di tabel.",
            signal: "METRIK · jitter + delay",
          },
          {
            key: "verify",
            short: "Uji",
            title: "Bandingkan dengan target",
            detail:
              "Bandingkan hasil ukur dengan target tiap kelas; antrean yang ada tetapi tak pernah kena paket bukan hasil QoS.",
            signal: "UJI · target vs nyata",
          },
        ],
      },
      {
        slug: "noc-monitoring-automation",
        index: "13",
        title: "Pipeline monitoring dan otomasi NOC",
        context: "Lab jaringan · Blueprint",
        period: "Blueprint lab",
        duration: "Sudah dirancang · belum dibangun",
        discipline: "SNMP · Zabbix · Backup konfigurasi",
        summary:
          "Blueprint stack monitoring dan otomasi: polling SNMP dan trap ke Zabbix, alerting dan eskalasi, backup konfigurasi terjadwal dengan deteksi perubahan, serta runbook insiden.",
        problem:
          "Gangguan perangkat baru ketahuan saat pengguna komplain, bandwidth dan CPU tidak terpantau, dan konfigurasi hilang saat perangkat rusak karena tak pernah di-backup.",
        approach:
          "Merencanakan apa yang di-poll lebih dulu — OID SNMP per perangkat untuk interface, CPU, RAM, dan uptime — lalu template dan trigger host Zabbix, penerima trap, backup konfigurasi terjadwal dengan checksum, serta skenario failover dan insiden untuk menguji alert.",
        outcome:
          "Rencana monitoring terdokumentasi dengan langkah data-mentah-dulu, skenario alert dan failover, serta bukti (grafik, alert, diff backup) — siap dibangun di Linux dengan Zabbix, SNMP, dan skrip.",
        metrics: [
          { value: "SNMP", label: "Polling dan trap ke Zabbix" },
          { value: "Alert", label: "Terpicu, dieskalasi, ditutup" },
          { value: "Backup", label: "Tangkapan konfigurasi terjadwal" },
        ],
        stack: ["Linux", "Zabbix", "SNMP", "Trap", "Skrip otomasi", "Backup konfigurasi"],
        image: "/stock/noc-desk.jpg",
        imageAlt: "Network operations desk with monitoring screens and a server rack",
        imagePosition: "25% 45%",
        scene: "noc",
        room: "Meja NOC dengan server monitoring dan perangkat terkelola",
        roomNote:
          "Perangkat menjawab polling SNMP dan mengirim trap ke monitor; penjadwal menarik salinan tiap konfigurasi ke penyimpanan backup.",
        flow: [
          {
            key: "raw",
            short: "Data mentah",
            title: "Poll perangkat sebelum dashboard",
            detail:
              "Aktifkan SNMP di router dan switch, kumpulkan interface, CPU, RAM, dan uptime ke file teks mentah dulu — belum ada dashboard sebelum datanya terbukti.",
            signal: "DATA · SNMP mentah jalan",
          },
          {
            key: "monitor",
            short: "Monitor",
            title: "Bangun host, item, dan trigger",
            detail:
              "Buat host Zabbix dengan template SNMP, ambang untuk link, CPU, dan disk, serta trigger untuk tiap kondisi penting.",
            signal: "ZABBIX · trigger siap",
          },
          {
            key: "traps",
            short: "Trap",
            title: "Tangkap gangguan saat terjadi",
            detail:
              "Konfigurasi penerima trap, kirim trap uji untuk link down dan CPU tinggi, serta pastikan alert tiba dan dieskalasi ke kanal on-call.",
            signal: "TRAP · alert tiba",
          },
          {
            key: "backup",
            short: "Backup",
            title: "Backup konfigurasi terjadwal",
            detail:
              "Jadwalkan tangkap konfigurasi per perangkat, simpan dengan timestamp dan checksum, dan tandai bila konfigurasi berubah sejak jalan terakhir.",
            signal: "BACKUP · diff + checksum",
          },
          {
            key: "runbook",
            short: "Runbook",
            title: "Tulis langkah insiden dan failover",
            detail:
              "Dokumentasikan apa yang dicek dan siapa yang dihubungi untuk link down, ISP putus, dan perangkat crash, serta perilaku monitoring saat failover.",
            signal: "RUNBOOK · langkah on-call",
          },
          {
            key: "verify",
            short: "Uji",
            title: "Buktikan alert dengan gangguan",
            detail:
              "Cabut link, putus jalur ISP, dan ubah konfigurasi; setiap skenario harus memicu alert yang tepat dan mencatat bukti.",
            signal: "UJI · alert + bukti",
          },
        ],
      },
    ],
  },
  profile: {
    eyebrow: "03 / PROFIL — DATA DIRI",
    title: { before: "Orang di balik ", em: "rak jaringan." },
    intro:
      "Lulusan Teknik Informatika dengan pengalaman on-site di jaringan, server, CCTV, dan perangkat TI lapangan di PT Pertamina Patra Niaga MOR V Jatimbalinus.",
    cardAria: "Kartu identitas profil",
    cardLabel: "Berkas profil",
    cardIdLabel: "ID //",
    cardRole: "On-Site Engineer",
    cardFocus: "Jaringan & Infrastruktur TI",
    cardStatus: "Tersedia",
    availability: "Terbuka untuk peran jaringan & infrastruktur TI",
    place: "Indonesia",
    summary: [
      "Saya memasang, mengonfigurasi, dan merawat infrastruktur jaringan dan TI — switch, router, perangkat MikroTik, server, CCTV, hingga perangkat digitalisasi lapangan — serta menjaga kerapian kabel dan dokumentasi agar mudah diikuti orang berikutnya.",
      "Pekerjaan terbaru saya di PT Pertamina Patra Niaga MOR V Jatimbalinus: engineering on-site untuk CCTV dan ruang server, serta audit lapangan server SPBU, perangkat jaringan, dan modul digitalisasi.",
    ],
    details: [
      { label: "Domisili", value: "Indonesia · WIB (UTC+7)" },
      { label: "Pendidikan", value: "S1 Teknik Informatika, Universitas Trunojoyo Madura · IPK 3.64/4" },
      { label: "Fokus", value: "Jaringan (LAN/WAN, VLAN, NAT, MikroTik), infrastruktur server & CCTV, basis data" },
      { label: "Sertifikasi", value: "BNSP Teknisi Jaringan Komputer Muda" },
      { label: "Bahasa", value: "Indonesia · Inggris (teknis)" },
      { label: "Gaya kerja", value: "Praktis di lapangan, dokumentasi rapi, siap operasional 24/7" },
    ],
    clockLabel: "Waktu lokal",
    clockLocale: "id-ID",
    replyTitle: "Waktu balasan",
    replyBody: "Dalam satu hari kerja, 09.00–18.00 WIB, Senin–Jumat.",
  },
  skills: {
    eyebrow: "04 / KEAHLIAN",
    title: { before: "Dari topologi jaringan ", em: "hingga skema basis data." },
    intro:
      "Empat bidang praktik: jaringan dan keamanan, sistem di lapangan, web dan basis data, serta alat yang menjaga perubahan tetap tercatat. Pilih domain, lalu coba lab-nya.",
    tabsAria: "Domain keahlian",
    levels: { Expert: "Ahli", Advanced: "Lanjut", Working: "Menengah" },
    levelAria: (name, level, score) => `${name}: ${level}, ${score} dari 100`,
    domains: [
      {
        id: "networking",
        index: "A",
        name: "Jaringan & keamanan",
        short: "Jaringan & keamanan",
        tagline: "Topologi yang terdokumentasi lebih mudah dioperasikan dan diamankan.",
        description:
          "Administrasi LAN/WAN, konfigurasi router dan switch, serta dasar firewall untuk akses tersegmentasi dan terkendali.",
        skills: [
          { name: "Administrasi jaringan LAN/WAN", level: "Advanced", score: 84 },
          { name: "Konfigurasi routing, VLAN & NAT", level: "Advanced", score: 85 },
          { name: "Konfigurasi MikroTik", level: "Advanced", score: 82 },
          { name: "Firewall & keamanan jaringan", level: "Working", score: 76 },
          { name: "Dasar fiber optik", level: "Working", score: 72 },
        ],
      },
      {
        id: "infrastructure",
        index: "B",
        name: "Sistem & infrastruktur lapangan",
        short: "Sistem & TI lapangan",
        tagline: "Kalau dirakit, dikabeli, atau dipantau, semuanya harus tercatat.",
        description:
          "Instalasi dan perawatan server, CCTV, dan perangkat lapangan agar operasional harian tetap jalan sepanjang waktu.",
        skills: [
          { name: "Instalasi server Linux Ubuntu", level: "Advanced", score: 82 },
          { name: "Instalasi CCTV, junction box & display", level: "Advanced", score: 84 },
          { name: "Troubleshooting perangkat keras server & jaringan", level: "Advanced", score: 83 },
          { name: "Perangkat digitalisasi SPBU (ATG, POS)", level: "Working", score: 76 },
          { name: "Perawatan perangkat keras PC & laptop", level: "Advanced", score: 80 },
        ],
      },
      {
        id: "web-data",
        index: "C",
        name: "Web & basis data",
        short: "Web & basis data",
        tagline: "Antarmuka dan data yang benar-benar bisa diandalkan.",
        description:
          "Antarmuka front-end dan basis data relasional yang dibangun, dimigrasikan, dibackup, dan didokumentasikan.",
        skills: [
          { name: "React & Next.js", level: "Advanced", score: 82 },
          { name: "Tailwind CSS & Bootstrap", level: "Advanced", score: 82 },
          { name: "Pengembangan web PHP", level: "Working", score: 76 },
          { name: "MySQL & PostgreSQL", level: "Advanced", score: 80 },
          { name: "Python & FastAPI", level: "Working", score: 75 },
        ],
      },
      {
        id: "tools",
        index: "D",
        name: "Alat & kolaborasi",
        short: "Alat & alur kerja",
        tagline: "Pekerjaan tercatat, perubahan ditinjau, temuan ditulis.",
        description:
          "Kebiasaan version control, pelacakan tugas, dan dokumentasi dari riset, magang, dan audit lapangan.",
        skills: [
          { name: "Git & GitHub Actions", level: "Advanced", score: 80 },
          { name: "Trello & Jira", level: "Advanced", score: 80 },
          { name: "Postman", level: "Working", score: 75 },
          { name: "Dokumentasi teknis", level: "Advanced", score: 85 },
          { name: "Agile Scrum & pengujian SUS", level: "Advanced", score: 82 },
        ],
      },
    ],
  },
  lab: {
    eyebrow: "Lab routing & switching",
    badge: "LAB / 01",
    title: "Telusuri paket sebelum mengubah konfigurasi.",
    description:
      "Topologi mini. Pilih tujuan dan jalankan trace untuk melihat jalur kebijakan, latensi tiap hop, dan egress.",
    destinationsAria: "Tujuan",
    idle: "siaga",
    tracing: "Menelusuri…",
    runTrace: "Jalankan trace",
    runAgain: "Ulangi",
    outputLabel: "Keluaran trace",
    resolving: "mencari hop pertama…",
    hopCount: (revealed, total) => `hop ${revealed} dari ${total}`,
    hint: (destination, from) =>
      `Tujuan ${destination} dari ${from}. Tekan [trace] untuk menelusuri jalur.`,
    resolvingAria: "Memetakan jalur",
    topologyAria: (from, destination, path) =>
      `Topologi jaringan, jalur yang ditelusuri dari ${from} ke ${destination}${
        path ? `: ${path}` : ""
      }. Geser ke samping di layar kecil.`,
    resultStrong: "Jalur terbentuk.",
    resultTail: "Tidak ada paket di-drop kebijakan, tidak ada jalur balik asimetris.",
    scenarios: [
      {
        id: "dc-core",
        label: "DC-CORE-01",
        from: "Kantor pusat · Jakarta",
        destination: "DC-CORE-01",
        path: ["edge", "fw", "core", "dc"],
        hops: [
          { node: "edge", name: "EDGE-01", ip: "10.10.0.1", rtt: "1 ms", note: "masuk · cocok kebijakan" },
          { node: "fw", name: "FW-HA", ip: "10.10.0.9", rtt: "2 ms", note: "izin · zona 0 → 1" },
          { node: "core", name: "CORE-01", ip: "10.20.0.1", rtt: "4 ms", note: "EVPN · vni 10400" },
          { node: "dc", name: "DC-CORE", ip: "10.30.0.1", rtt: "18 ms", note: "keluar · vlan layanan 210" },
        ],
        summary: "4 hop · 18 ms · 0% loss",
      },
      {
        id: "branch-14",
        label: "BRANCH-14",
        from: "Kantor pusat · Jakarta",
        destination: "BRANCH-14 · Surabaya",
        path: ["edge", "wan", "branch"],
        hops: [
          { node: "edge", name: "EDGE-01", ip: "10.10.0.1", rtt: "1 ms", note: "masuk · cocok kebijakan" },
          { node: "wan", name: "WAN-EDGE", ip: "10.40.0.1", rtt: "11 ms", note: "SD-WAN · jalur internet-1" },
          { node: "branch", name: "BRANCH-14", ip: "10.50.14.1", rtt: "14 ms", note: "keluar · vlan toko 14" },
        ],
        summary: "3 hop · 14 ms · 0% loss",
      },
      {
        id: "dr-site",
        label: "DR-SITE",
        from: "Kantor pusat · Jakarta",
        destination: "DR-SITE · Batam",
        path: ["edge", "fw", "core", "dc", "dr"],
        hops: [
          { node: "edge", name: "EDGE-01", ip: "10.10.0.1", rtt: "1 ms", note: "masuk · cocok kebijakan" },
          { node: "fw", name: "FW-HA", ip: "10.10.0.9", rtt: "2 ms", note: "izin · zona 0 → 1" },
          { node: "core", name: "CORE-01", ip: "10.20.0.1", rtt: "4 ms", note: "EVPN · vni 10400" },
          { node: "dc", name: "DC-CORE", ip: "10.30.0.1", rtt: "17 ms", note: "replikasi · mulai sinkron" },
          { node: "dr", name: "DR-SITE", ip: "10.60.0.1", rtt: "24 ms", note: "keluar · vlan replikasi 900" },
        ],
        summary: "5 hop · 24 ms · 0% loss",
      },
    ],
  },
  about: {
    eyebrow: "05 / TENTANG SAYA",
    title: { before: "Jaringan andal dimulai dari ", em: "kerja yang rapi." },
    intro:
      "Cara saya bekerja di lapangan, di ruang server, dan di belakang meja — serta apa yang saya periksa sebelum perangkat dijalankan.",
    bannerCaption: "Gbr. 04 — tempat diagram bertemu rak",
    stockPhoto: "Foto stok · Pixabay",
    bannerAlt: "Deretan rak server di sepanjang lorong pusat data",
    bannerUnavailable:
      "Foto ruang server belum bisa dimuat. Bagian di bawah tetap bisa dibaca selama jaringan pulih.",
    copy: [
      "Saya lulusan Teknik Informatika Universitas Trunojoyo Madura (IPK 3.64/4) yang memulai karier dari pengembangan web dan administrasi basis data, lalu beralih ke pekerjaan jaringan dan infrastruktur TI di lapangan.",
      "Saat ini saya bekerja sebagai on-site engineer di PT Pertamina Patra Niaga MOR V Jatimbalinus: memasang dan mengonfigurasi CCTV, server, junction box, dan perangkat display, menangani troubleshooting perangkat keras server dan jaringan, serta menjaga kerapian dan keamanan kabel antara perangkat lapangan dan ruang server.",
      "Sebelumnya saya mengaudit server SPBU dan perangkat digitalisasi, mendukung PC karyawan serta sistem ERP, dan membangun platform web kampus dengan React, Tailwind, dan FastAPI. Saya menyukai pekerjaan yang terdokumentasi, teruji, dan mudah dilanjutkan orang berikutnya.",
    ],
    quote: "“Kalau kabel rapi dan dokumennya benar, separuh masalah jaringan sudah selesai.”",
    quoteCite: "— Catatan kerja, ditempel di atas meja",
    principlesAria: "Prinsip kerja",
    principles: [
      {
        index: "01",
        title: "Catat setiap perubahan",
        body: "Setiap port, kabel, dan perangkat punya label dan catatan, jadi orang berikutnya tidak perlu menebak.",
      },
      {
        index: "02",
        title: "Uji sebelum mengklaim",
        body: "Dari audit server hingga pengujian usability SUS, temuan berasal dari pengecekan dan pengukuran, bukan asumsi.",
      },
      {
        index: "03",
        title: "Jaga tetap jalan 24/7",
        body: "Rawat, pantau, dan rapikan sebelum ada yang gagal saat operasional sedang berjalan.",
      },
    ],
  },
  record: {
    eyebrow: "06 / REKAM JEJAK",
    title: { before: "Pengalaman, pendidikan, dan ", em: "penghargaan." },
    intro:
      "Peran di operasional jaringan, dukungan TI, pengembangan web, dan riset — lengkap dengan pendidikan, sertifikasi, dan penghargaan di belakangnya.",
    experienceLabel: "Pengalaman",
    timeline: [
      {
        period: "Feb 2026 — Sekarang",
        role: "IT Support · Engineering On-Site",
        place: "PT Merpati Putih Jaya — PT Pertamina Patra Niaga MOR V Jatimbalinus",
        points: [
          "Memasang dan mengonfigurasi kamera CCTV, server, junction box, dan perangkat display di area MOR V.",
          "Melakukan perawatan rutin dan troubleshooting perangkat keras server serta jaringan CCTV agar operasional keamanan stabil 24/7.",
          "Menjaga kerapian kabel lapangan ke server dan keamanan konektivitas jaringan.",
        ],
      },
      {
        period: "Mei 2026 — Jul 2026",
        role: "Surveyor Perangkat IT · DIGI SPBU",
        place: "PT Kinanti Strategi Utama — PT Pertamina Patra Niaga MOR V Jatimbalinus · Kediri, Madiun & Magetan",
        points: [
          "Melakukan inspeksi dan pengujian performa server SPBU di tiap lokasi.",
          "Mengaudit infrastruktur jaringan dan perangkat digitalisasi: switch, router, modul ATG dan POS.",
          "Menyusun berita acara pengecekan resmi dan catatan audit.",
        ],
      },
      {
        period: "Jan 2026 — Feb 2026",
        role: "IT Support Technician",
        place: "PT Rexline Engineering Indonesia",
        points: [
          "Merawat dan men-troubleshoot PC serta laptop karyawan agar performa tetap andal.",
          "Mengelola instalasi dan pembaruan perangkat lunak serta memberi dukungan teknis internal yang responsif.",
          "Mendukung operasional harian dan pengguna pada sistem ERP perusahaan.",
        ],
      },
      {
        period: "Sep 2024 — Agu 2025",
        role: "Front-End Developer Intern · Research Assistant",
        place: "LPPM, Universitas Trunojoyo Madura",
        points: [
          "Merancang UI platform pembelajaran berbasis web tentang sistem rekomendasi, dibangun dengan React JS, Tailwind CSS, dan FastAPI.",
          "Membuat poster dan materi visual untuk diseminasi riset.",
          "Menguji platform dengan System Usability Scale (SUS): peningkatan 16% setelah iterasi desain Agile Scrum.",
        ],
      },
      {
        period: "Sep 2023 — Jul 2024",
        role: "Technical Intern · Database Administration",
        place: "Dinas Komunikasi dan Informatika (DISKOMINFO) Sidoarjo",
        points: [
          "Membangun website OPD untuk perangkat daerah Sidoarjo dengan PHP dan Bootstrap.",
          "Memimpin migrasi data situs lama ke basis data MySQL baru untuk memperbaiki pengelolaan data dan performa situs.",
          "Menulis dokumen spesifikasi teknis untuk fitur baru dan peningkatan sistem.",
        ],
      },
      {
        period: "Jan 2022 — Jan 2023",
        role: "Asisten Laboratorium Informatika",
        place: "Universitas Trunojoyo Madura",
        points: [
          "Mengoordinasikan mata praktikum informatika, jadwal, dan komunikasi antara dosen dan mahasiswa.",
          "Menyiapkan materi belajar dan slide presentasi, serta membimbing mahasiswa saat praktikum.",
        ],
      },
    ],
    educationLabel: "Pendidikan",
    education: [
      {
        degree: "Sarjana Teknik Informatika (S1)",
        school: "Universitas Trunojoyo Madura",
        detail: "IPK 3.64 / 4.00",
        period: "Mei 2021 — Sep 2025",
      },
    ],
    certificationsLabel: "Sertifikasi",
    certifications: [
      {
        title: "Teknisi Jaringan Komputer Muda",
        issuer: "BNSP — Badan Nasional Sertifikasi Profesi",
        detail: "Sertifikasi kompetensi",
      },
    ],
    awardsLabel: "Penghargaan & presentasi",
    awards: [
      {
        title: "Penerima Skema Insentif PKM-AI 2025 — Ketua Tim",
        detail:
          "Memimpin perencanaan, implementasi, dan koordinasi riset penerapan Agile Scrum serta pengujian System Usability Scale pada media pembelajaran sistem rekomendasi.",
      },
      {
        title: "Presenter — 6th International Conference CENIM 2025, Surabaya",
        detail:
          "Mempresentasikan makalah “Implementation of Agile Scrum and System Usability Scale Testing in the Development of Learning Media on User-Based and Item-Based Recommendation Models”.",
      },
    ],
  },
  contact: {
    eyebrow: "07 / HUBUNGI SAYA",
    topline: ["HUBUNGI SAYA", "BALASAN DALAM 1 HARI KERJA", "INDONESIA · WIB (UTC+7)"],
    title: { before: "Butuh jaringan atau sistem TI yang ", em: "tetap hidup?" },
    body: "Ceritakan apa yang perlu dipasang, diperbaiki, atau diaudit — perangkat jaringan, server, CCTV, basis data, atau perangkat TI lapangan. Saya membalas dalam satu hari kerja, waktu Jakarta.",
    directLine: "Kontak langsung",
    copyLabels: { idle: "Salin email", copied: "Tersalin", error: "Gagal menyalin" },
    copyAria: "Salin alamat email",
    form: {
      aria: "Ringkasan proyek",
      eyebrow: "Ringkasan proyek",
      range: "01 — 03",
      nameLabel: "Nama",
      namePlaceholder: "Nama Anda",
      emailLabel: "Email",
      emailPlaceholder: "nama@email.com",
      messageLabel: "Apa yang perlu dijaga tetap jalan?",
      messagePlaceholder: "Apa kendalanya, bagaimana dampaknya ke pekerjaan, dan kapan perlu selesai.",
      messageHint: "Beberapa kalimat sudah cukup. Tanpa lampiran, tanpa data sensitif.",
      counter: (length) => `${length} / 20 min`,
      errors: {
        name: "Sebutkan nama yang harus saya balas — minimal 2 karakter.",
        email: "Gunakan email yang valid, misalnya nama@email.com.",
        message: (remaining) => `Tambahkan sedikit detail — masih perlu ${remaining} karakter lagi.`,
      },
      note: "Halaman ini menyiapkan draf email di aplikasi email Anda sendiri. Tidak ada yang dikirim dari sini.",
      submit: "Siapkan email",
      subject: (name) => `Brief jaringan & TI — ${name}`,
      success: {
        eyebrow: "Draf tersusun",
        title: "Ringkasan siap dikirim.",
        body: "Belum ada yang terkirim dari halaman ini. Buka draf di aplikasi email Anda, baca sekali lagi, lalu tekan kirim di sana. Saya membalas dalam satu hari kerja, waktu Jakarta.",
        from: "Dari",
        subject: "Subjek",
        message: "Pesan",
        openDraft: "Buka draf email",
        edit: "Ubah ringkasan",
      },
    },
    footer: { copyright: "© 2026 Alfi Nur Danialin." },
  },
};

export const contentByLocale: Record<Locale, PortfolioContent> = { en, id };
