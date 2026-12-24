import type { Locale } from "@/fixtures/profile";

export type RobotSectionId = "home" | "build" | "work" | "profile" | "skills" | "about" | "record" | "contact";

export type RobotCopy = {
  name: string;
  status: string;
  railTag: string;
  openAria: (section: string) => string;
  bubbleKicker: (index: string, label: string) => string;
  notes: Record<RobotSectionId, string>;
  panel: {
    ask: string;
    intro: string;
    placeholder: string;
    send: string;
    close: string;
    closeAria: string;
    optionsLabel: string;
    hints: Record<RobotSectionId, string>;
    inputLabel: string;
  };
  travel: (label: string) => string;
  already: string;
  noMatch: string;
};

const en: RobotCopy = {
  name: "GUIDE-01",
  status: "ONLINE · RAIL MODE",
  railTag: "RAIL UNIT",
  openAria: (section) => `Open robot guide — you are in ${section}`,
  bubbleKicker: (index, label) => `POSITION · ${index} ${label.toUpperCase()}`,
  notes: {
    home: "Home deck. Scroll slowly and I'll walk the rails with you.",
    build: "Build rack. Scroll on — the words light up and the hardware turns.",
    work: "Work deck. Six case files, each with a server-room flow.",
    profile: "Profile plate. This is who shows up on site.",
    skills: "Skill matrix. Everything I carry into a deployment.",
    about: "About bay. The story behind the cables.",
    record: "Career log. Jobs, campus and certifications.",
    contact: "Contact terminal. Open a channel from here.",
  },
  panel: {
    ask: "Where should I take you?",
    intro: "Pick a deck, or ask me in your own words.",
    placeholder: "e.g. take me to the projects",
    send: "Go",
    close: "Close guide",
    closeAria: "Close the robot guide",
    optionsLabel: "Section decks",
    inputLabel: "Ask the robot guide",
    hints: {
      home: "Back to the top rail",
      build: "Switch, FortiGate, AP, router",
      work: "Projects & case rooms",
      profile: "Identity & field kit",
      skills: "Tools and levels",
      about: "Story and principles",
      record: "Experience and certificates",
      contact: "Open a channel",
    },
  },
  travel: (label) => `Right away — riding the rail to ${label}. Follow me.`,
  already: "We're already standing on this deck.",
  noMatch: "I didn't catch a deck. Try: work, profile, skills, about, career or contact.",
};

const id: RobotCopy = {
  name: "GUIDE-01",
  status: "ONLINE · MODE RAIL",
  railTag: "UNIT RAIL",
  openAria: (section) => `Buka pemandu robot — kamu ada di ${section}`,
  bubbleKicker: (index, label) => `POSISI · ${index} ${label.toUpperCase()}`,
  notes: {
    home: "Dek beranda. Scroll pelan, aku jalan lewat rail bareng kamu.",
    build: "Rak rakit. Gulir terus — katanya menyala dan perangkatnya berputar.",
    work: "Dek kerja. Enam berkas kasus, tiap satu ada alur ruang servernya.",
    profile: "Papan profil. Ini yang muncul kalau dipanggil ke lokasi.",
    skills: "Matriks skill. Semua yang aku bahuin saat deployment.",
    about: "Ruangan tentang. Cerita di balik kabelnya.",
    record: "Log karier. Kerja, kampus, dan sertifikasi.",
    contact: "Terminal kontak. Buka channel dari sini.",
  },
  panel: {
    ask: "Mau diantar ke mana?",
    intro: "Pilih deknya, atau tanya pakai katamu sendiri.",
    placeholder: "mis. antar aku ke proyek",
    send: "Jalan",
    close: "Tutup pemandu",
    closeAria: "Tutup pemandu robot",
    optionsLabel: "Dek section",
    inputLabel: "Tanya pemandu robot",
    hints: {
      home: "Balik ke rail paling atas",
      build: "Switch, FortiGate, AP, router",
      work: "Proyek & ruang kasus",
      profile: "Data diri & perangkat",
      skills: "Tools dan levelnya",
      about: "Cerita dan prinsip",
      record: "Pengalaman & sertifikat",
      contact: "Buka channel",
    },
  },
  travel: (label) => `Siap — aku jalan lewat rail ke ${label}. Ikut aku.`,
  already: "Kita memang sudah berdiri di dek ini.",
  noMatch: "Aku belum nangkep deknya. Coba: proyek, profil, skill, tentang, karier, atau kontak.",
};

const SECTION_KEYWORDS: Array<[RobotSectionId, string[]]> = [
  ["home", ["home", "beranda", "awal", "atas", "top", "mulai", "start"]],
  ["build", ["build", "rakit", "switch", "fortigate", "firewall", "access point", "accesspoint", "router", "mikrotik", "hardware", "perangkat"]],
  ["work", ["work", "project", "projects", "proyek", "kerja", "portfolio", "portofolio", "case", "kasus"]],
  ["profile", ["profile", "profil", "data", "diri", "biodata", "who", "siapa", "identity"]],
  ["skills", ["skill", "skills", "kemampuan", "tools", "tech", "keahlian", "stack"]],
  ["about", ["about", "tentang", "story", "cerita", "siapa saya", "tentang saya", "principle"]],
  ["record", ["record", "career", "karier", "karir", "pengalaman", "cv", "pendidikan", "sertifikasi", "riwayat", "experience"]],
  ["contact", ["contact", "kontak", "hubungi", "email", "channel", "hire", "wa", "whatsapp", "rekrut"]],
];

export function matchRobotSection(raw: string): RobotSectionId | null {
  const query = raw.toLowerCase().trim();
  if (!query) return null;

  for (const [id, words] of SECTION_KEYWORDS) {
    if (words.some((word) => query.includes(word))) return id;
  }
  return null;
}

export const robotCopy: Record<Locale, RobotCopy> = { en, id };
