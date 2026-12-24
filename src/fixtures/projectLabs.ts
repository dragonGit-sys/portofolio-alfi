import type { ProjectScene } from "./profile";

/**
 * Project lab fixtures for the interactive case-study workspace.
 * All positions are world units; the Three.js stage projects them with an
 * orthographic isometric camera. Copy is kept alongside the topology so the
 * lab can render in both English and Indonesian.
 */

export type LabLocale = "en" | "id";
export type LabColor = "blue" | "rose" | "green" | "yellow" | "lilac" | "red" | "steel";
export type LabShape = "block" | "plate" | "cylinder" | "screen" | "cloud" | "people";
export type LabDetail =
  | "switch"
  | "router"
  | "server"
  | "db"
  | "camera"
  | "screen"
  | "folder"
  | "check"
  | "chart"
  | "tag"
  | "tank"
  | "pump"
  | "web";

export type LabCopy = { en: string; id: string };

export type LabNode = {
  id: string;
  label: LabCopy;
  tag: LabCopy;
  pos: [number, number, number];
  size: [number, number, number];
  color: LabColor;
  shape: LabShape;
  detail: LabDetail;
  labelOffset?: [number, number, number];
};

export type LabEdge = {
  id: string;
  from: string;
  to: string;
  /** Zero-based step indices where this link carries animated packets. */
  steps: number[];
};

export type LabStepFocus = {
  focus: string[];
  edges: string[];
};

export type LabMeter = {
  label: LabCopy;
  values: string[];
};

export type LabSpec = {
  scene: ProjectScene;
  shortTitle: LabCopy;
  viewSize: number;
  target: [number, number, number];
  nodes: LabNode[];
  edges: LabEdge[];
  steps: LabStepFocus[];
  meters: LabMeter[];
  watchOut: LabCopy;
  lessons: LabCopy[];
};

const copy = (en: string, id: string): LabCopy => ({ en, id });

export const PROJECT_LABS: Record<ProjectScene, LabSpec> = {
  network: {
    scene: "network",
    shortTitle: copy("Network segmentation", "Segmentasi jaringan"),
    viewSize: 8.7,
    target: [0.25, 0.65, 0.1],
    nodes: [
      {
        id: "clients",
        label: copy("Clients", "Klien"),
        tag: copy("Three segments", "Tiga segmen"),
        pos: [-1.5, 0, 2.15],
        size: [1.9, 0.42, 1.65],
        color: "lilac",
        shape: "people",
        detail: "tag",
      },
      {
        id: "sw",
        label: copy("SW-CORE", "SW-CORE"),
        tag: copy("802.1Q trunk", "Trunk 802.1Q"),
        pos: [0.05, 0, 0.6],
        size: [1.5, 0.95, 1.5],
        color: "blue",
        shape: "block",
        detail: "switch",
      },
      {
        id: "rt",
        label: copy("MikroTik", "MikroTik"),
        tag: copy("Route table", "Tabel rute"),
        pos: [1.5, 0, -0.85],
        size: [1.4, 1.15, 1.4],
        color: "rose",
        shape: "block",
        detail: "router",
      },
      {
        id: "wan",
        label: copy("WAN", "WAN"),
        tag: copy("Internet uplink", "Uplink internet"),
        pos: [2.45, 0, -2.55],
        size: [1.65, 0.72, 1.4],
        color: "yellow",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "vlanA",
        label: copy("VLAN 10", "VLAN 10"),
        tag: copy("Staff", "Staf"),
        pos: [0.75, 0, 2.55],
        size: [0.95, 0.46, 0.95],
        color: "blue",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "vlanB",
        label: copy("VLAN 20", "VLAN 20"),
        tag: copy("Guest", "Tamu"),
        pos: [1.78, 0, 2.22],
        size: [0.95, 0.46, 0.95],
        color: "green",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "vlanC",
        label: copy("VLAN 30", "VLAN 30"),
        tag: copy("IoT", "IoT"),
        pos: [2.72, 0, 1.5],
        size: [0.95, 0.46, 0.95],
        color: "yellow",
        shape: "plate",
        detail: "tag",
      },
    ],
    edges: [
      { id: "clientsSw", from: "clients", to: "sw", steps: [1, 2, 3, 5] },
      { id: "swRt", from: "sw", to: "rt", steps: [2, 3, 4, 5] },
      { id: "rtWan", from: "rt", to: "wan", steps: [4, 5] },
      { id: "swVlanA", from: "sw", to: "vlanA", steps: [3, 5] },
      { id: "swVlanB", from: "sw", to: "vlanB", steps: [3, 5] },
      { id: "swVlanC", from: "sw", to: "vlanC", steps: [3, 5] },
    ],
    steps: [
      {
        focus: ["clients", "sw", "vlanA", "vlanB", "vlanC"],
        edges: [],
      },
      {
        focus: ["clients", "sw", "vlanA", "vlanB", "vlanC"],
        edges: ["clientsSw"],
      },
      {
        focus: ["sw", "rt", "clients", "vlanA", "vlanB", "vlanC"],
        edges: ["clientsSw", "swRt", "swVlanA", "swVlanB", "swVlanC"],
      },
      {
        focus: ["sw", "rt", "vlanA", "vlanB", "vlanC"],
        edges: ["clientsSw", "swVlanA", "swVlanB", "swVlanC"],
      },
      {
        focus: ["rt", "wan", "sw"],
        edges: ["swRt", "rtWan"],
      },
      {
        focus: ["clients", "sw", "rt", "wan", "vlanA", "vlanB", "vlanC"],
        edges: ["clientsSw", "swRt", "rtWan", "swVlanA", "swVlanB", "swVlanC"],
      },
    ],
    meters: [
      {
        label: copy("Segments", "Segmen"),
        values: ["—", "—", "3", "3", "3", "3"],
      },
      {
        label: copy("VLANs", "VLAN"),
        values: ["—", "—", "3", "3", "3", "3"],
      },
      {
        label: copy("Routing", "Routing"),
        values: ["—", "—", "—", "UP", "UP", "UP"],
      },
      {
        label: copy("WAN uplink", "Uplink WAN"),
        values: ["—", "—", "—", "—", "UP", "VERIFIED"],
      },
    ],
    watchOut: copy(
      "An uplink only helps after routing and NAT agree on which segment is allowed out.",
      "Uplink baru berguna setelah routing dan NAT sepakat segmen mana yang boleh keluar.",
    ),
    lessons: [
      copy("Why a flat LAN becomes unmanageable", "Kenapa LAN datar sulit dikelola"),
      copy("Joining clients, switch and router before patching", "Menyambung klien, switch, dan router sebelum patch"),
      copy("Testing each segment after NAT is applied", "Menguji tiap segmen setelah NAT diterapkan"),
    ],
  },

  server: {
    scene: "server",
    shortTitle: copy("Linux web server", "Server web Linux"),
    viewSize: 8.5,
    target: [0.2, 0.65, 0.45],
    nodes: [
      {
        id: "server",
        label: copy("Ubuntu host", "Host Ubuntu"),
        tag: copy("Internal web app", "Aplikasi web internal"),
        pos: [-1.15, 0, 0.75],
        size: [1.8, 1.5, 1.5],
        color: "blue",
        shape: "block",
        detail: "server",
      },
      {
        id: "files",
        label: copy("File layout", "Tata folder"),
        tag: copy("/var/www · /backup", "/var/www · /backup"),
        pos: [-2.05, 0, -0.95],
        size: [1.2, 0.68, 1.2],
        color: "green",
        shape: "block",
        detail: "folder",
      },
      {
        id: "web",
        label: copy("Nginx", "Nginx"),
        tag: copy("HTTP :80", "HTTP :80"),
        pos: [0.65, 0, -0.85],
        size: [1.4, 1.05, 1.4],
        color: "rose",
        shape: "block",
        detail: "web",
      },
      {
        id: "db",
        label: copy("MySQL", "MySQL"),
        tag: copy("Local · :3306", "Lokal · :3306"),
        pos: [2.0, 0, 0.45],
        size: [1.3, 1.1, 1.3],
        color: "yellow",
        shape: "cylinder",
        detail: "db",
      },
      {
        id: "verify",
        label: copy("Health check", "Cek layanan"),
        tag: copy("Reboot test", "Uji reboot"),
        pos: [0.35, 0, 2.05],
        size: [1.25, 0.6, 1.25],
        color: "lilac",
        shape: "plate",
        detail: "check",
      },
    ],
    edges: [
      { id: "serverFiles", from: "server", to: "files", steps: [1, 5] },
      { id: "serverWeb", from: "server", to: "web", steps: [2, 4, 5] },
      { id: "serverDb", from: "server", to: "db", steps: [3, 4, 5] },
      { id: "webDb", from: "web", to: "db", steps: [4, 5] },
      { id: "serverCheck", from: "server", to: "verify", steps: [5] },
    ],
    steps: [
      { focus: ["server", "files"], edges: [] },
      { focus: ["server", "files"], edges: ["serverFiles"] },
      { focus: ["server", "web"], edges: ["serverWeb"] },
      { focus: ["server", "db"], edges: ["serverDb"] },
      { focus: ["server", "web", "db"], edges: ["serverWeb", "serverDb", "webDb"] },
      {
        focus: ["server", "web", "db", "files", "verify"],
        edges: ["serverFiles", "serverWeb", "serverDb", "webDb", "serverCheck"],
      },
    ],
    meters: [
      {
        label: copy("Services", "Layanan"),
        values: ["0/2", "0/2", "1/2", "2/2", "2/2", "2/2"],
      },
      {
        label: copy("Listeners", "Port"),
        values: ["—", "—", ":80", ":80 · :3306", ":80 · :3306", ":80 · :3306"],
      },
      {
        label: copy("Web root", "Root web"),
        values: ["—", "/var/www", "/var/www", "/var/www", "/var/www", "/var/www"],
      },
      {
        label: copy("Reboot check", "Uji reboot"),
        values: ["—", "—", "—", "—", "—", "PASS"],
      },
    ],
    watchOut: copy(
      "A web server that cannot reach its own database is only a static page.",
      "Web server yang tidak bisa menjangkau databasenya sendiri hanya jadi halaman statis.",
    ),
    lessons: [
      copy("Preparing an Ubuntu host and its folders", "Menyiapkan host Ubuntu dan foldernya"),
      copy("Serving the app with Nginx on port 80", "Menyajikan aplikasi lewat Nginx di port 80"),
      copy("Linking web and MySQL, then proving a reboot", "Menghubungkan web dan MySQL, lalu menguji reboot"),
    ],
  },

  database: {
    scene: "database",
    shortTitle: copy("Database migration", "Migrasi database"),
    viewSize: 9,
    target: [0.15, 0.65, 0.45],
    nodes: [
      {
        id: "legacy",
        label: copy("Legacy DB", "DB lama"),
        tag: copy("Read-only source", "Sumber read-only"),
        pos: [-2.0, 0, 0.85],
        size: [1.4, 1.2, 1.4],
        color: "yellow",
        shape: "cylinder",
        detail: "db",
      },
      {
        id: "fieldmap",
        label: copy("Field map", "Peta field"),
        tag: copy("Old → new", "Lama → baru"),
        pos: [-0.55, 0, -0.95],
        size: [1.35, 0.72, 1.35],
        color: "green",
        shape: "block",
        detail: "tag",
      },
      {
        id: "mysql",
        label: copy("MySQL", "MySQL"),
        tag: copy("Employee system DB", "DB sistem pegawai"),
        pos: [1.0, 0, 0.55],
        size: [1.35, 1.15, 1.35],
        color: "blue",
        shape: "cylinder",
        detail: "db",
      },
      {
        id: "app",
        label: copy("Employee system", "Sistem pegawai"),
        tag: copy("Internal web app", "Aplikasi internal"),
        pos: [2.2, 0, -0.85],
        size: [1.45, 1.08, 1.2],
        color: "rose",
        shape: "screen",
        detail: "screen",
      },
      {
        id: "backup",
        label: copy("PostgreSQL", "PostgreSQL"),
        tag: copy("Scheduled backup", "Backup terjadwal"),
        pos: [0.15, 0, 2.05],
        size: [1.3, 1.0, 1.3],
        color: "lilac",
        shape: "cylinder",
        detail: "db",
      },
    ],
    edges: [
      { id: "legacyMap", from: "legacy", to: "fieldmap", steps: [1, 2] },
      { id: "legacyMysql", from: "legacy", to: "mysql", steps: [2, 3] },
      { id: "mapMysql", from: "fieldmap", to: "mysql", steps: [2] },
      { id: "mysqlBackup", from: "mysql", to: "backup", steps: [4, 5] },
      { id: "mysqlApp", from: "mysql", to: "app", steps: [5] },
    ],
    steps: [
      { focus: ["legacy", "fieldmap"], edges: [] },
      { focus: ["legacy", "fieldmap"], edges: ["legacyMap"] },
      { focus: ["legacy", "fieldmap", "mysql"], edges: ["legacyMap", "legacyMysql", "mapMysql"] },
      { focus: ["legacy", "mysql"], edges: ["legacyMysql"] },
      { focus: ["mysql", "backup"], edges: ["mysqlBackup"] },
      { focus: ["mysql", "app"], edges: ["mysqlApp"] },
    ],
    meters: [
      {
        label: copy("Source data", "Data sumber"),
        values: ["READ", "READ", "READ", "SYNC", "SYNC", "DONE"],
      },
      {
        label: copy("Field map", "Peta field"),
        values: ["—", "DRAFT", "READY", "READY", "READY", "READY"],
      },
      {
        label: copy("Target DB", "DB target"),
        values: ["—", "—", "WRITE", "SYNC", "SYNC", "LIVE"],
      },
      {
        label: copy("Recovery", "Pemulihan"),
        values: ["—", "—", "—", "—", "TESTED", "TESTED"],
      },
    ],
    watchOut: copy(
      "A migration is only finished when a backup has been restored successfully.",
      "Migrasi baru selesai kalau backup-nya sudah berhasil dipulihkan.",
    ),
    lessons: [
      copy("Reading the legacy schema before touching it", "Membaca skema lama sebelum menyentuhnya"),
      copy("Mapping fields and reconciling during cutover", "Memetakan field dan rekonsiliasi saat cutover"),
      copy("Scheduling backups and proving recovery", "Menjadwalkan backup dan membuktikan pemulihan"),
    ],
  },

  cctv: {
    scene: "cctv",
    shortTitle: copy("CCTV monitoring", "Monitoring CCTV"),
    viewSize: 9,
    target: [-0.15, 0.65, 0.35],
    nodes: [
      {
        id: "cameraA",
        label: copy("Camera 01", "Kamera 01"),
        tag: copy("Site office", "Kantor site"),
        pos: [-2.15, 0, 0.55],
        size: [1.4, 1.3, 1.15],
        color: "blue",
        shape: "block",
        detail: "camera",
      },
      {
        id: "cameraB",
        label: copy("Camera 02", "Kamera 02"),
        tag: copy("Site office", "Kantor site"),
        pos: [-1.45, 0, 2.2],
        size: [1.4, 1.3, 1.15],
        color: "rose",
        shape: "block",
        detail: "camera",
      },
      {
        id: "junction",
        label: copy("Junction box", "Kotak sambung"),
        tag: copy("PoE · UTP", "PoE · UTP"),
        pos: [-0.1, 0, 0.7],
        size: [1.25, 0.72, 1.25],
        color: "green",
        shape: "block",
        detail: "switch",
      },
      {
        id: "nvr",
        label: copy("NVR host", "Host NVR"),
        tag: copy("Recording path", "Jalur rekaman"),
        pos: [1.15, 0, 0.85],
        size: [1.45, 1.36, 1.45],
        color: "lilac",
        shape: "block",
        detail: "server",
      },
      {
        id: "display",
        label: copy("Monitoring display", "Layar monitoring"),
        tag: copy("Live view", "Tayangan langsung"),
        pos: [2.15, 0, -1.15],
        size: [1.55, 1.12, 1.2],
        color: "yellow",
        shape: "screen",
        detail: "screen",
      },
    ],
    edges: [
      { id: "camA", from: "cameraA", to: "junction", steps: [1, 2, 5] },
      { id: "camB", from: "cameraB", to: "junction", steps: [1, 2, 5] },
      { id: "junctionNvr", from: "junction", to: "nvr", steps: [2, 4, 5] },
      { id: "nvrDisplay", from: "nvr", to: "display", steps: [3, 4, 5] },
    ],
    steps: [
      { focus: ["cameraA", "cameraB", "junction"], edges: [] },
      { focus: ["cameraA", "cameraB", "junction"], edges: ["camA", "camB"] },
      { focus: ["cameraA", "cameraB", "junction", "nvr"], edges: ["camA", "camB", "junctionNvr"] },
      { focus: ["nvr", "display"], edges: ["nvrDisplay"] },
      { focus: ["nvr", "junction"], edges: ["junctionNvr", "nvrDisplay"] },
      {
        focus: ["cameraA", "cameraB", "junction", "nvr", "display"],
        edges: ["camA", "camB", "junctionNvr", "nvrDisplay"],
      },
    ],
    meters: [
      {
        label: copy("Site survey", "Survei site"),
        values: ["DONE", "DONE", "DONE", "DONE", "DONE", "DONE"],
      },
      {
        label: copy("Cable trunk", "Tarik kabel"),
        values: ["—", "LINKED", "LINKED", "LINKED", "LINKED", "LINKED"],
      },
      {
        label: copy("Camera feed", "Feed kamera"),
        values: ["—", "—", "AIMED", "LIVE", "LIVE", "LIVE"],
      },
      {
        label: copy("Recording", "Rekaman"),
        values: ["—", "—", "ON", "VIEW", "CHECKED", "READY"],
      },
    ],
    watchOut: copy(
      "A camera on the wall is not evidence until its feed reaches the recording host.",
      "Kamera di dinding belum jadi bukti sampai feed-nya masuk ke host perekaman.",
    ),
    lessons: [
      copy("Surveying the site before pulling cable", "Survei lokasi sebelum menarik kabel"),
      copy("Routing camera feeds through the junction box", "Mengalirkan feed kamera lewat kotak sambung"),
      copy("Checking the recording path before handover", "Memeriksa jalur rekaman sebelum serah terima"),
    ],
  },

  audit: {
    scene: "audit",
    shortTitle: copy("SPBU device audit", "Audit perangkat SPBU"),
    viewSize: 9.6,
    target: [-0.05, 0.65, 0.05],
    nodes: [
      {
        id: "site",
        label: copy("SPBU site", "Site SPBU"),
        tag: copy("3 regions", "3 wilayah"),
        pos: [-1.9, 0, 1.35],
        size: [1.8, 0.55, 1.65],
        color: "yellow",
        shape: "plate",
        detail: "pump",
      },
      {
        id: "server",
        label: copy("Site server", "Server site"),
        tag: copy("Inspect host", "Periksa host"),
        pos: [-0.75, 0, -0.7],
        size: [1.45, 1.3, 1.4],
        color: "blue",
        shape: "block",
        detail: "server",
      },
      {
        id: "network",
        label: copy("Switch + router", "Switch + router"),
        tag: copy("Trace links", "Lacak tautan"),
        pos: [0.55, 0, 0.85],
        size: [1.35, 0.82, 1.35],
        color: "green",
        shape: "block",
        detail: "switch",
      },
      {
        id: "atg",
        label: copy("ATG", "ATG"),
        tag: copy("Tank gauge", "Sensor tangki"),
        pos: [1.95, 0, 0.7],
        size: [1.15, 1.35, 1.15],
        color: "rose",
        shape: "cylinder",
        detail: "tank",
      },
      {
        id: "pos",
        label: copy("POS", "POS"),
        tag: copy("Pump terminal", "Terminal pompa"),
        pos: [1.65, 0, -1.1],
        size: [1.4, 1.08, 1.2],
        color: "lilac",
        shape: "screen",
        detail: "screen",
      },
      {
        id: "report",
        label: copy("Inspection report", "Laporan inspeksi"),
        tag: copy("Findings per site", "Temuan per site"),
        pos: [-1.7, 0, -2.15],
        size: [1.5, 0.55, 1.25],
        color: "steel",
        shape: "plate",
        detail: "check",
      },
    ],
    edges: [
      { id: "siteServer", from: "site", to: "server", steps: [1, 3, 4] },
      { id: "serverNetwork", from: "server", to: "network", steps: [2, 3, 4] },
      { id: "networkAtg", from: "network", to: "atg", steps: [3, 4] },
      { id: "networkPos", from: "network", to: "pos", steps: [3, 4] },
      { id: "posReport", from: "pos", to: "report", steps: [4, 5] },
    ],
    steps: [
      { focus: ["site", "server", "network"], edges: [] },
      { focus: ["site", "server"], edges: ["siteServer"] },
      { focus: ["server", "network"], edges: ["serverNetwork"] },
      { focus: ["server", "network", "atg", "pos"], edges: ["serverNetwork", "networkAtg", "networkPos"] },
      { focus: ["atg", "pos", "report"], edges: ["networkAtg", "networkPos", "posReport"] },
      { focus: ["report", "pos"], edges: ["posReport"] },
    ],
    meters: [
      {
        label: copy("Regions", "Wilayah"),
        values: ["3", "3", "3", "3", "3", "3"],
      },
      {
        label: copy("Server check", "Cek server"),
        values: ["—", "OPEN", "OPEN", "OPEN", "DONE", "DONE"],
      },
      {
        label: copy("ATG + POS", "ATG + POS"),
        values: ["—", "—", "—", "TESTED", "TESTED", "TESTED"],
      },
      {
        label: copy("Report", "Laporan"),
        values: ["—", "—", "—", "—", "LOGGED", "FILED"],
      },
    ],
    watchOut: copy(
      "A clean checklist means nothing if the field test did not touch the real pump flow.",
      "Checklist yang rapi tidak berarti apa-apa kalau uji lapangan tidak menyentuh alur pompa asli.",
    ),
    lessons: [
      copy("Planning a repeatable inspection route", "Merencanakan rute inspeksi yang konsisten"),
      copy("Checking servers, links and field devices", "Memeriksa server, tautan, dan perangkat lapangan"),
      copy("Turning findings into a formal report", "Mengubah temuan menjadi laporan formal"),
    ],
  },

  web: {
    scene: "web",
    shortTitle: copy("Learning platform", "Platform pembelajaran"),
    viewSize: 8.8,
    target: [0.15, 0.65, 0.45],
    nodes: [
      {
        id: "students",
        label: copy("Students", "Mahasiswa"),
        tag: copy("Target users", "Pengguna sasaran"),
        pos: [-2.05, 0, 1.15],
        size: [1.8, 0.42, 1.55],
        color: "blue",
        shape: "people",
        detail: "tag",
      },
      {
        id: "ui",
        label: copy("React interface", "Antarmuka React"),
        tag: copy("Learning flow", "Alur belajar"),
        pos: [-0.85, 0, -0.8],
        size: [1.55, 1.15, 1.2],
        color: "lilac",
        shape: "screen",
        detail: "screen",
      },
      {
        id: "api",
        label: copy("FastAPI", "FastAPI"),
        tag: copy("REST endpoints", "Endpoint REST"),
        pos: [0.6, 0, 0.85],
        size: [1.35, 0.96, 1.35],
        color: "green",
        shape: "block",
        detail: "server",
      },
      {
        id: "model",
        label: copy("Recommendation", "Rekomendasi"),
        tag: copy("Scoring model", "Model skor"),
        pos: [1.95, 0, -0.7],
        size: [1.45, 1.1, 1.35],
        color: "rose",
        shape: "block",
        detail: "chart",
      },
      {
        id: "sus",
        label: copy("SUS test", "Uji SUS"),
        tag: copy("+16% usability", "+16% kegunaan"),
        pos: [1.45, 0, 2.15],
        size: [1.35, 0.64, 1.35],
        color: "yellow",
        shape: "plate",
        detail: "check",
      },
    ],
    edges: [
      { id: "studentUi", from: "students", to: "ui", steps: [1, 2, 4, 5] },
      { id: "uiApi", from: "ui", to: "api", steps: [2, 3, 5] },
      { id: "apiModel", from: "api", to: "model", steps: [3, 5] },
      { id: "uiSus", from: "ui", to: "sus", steps: [4, 5] },
    ],
    steps: [
      { focus: ["students", "ui"], edges: [] },
      { focus: ["students", "ui"], edges: ["studentUi"] },
      { focus: ["ui", "api"], edges: ["studentUi", "uiApi"] },
      { focus: ["ui", "api", "model"], edges: ["uiApi", "apiModel"] },
      { focus: ["students", "ui", "sus"], edges: ["studentUi", "uiSus"] },
      {
        focus: ["students", "ui", "api", "model", "sus"],
        edges: ["studentUi", "uiApi", "apiModel", "uiSus"],
      },
    ],
    meters: [
      {
        label: copy("Interface", "Antarmuka"),
        values: ["—", "REACT", "REACT", "REACT", "REACT", "SHARED"],
      },
      {
        label: copy("API", "API"),
        values: ["—", "—", "FASTAPI", "FASTAPI", "FASTAPI", "LIVE"],
      },
      {
        label: copy("Recommendations", "Rekomendasi"),
        values: ["—", "—", "—", "SCORED", "SCORED", "SCORED"],
      },
      {
        label: copy("Usability", "Kegunaan"),
        values: ["—", "—", "—", "—", "SUS TEST", "+16%"],
      },
    ],
    watchOut: copy(
      "A recommendation only matters when a student can reach it from the interface.",
      "Rekomendasi baru berarti kalau mahasiswa bisa menjangkaunya dari antarmuka.",
    ),
    lessons: [
      copy("Framing the learning problem before designing", "Merumuskan masalah belajar sebelum mendesain"),
      copy("Connecting React to FastAPI and the model", "Menghubungkan React ke FastAPI dan model"),
      copy("Validating the flow with a SUS test", "Memvalidasi alur dengan uji SUS"),
    ],
  },

  campus: {
    scene: "campus",
    shortTitle: copy("Campus LAN", "LAN kampus"),
    viewSize: 9.2,
    target: [0.2, 0.65, 0.2],
    nodes: [
      {
        id: "depts",
        label: copy("Departments", "Departemen"),
        tag: copy("Staff · lab · guest", "Staf · lab · tamu"),
        pos: [-2.15, 0, 1.55],
        size: [1.9, 0.42, 1.65],
        color: "lilac",
        shape: "people",
        detail: "tag",
      },
      {
        id: "access",
        label: copy("ACC-SW", "ACC-SW"),
        tag: copy("Access · port-security", "Akses · port-security"),
        pos: [-0.85, 0, 0.85],
        size: [1.35, 0.85, 1.35],
        color: "blue",
        shape: "block",
        detail: "switch",
      },
      {
        id: "dist",
        label: copy("DIST-SW", "DIST-SW"),
        tag: copy("Trunks · STP", "Trunk · STP"),
        pos: [0.3, 0, -0.25],
        size: [1.4, 0.95, 1.4],
        color: "green",
        shape: "block",
        detail: "switch",
      },
      {
        id: "core",
        label: copy("CORE-L3", "CORE-L3"),
        tag: copy("SVI · DHCP relay", "SVI · DHCP relay"),
        pos: [1.35, 0, 1.05],
        size: [1.45, 1.05, 1.45],
        color: "rose",
        shape: "block",
        detail: "switch",
      },
      {
        id: "edge",
        label: copy("EDGE-RTR", "EDGE-RTR"),
        tag: copy("Default route · NAT", "Rute default · NAT"),
        pos: [1.95, 0, -1.55],
        size: [1.35, 1.1, 1.35],
        color: "yellow",
        shape: "block",
        detail: "router",
      },
      {
        id: "isp",
        label: copy("ISP", "ISP"),
        tag: copy("Internet edge", "Tepi internet"),
        pos: [2.5, 0, -2.85],
        size: [1.6, 0.7, 1.35],
        color: "steel",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "acl",
        label: copy("ACL", "ACL"),
        tag: copy("Guest blocked", "Tamu diblokir"),
        pos: [0.55, 0, 2.5],
        size: [0.95, 0.46, 0.95],
        color: "yellow",
        shape: "plate",
        detail: "tag",
      },
    ],
    edges: [
      { id: "deptsAccess", from: "depts", to: "access", steps: [1, 2, 3, 4, 5] },
      { id: "accessDist", from: "access", to: "dist", steps: [2, 3, 4, 5] },
      { id: "distCore", from: "dist", to: "core", steps: [2, 4, 5] },
      { id: "coreEdge", from: "core", to: "edge", steps: [4, 5] },
      { id: "edgeIsp", from: "edge", to: "isp", steps: [4, 5] },
      { id: "coreAcl", from: "core", to: "acl", steps: [5] },
    ],
    steps: [
      { focus: ["depts", "access", "dist", "core", "acl"], edges: [] },
      { focus: ["depts", "access", "dist", "core"], edges: ["deptsAccess", "accessDist"] },
      {
        focus: ["depts", "access", "dist", "core"],
        edges: ["deptsAccess", "accessDist", "distCore"],
      },
      {
        focus: ["access", "dist", "core"],
        edges: ["deptsAccess", "accessDist", "distCore"],
      },
      {
        focus: ["core", "edge", "isp"],
        edges: ["distCore", "coreEdge", "edgeIsp"],
      },
      {
        focus: ["depts", "access", "core", "edge", "isp", "acl"],
        edges: ["deptsAccess", "accessDist", "distCore", "coreEdge", "edgeIsp", "coreAcl"],
      },
    ],
    meters: [
      { label: copy("VLANs", "VLAN"), values: ["—", "PLAN", "3", "3", "3", "3"] },
      { label: copy("Trunks", "Trunk"), values: ["—", "—", "802.1Q", "802.1Q", "802.1Q", "802.1Q"] },
      { label: copy("Inter-VLAN", "Antar-VLAN"), values: ["—", "—", "—", "UP", "UP", "UP"] },
      { label: copy("Policy", "Kebijakan"), values: ["—", "—", "—", "—", "NAT", "VERIFIED"] },
    ],
    watchOut: copy(
      "An access port carries one VLAN; a mismatched trunk tag silently drops a whole segment.",
      "Port access hanya membawa satu VLAN; tag trunk yang salah diam-diam memutus satu segmen.",
    ),
    lessons: [
      copy("Why the core–distribution–access model scales", "Kenapa model core–distribution–access mudah diperluas"),
      copy("Port security and native VLAN on trunks", "Port security dan native VLAN pada trunk"),
      copy("Testing ACLs with cases that must fail", "Menguji ACL dengan kasus yang harus gagal"),
    ],
  },

  ospf: {
    scene: "ospf",
    shortTitle: copy("Multi-area OSPF", "OSPF multi-area"),
    viewSize: 9.2,
    target: [0.15, 0.65, 0.2],
    nodes: [
      {
        id: "hq",
        label: copy("HQ-RTR", "HQ-RTR"),
        tag: copy("Area 0 · ABR", "Area 0 · ABR"),
        pos: [0.35, 0, 0.1],
        size: [1.5, 1.15, 1.5],
        color: "rose",
        shape: "block",
        detail: "router",
      },
      {
        id: "hqLan",
        label: copy("HQ LAN", "LAN HQ"),
        tag: copy("VLAN 10 / 20 / 30", "VLAN 10 / 20 / 30"),
        pos: [-0.15, 0, 1.9],
        size: [1.5, 0.7, 1.3],
        color: "blue",
        shape: "block",
        detail: "switch",
      },
      {
        id: "brA",
        label: copy("BR-A", "BR-A"),
        tag: copy("Area 1 · stub", "Area 1 · stub"),
        pos: [-2.35, 0, 1.25],
        size: [1.35, 1.05, 1.35],
        color: "green",
        shape: "block",
        detail: "router",
      },
      {
        id: "brB",
        label: copy("BR-B", "BR-B"),
        tag: copy("Area 2 · stub", "Area 2 · stub"),
        pos: [-2.2, 0, -1.35],
        size: [1.35, 1.05, 1.35],
        color: "blue",
        shape: "block",
        detail: "router",
      },
      {
        id: "brC",
        label: copy("BR-C", "BR-C"),
        tag: copy("Area 3 · stub", "Area 3 · stub"),
        pos: [1.35, 0, 2.35],
        size: [1.35, 1.05, 1.35],
        color: "yellow",
        shape: "block",
        detail: "router",
      },
      {
        id: "isp",
        label: copy("ISP", "ISP"),
        tag: copy("Default · guest egress", "Default · egress tamu"),
        pos: [2.55, 0, -1.9],
        size: [1.6, 0.7, 1.35],
        color: "steel",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "summary",
        label: copy("ABR summary", "Ringkasan ABR"),
        tag: copy("/16 toward area 0", "/16 ke area 0"),
        pos: [2.2, 0, 0.55],
        size: [0.95, 0.46, 0.95],
        color: "lilac",
        shape: "plate",
        detail: "tag",
      },
    ],
    edges: [
      { id: "hqHqLan", from: "hq", to: "hqLan", steps: [4, 5] },
      { id: "hqBrA", from: "hq", to: "brA", steps: [1, 3, 4, 5] },
      { id: "hqBrB", from: "hq", to: "brB", steps: [1, 3, 4, 5] },
      { id: "hqBrC", from: "hq", to: "brC", steps: [1, 3, 4, 5] },
      { id: "hqIsp", from: "hq", to: "isp", steps: [2, 5] },
      { id: "hqSummary", from: "hq", to: "summary", steps: [3] },
    ],
    steps: [
      { focus: ["hq", "brA", "brB", "brC"], edges: [] },
      { focus: ["hq", "brA", "brB", "brC"], edges: ["hqBrA", "hqBrB", "hqBrC"] },
      { focus: ["hq", "isp"], edges: ["hqIsp"] },
      {
        focus: ["hq", "brA", "brB", "brC", "summary"],
        edges: ["hqBrA", "hqBrB", "hqBrC", "hqSummary"],
      },
      {
        focus: ["brA", "brB", "brC", "hq", "hqLan"],
        edges: ["hqBrA", "hqBrB", "hqBrC", "hqHqLan"],
      },
      {
        focus: ["hq", "hqLan", "brA", "brB", "brC", "isp"],
        edges: ["hqBrA", "hqBrB", "hqBrC", "hqHqLan", "hqIsp"],
      },
    ],
    meters: [
      { label: copy("Neighbours", "Tetangga"), values: ["—", "—", "3 FULL", "3 FULL", "3 FULL", "3 FULL"] },
      { label: copy("Summary", "Ringkasan"), values: ["—", "—", "—", "/16", "/16", "/16"] },
      { label: copy("Auth", "Auth"), values: ["—", "—", "—", "—", "MD5", "MD5"] },
      { label: copy("Failover", "Failover"), values: ["—", "—", "—", "—", "—", "TESTED"] },
    ],
    watchOut: copy(
      "A backup link only helps if its cost is worse than the primary — equal costs make OSPF load-share by accident.",
      "Link cadangan hanya berguna kalau cost-nya lebih buruk dari link utama — cost sama membuat OSPF berbagi beban tanpa sengaja.",
    ),
    lessons: [
      copy("Why area 0 and an ABR keep the backbone small", "Kenapa area 0 dan ABR menjaga backbone tetap kecil"),
      copy("How summarization and cost steer paths", "Cara ringkasan rute dan cost mengarahkan jalur"),
      copy("Proving failover with real loss numbers", "Membuktikan failover dengan angka packet loss nyata"),
    ],
  },

  dualwan: {
    scene: "dualwan",
    shortTitle: copy("Dual ISP routing", "Routing dual ISP"),
    viewSize: 9.2,
    target: [0.15, 0.65, 0.0],
    nodes: [
      {
        id: "lan",
        label: copy("Client groups", "Grup klien"),
        tag: copy("Staff · lab · guest", "Staf · lab · tamu"),
        pos: [-2.25, 0, 1.5],
        size: [1.9, 0.42, 1.65],
        color: "lilac",
        shape: "people",
        detail: "tag",
      },
      {
        id: "rtr",
        label: copy("MikroTik", "MikroTik"),
        tag: copy("Mangle · recursive routes", "Mangle · rute rekursif"),
        pos: [0.0, 0, 0.5],
        size: [1.5, 1.15, 1.5],
        color: "rose",
        shape: "block",
        detail: "router",
      },
      {
        id: "ispA",
        label: copy("ISP-A", "ISP-A"),
        tag: copy("Primary · staff", "Utama · staf"),
        pos: [1.9, 0, -1.2],
        size: [1.65, 0.72, 1.4],
        color: "blue",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "ispB",
        label: copy("ISP-B", "ISP-B"),
        tag: copy("Backup · lab + guest", "Cadangan · lab + tamu"),
        pos: [1.9, 0, 1.9],
        size: [1.65, 0.72, 1.4],
        color: "green",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "probeA",
        label: copy("Probe A", "Probe A"),
        tag: copy("Upstream check", "Cek upstream"),
        pos: [0.55, 0, -2.75],
        size: [0.95, 0.46, 0.95],
        color: "yellow",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "probeB",
        label: copy("Probe B", "Probe B"),
        tag: copy("Upstream check", "Cek upstream"),
        pos: [0.55, 0, 3.0],
        size: [0.95, 0.46, 0.95],
        color: "yellow",
        shape: "plate",
        detail: "tag",
      },
    ],
    edges: [
      { id: "lanRtr", from: "lan", to: "rtr", steps: [1, 2, 5] },
      { id: "rtrIspA", from: "rtr", to: "ispA", steps: [1, 2, 3, 4, 5] },
      { id: "rtrIspB", from: "rtr", to: "ispB", steps: [1, 2, 3, 4, 5] },
      { id: "ispAProbeA", from: "ispA", to: "probeA", steps: [4, 5] },
      { id: "ispBProbeB", from: "ispB", to: "probeB", steps: [4, 5] },
    ],
    steps: [
      { focus: ["rtr", "ispA", "ispB"], edges: [] },
      { focus: ["lan", "rtr", "ispA", "ispB"], edges: ["lanRtr", "rtrIspA", "rtrIspB"] },
      { focus: ["lan", "rtr", "ispA", "ispB"], edges: ["lanRtr", "rtrIspA", "rtrIspB"] },
      { focus: ["rtr", "ispA", "ispB"], edges: ["rtrIspA", "rtrIspB"] },
      {
        focus: ["rtr", "ispA", "ispB", "probeA", "probeB"],
        edges: ["rtrIspA", "rtrIspB", "ispAProbeA", "ispBProbeB"],
      },
      {
        focus: ["lan", "rtr", "ispA", "ispB", "probeA", "probeB"],
        edges: ["lanRtr", "rtrIspA", "rtrIspB", "ispAProbeA", "ispBProbeB"],
      },
    ],
    meters: [
      { label: copy("WAN up", "WAN naik"), values: ["—", "2 UP", "2 UP", "2 UP", "2 UP", "2 UP"] },
      { label: copy("Policy", "Kebijakan"), values: ["—", "—", "MANGLE", "MANGLE", "MANGLE", "MANGLE"] },
      { label: copy("Probes", "Probe"), values: ["—", "—", "—", "RECURSIVE", "RECURSIVE", "RECURSIVE"] },
      { label: copy("Failover", "Failover"), values: ["—", "—", "—", "—", "—", "TESTED"] },
    ],
    watchOut: copy(
      "If the health probe only pings the ISP gateway, an upstream outage looks healthy and failover never fires.",
      "Kalau probe hanya ping gateway ISP, gangguan di upstream terlihat sehat dan failover tidak pernah jalan.",
    ),
    lessons: [
      copy("Why recursive routing needs upstream probes", "Kenapa recursive routing butuh probe di upstream"),
      copy("Steering groups with mangle marks", "Mengarahkan grup dengan mark mangle"),
      copy("Testing failover, loss and failback", "Menguji failover, packet loss, dan failback"),
    ],
  },

  vpn: {
    scene: "vpn",
    shortTitle: copy("IPsec site-to-site", "IPsec site-to-site"),
    viewSize: 9.0,
    target: [0.1, 0.65, 0.2],
    nodes: [
      {
        id: "brLan",
        label: copy("Branch LAN", "LAN cabang"),
        tag: copy("192.168.20.0/24", "192.168.20.0/24"),
        pos: [-2.25, 0, 1.45],
        size: [1.8, 0.42, 1.5],
        color: "lilac",
        shape: "people",
        detail: "tag",
      },
      {
        id: "brRtr",
        label: copy("BR-EDGE", "BR-EDGE"),
        tag: copy("Crypto endpoint", "Endpoint kripto"),
        pos: [-0.75, 0, 0.45],
        size: [1.35, 1.1, 1.35],
        color: "blue",
        shape: "block",
        detail: "router",
      },
      {
        id: "inet",
        label: copy("Internet", "Internet"),
        tag: copy("Public WAN", "WAN publik"),
        pos: [0.55, 0, -1.65],
        size: [1.6, 0.72, 1.35],
        color: "steel",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "tunnel",
        label: copy("IPsec SA", "SA IPsec"),
        tag: copy("ESP · IKEv2", "ESP · IKEv2"),
        pos: [0.4, 0, 1.55],
        size: [0.95, 0.46, 0.95],
        color: "green",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "hqEdge",
        label: copy("HQ-EDGE", "HQ-EDGE"),
        tag: copy("Crypto endpoint", "Endpoint kripto"),
        pos: [1.55, 0, 0.55],
        size: [1.35, 1.1, 1.35],
        color: "rose",
        shape: "block",
        detail: "router",
      },
      {
        id: "hqLan",
        label: copy("HQ server", "Server HQ"),
        tag: copy("192.168.10.0/24", "192.168.10.0/24"),
        pos: [2.45, 0, 2.0],
        size: [1.5, 1.3, 1.35],
        color: "yellow",
        shape: "block",
        detail: "server",
      },
    ],
    edges: [
      { id: "brLanBr", from: "brLan", to: "brRtr", steps: [0, 1, 4, 5] },
      { id: "brRtrInet", from: "brRtr", to: "inet", steps: [1, 5] },
      { id: "brRtrTunnel", from: "brRtr", to: "tunnel", steps: [2, 3, 4] },
      { id: "tunnelHqEdge", from: "tunnel", to: "hqEdge", steps: [2, 3, 4, 5] },
      { id: "hqEdgeHqLan", from: "hqEdge", to: "hqLan", steps: [4, 5] },
    ],
    steps: [
      { focus: ["brLan", "brRtr", "hqEdge", "hqLan"], edges: [] },
      { focus: ["brLan", "brRtr", "inet", "hqEdge"], edges: ["brLanBr", "brRtrInet"] },
      { focus: ["brRtr", "tunnel", "hqEdge"], edges: ["brRtrTunnel", "tunnelHqEdge"] },
      { focus: ["brRtr", "tunnel", "hqEdge"], edges: ["brRtrTunnel", "tunnelHqEdge"] },
      {
        focus: ["brLan", "brRtr", "tunnel", "hqEdge", "hqLan"],
        edges: ["brLanBr", "brRtrTunnel", "tunnelHqEdge", "hqEdgeHqLan"],
      },
      {
        focus: ["brLan", "brRtr", "tunnel", "hqEdge", "hqLan", "inet"],
        edges: ["brLanBr", "brRtrTunnel", "tunnelHqEdge", "hqEdgeHqLan", "brRtrInet"],
      },
    ],
    meters: [
      { label: copy("IKE", "IKE"), values: ["—", "—", "QM", "QM", "QM", "QM"] },
      { label: copy("IPsec SA", "SA IPsec"), values: ["—", "—", "UP", "UP", "UP", "UP"] },
      { label: copy("NAT bypass", "Bypass NAT"), values: ["—", "—", "—", "EXEMPT", "EXEMPT", "EXEMPT"] },
      { label: copy("Tunnel", "Tunnel"), values: ["—", "—", "—", "—", "—", "TESTED"] },
    ],
    watchOut: copy(
      "If the NAT exemption misses one subnet, packets get translated before encryption and the tunnel silently never matches.",
      "Kalau pengecualian NAT terlewat satu subnet, paket ditranslasi sebelum dienkripsi dan tunnel diam-diam tidak pernah cocok.",
    ),
    lessons: [
      copy("How IKE phase 1 and phase 2 fit together", "Bagaimana IKE fase 1 dan fase 2 saling melengkapi"),
      copy("Why NAT exemption must come before PAT", "Kenapa pengecualian NAT harus sebelum PAT"),
      copy("Proving the tunnel with counters and a negative test", "Membuktikan tunnel lewat counter dan uji negatif"),
    ],
  },

  firewall: {
    scene: "firewall",
    shortTitle: copy("Firewall DMZ", "Firewall DMZ"),
    viewSize: 9.2,
    target: [0.1, 0.65, 0.2],
    nodes: [
      {
        id: "lan",
        label: copy("Inside", "Inside"),
        tag: copy("Staff PCs", "PC staf"),
        pos: [-2.25, 0, 1.5],
        size: [1.9, 0.42, 1.65],
        color: "lilac",
        shape: "people",
        detail: "tag",
      },
      {
        id: "fw",
        label: copy("FW-CORE", "FW-CORE"),
        tag: copy("Default deny · logging", "Default deny · log"),
        pos: [-0.45, 0, 0.65],
        size: [1.45, 1.1, 1.45],
        color: "rose",
        shape: "block",
        detail: "router",
      },
      {
        id: "dmz",
        label: copy("DMZ web/mail", "DMZ web/mail"),
        tag: copy("Published 80/443", "Publik 80/443"),
        pos: [0.85, 0, 2.0],
        size: [1.4, 1.25, 1.35],
        color: "green",
        shape: "block",
        detail: "server",
      },
      {
        id: "wan",
        label: copy("Outside", "Outside"),
        tag: copy("Internet", "Internet"),
        pos: [1.35, 0, -1.9],
        size: [1.6, 0.72, 1.35],
        color: "steel",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "rules",
        label: copy("Rule matrix", "Matriks aturan"),
        tag: copy("Zones + ports", "Zona + port"),
        pos: [-1.65, 0, -1.35],
        size: [0.95, 0.46, 0.95],
        color: "yellow",
        shape: "plate",
        detail: "tag",
      },
    ],
    edges: [
      { id: "lanFw", from: "lan", to: "fw", steps: [2, 4, 5] },
      { id: "fwDmz", from: "fw", to: "dmz", steps: [1, 2, 3, 4, 5] },
      { id: "fwWan", from: "fw", to: "wan", steps: [1, 2, 3, 4, 5] },
      { id: "rulesFw", from: "rules", to: "fw", steps: [1, 5] },
    ],
    steps: [
      { focus: ["lan", "fw", "dmz", "wan"], edges: [] },
      { focus: ["lan", "fw", "dmz", "wan", "rules"], edges: ["fwDmz", "fwWan", "rulesFw"] },
      { focus: ["lan", "fw", "dmz", "wan"], edges: ["lanFw", "fwDmz", "fwWan"] },
      { focus: ["fw", "dmz", "wan"], edges: ["fwDmz", "fwWan"] },
      { focus: ["lan", "fw", "dmz", "wan"], edges: ["lanFw", "fwDmz", "fwWan"] },
      { focus: ["lan", "fw", "dmz", "wan", "rules"], edges: ["lanFw", "fwDmz", "fwWan", "rulesFw"] },
    ],
    meters: [
      { label: copy("Zones", "Zona"), values: ["—", "3", "3", "3", "3", "3"] },
      { label: copy("Rules", "Aturan"), values: ["—", "DRAFT", "APPLIED", "APPLIED", "APPLIED", "APPLIED"] },
      { label: copy("Published", "Publik"), values: ["—", "—", "—", "80/443", "80/443", "80/443"] },
      { label: copy("Audit", "Audit"), values: ["—", "—", "—", "—", "PASS", "LOGGED"] },
    ],
    watchOut: copy(
      "A permissive any-to-any rule above the deny rules silently undoes the whole zone design.",
      "Aturan any-to-any yang longgar di atas aturan deny diam-diam membatalkan seluruh desain zona.",
    ),
    lessons: [
      copy("Why a DMZ limits the blast radius", "Kenapa DMZ membatasi dampak serangan"),
      copy("Ordering stateful rules and NAT", "Mengurutkan aturan stateful dan NAT"),
      copy("Testing firewall rules from every zone", "Menguji aturan firewall dari tiap zona"),
    ],
  },

  qos: {
    scene: "qos",
    shortTitle: copy("QoS voice + data", "QoS voice + data"),
    viewSize: 9.2,
    target: [0.15, 0.65, 0.3],
    nodes: [
      {
        id: "voip",
        label: copy("VoIP", "VoIP"),
        tag: copy("RTP/SIP · priority", "RTP/SIP · prioritas"),
        pos: [-2.25, 0, 1.55],
        size: [1.35, 0.5, 1.0],
        color: "green",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "cctv",
        label: copy("CCTV", "CCTV"),
        tag: copy("Continuous streams", "Stream kontinu"),
        pos: [-2.25, 0, 0.15],
        size: [1.35, 0.5, 1.0],
        color: "blue",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "data",
        label: copy("Bulk data", "Data massal"),
        tag: copy("Downloads · best effort", "Unduhan · best effort"),
        pos: [-2.25, 0, -1.25],
        size: [1.35, 0.5, 1.0],
        color: "yellow",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "rtr",
        label: copy("QoS router", "Router QoS"),
        tag: copy("Mangle · queues", "Mangle · antrean"),
        pos: [0.1, 0, 0.2],
        size: [1.45, 1.1, 1.45],
        color: "rose",
        shape: "block",
        detail: "router",
      },
      {
        id: "isp",
        label: copy("Uplink", "Uplink"),
        tag: copy("Shared bandwidth", "Bandwidth bersama"),
        pos: [1.95, 0, -1.2],
        size: [1.6, 0.72, 1.35],
        color: "steel",
        shape: "cloud",
        detail: "tag",
        labelOffset: [0, 1.1, 0],
      },
      {
        id: "test",
        label: copy("Jitter test", "Uji jitter"),
        tag: copy("Target vs real", "Target vs nyata"),
        pos: [0.35, 0, 2.15],
        size: [0.95, 0.46, 0.95],
        color: "lilac",
        shape: "plate",
        detail: "tag",
      },
    ],
    edges: [
      { id: "voipRtr", from: "voip", to: "rtr", steps: [1, 2, 3, 4, 5] },
      { id: "cctvRtr", from: "cctv", to: "rtr", steps: [1, 2, 3, 5] },
      { id: "dataRtr", from: "data", to: "rtr", steps: [1, 2, 3, 5] },
      { id: "rtrIsp", from: "rtr", to: "isp", steps: [2, 3, 4, 5] },
      { id: "rtrTest", from: "rtr", to: "test", steps: [4, 5] },
    ],
    steps: [
      { focus: ["voip", "cctv", "data", "rtr"], edges: [] },
      {
        focus: ["voip", "cctv", "data", "rtr"],
        edges: ["voipRtr", "cctvRtr", "dataRtr"],
      },
      {
        focus: ["voip", "cctv", "data", "rtr", "isp"],
        edges: ["voipRtr", "cctvRtr", "dataRtr", "rtrIsp"],
      },
      {
        focus: ["voip", "cctv", "data", "rtr", "isp"],
        edges: ["voipRtr", "cctvRtr", "dataRtr", "rtrIsp"],
      },
      {
        focus: ["voip", "rtr", "test", "isp"],
        edges: ["voipRtr", "rtrIsp", "rtrTest"],
      },
      {
        focus: ["voip", "cctv", "data", "rtr", "test"],
        edges: ["voipRtr", "cctvRtr", "dataRtr", "rtrTest"],
      },
    ],
    meters: [
      { label: copy("Classes", "Kelas"), values: ["—", "3", "3", "3", "3", "3"] },
      { label: copy("Marks", "Mark"), values: ["—", "—", "HIT", "HIT", "HIT", "HIT"] },
      { label: copy("Queues", "Antrean"), values: ["—", "—", "PRIO", "PRIO", "PRIO", "PRIO"] },
      { label: copy("Jitter", "Jitter"), values: ["—", "—", "—", "—", "MEASURED", "ON TARGET"] },
    ],
    watchOut: copy(
      "A queue that never matches any packet gives no QoS; confirm the counters rise before believing the result.",
      "Antrean yang tidak pernah cocok dengan paket tidak memberi QoS; pastikan counter naik sebelum percaya hasilnya.",
    ),
    lessons: [
      copy("Why classification comes before queueing", "Kenapa klasifikasi harus sebelum antrean"),
      copy("Priority vs reserved bandwidth vs ceilings", "Prioritas vs bandwidth cadangan vs ceiling"),
      copy("Reading jitter and delay under real load", "Membaca jitter dan delay di bawah beban nyata"),
    ],
  },

  noc: {
    scene: "noc",
    shortTitle: copy("NOC monitoring", "Monitoring NOC"),
    viewSize: 9.2,
    target: [0.1, 0.65, 0.1],
    nodes: [
      {
        id: "devices",
        label: copy("Devices", "Perangkat"),
        tag: copy("Router · switch · AP", "Router · switch · AP"),
        pos: [-2.3, 0, 0.5],
        size: [1.5, 0.9, 1.5],
        color: "blue",
        shape: "block",
        detail: "switch",
      },
      {
        id: "snmp",
        label: copy("SNMP", "SNMP"),
        tag: copy("Polls · traps", "Polling · trap"),
        pos: [-0.8, 0, -0.75],
        size: [0.95, 0.46, 0.95],
        color: "lilac",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "zabbix",
        label: copy("Zabbix", "Zabbix"),
        tag: copy("Items · triggers", "Item · trigger"),
        pos: [0.75, 0, 0.55],
        size: [1.4, 1.25, 1.3],
        color: "green",
        shape: "block",
        detail: "server",
      },
      {
        id: "alert",
        label: copy("On-call", "On-call"),
        tag: copy("Alert + escalation", "Alert + eskalasi"),
        pos: [2.3, 0, 1.7],
        size: [1.1, 0.6, 1.1],
        color: "rose",
        shape: "plate",
        detail: "tag",
      },
      {
        id: "backup",
        label: copy("Backup store", "Penyimpanan backup"),
        tag: copy("Configs + checksums", "Konfigurasi + checksum"),
        pos: [1.0, 0, -1.85],
        size: [1.4, 0.85, 1.3],
        color: "yellow",
        shape: "block",
        detail: "folder",
      },
      {
        id: "runbook",
        label: copy("Runbook", "Runbook"),
        tag: copy("Incident steps", "Langkah insiden"),
        pos: [2.25, 0, -0.8],
        size: [0.95, 0.46, 0.95],
        color: "steel",
        shape: "plate",
        detail: "tag",
      },
    ],
    edges: [
      { id: "devicesSnmp", from: "devices", to: "snmp", steps: [1, 2, 3, 5] },
      { id: "snmpZabbix", from: "snmp", to: "zabbix", steps: [1, 2, 5] },
      { id: "zabbixAlert", from: "zabbix", to: "alert", steps: [2, 4, 5] },
      { id: "devicesBackup", from: "devices", to: "backup", steps: [3, 5] },
      { id: "alertRunbook", from: "alert", to: "runbook", steps: [4, 5] },
    ],
    steps: [
      { focus: ["devices", "snmp"], edges: [] },
      { focus: ["devices", "snmp", "zabbix"], edges: ["devicesSnmp", "snmpZabbix"] },
      { focus: ["snmp", "zabbix", "alert"], edges: ["snmpZabbix", "zabbixAlert"] },
      { focus: ["devices", "backup", "zabbix"], edges: ["devicesBackup"] },
      { focus: ["zabbix", "alert", "runbook"], edges: ["zabbixAlert", "alertRunbook"] },
      {
        focus: ["devices", "snmp", "zabbix", "alert", "backup", "runbook"],
        edges: ["devicesSnmp", "snmpZabbix", "zabbixAlert", "devicesBackup", "alertRunbook"],
      },
    ],
    meters: [
      { label: copy("SNMP", "SNMP"), values: ["—", "RAW", "POLLING", "POLLING", "POLLING", "POLLING"] },
      { label: copy("Traps", "Trap"), values: ["—", "—", "TESTED", "TESTED", "TESTED", "TESTED"] },
      { label: copy("Backups", "Backup"), values: ["—", "—", "—", "DIFFED", "DIFFED", "DIFFED"] },
      { label: copy("Alerts", "Alert"), values: ["—", "—", "—", "—", "RUNBOOK", "PASS"] },
    ],
    watchOut: copy(
      "A dashboard built before raw polling is proven will show empty graphs and hide the real fault.",
      "Dashboard yang dibuat sebelum polling mentah terbukti hanya menampilkan grafik kosong dan menutupi gangguan sebenarnya.",
    ),
    lessons: [
      copy("Why raw data comes before dashboards", "Kenapa data mentah harus sebelum dashboard"),
      copy("Triggers, traps and escalation together", "Trigger, trap, dan eskalasi bekerja bersama"),
      copy("Proving alerts with injected failures", "Membuktikan alert dengan gangguan buatan"),
    ],
  },
};

export function getProjectLab(scene: ProjectScene): LabSpec {
  return PROJECT_LABS[scene];
}

export const LAB_PROJECT_ORDER: ProjectScene[] = [
  "network",
  "server",
  "database",
  "cctv",
  "audit",
  "web",
  "campus",
  "ospf",
  "dualwan",
  "vpn",
  "firewall",
  "qos",
  "noc",
];
