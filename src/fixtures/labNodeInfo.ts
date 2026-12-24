import type { LabCopy } from "./projectLabs";

/**
 * Short "what is this and what does it do" copy for every device in the
 * case-room 3D labs, keyed by lab scene and node id.
 */
export const LAB_NODE_INFO: Record<string, Record<string, LabCopy>> = {
  network: {
    clients: {
      en: "End-user devices split across three VLANs, so staff, guests and IoT traffic never share one broadcast domain.",
      id: "Perangkat pengguna yang dibagi ke tiga VLAN, agar trafik staf, tamu, dan IoT tidak berbagi satu broadcast domain.",
    },
    sw: {
      en: "Core Layer 2 switch; trunk 802.1Q links tag each frame with its VLAN so traffic reaches the right segment.",
      id: "Switch Layer 2 inti; trunk 802.1Q memberi tag VLAN pada tiap frame agar trafik masuk ke segmen yang benar.",
    },
    rt: {
      en: "MikroTik router; routes between VLANs and runs NAT so internal devices can reach the internet.",
      id: "Router MikroTik; merutekan antar-VLAN dan menjalankan NAT agar perangkat internal bisa ke internet.",
    },
    wan: {
      en: "Internet uplink from the ISP, the single exit for all NAT-translated traffic leaving the network.",
      id: "Uplink internet dari ISP, satu-satunya pintu keluar untuk semua trafik yang sudah di-NAT.",
    },
    vlanA: {
      en: "VLAN 10 dedicated to staff devices; kept isolated from guest and IoT traffic.",
      id: "VLAN 10 khusus perangkat staf; dipisahkan dari trafik tamu dan IoT.",
    },
    vlanB: {
      en: "VLAN 20 for guests; they get internet access only and no route to internal VLANs.",
      id: "VLAN 20 untuk tamu; hanya dapat internet tanpa akses ke VLAN internal.",
    },
    vlanC: {
      en: "VLAN 30 for IoT devices; isolated from staff data so one device cannot expose the rest.",
      id: "VLAN 30 untuk perangkat IoT; terpisah dari data staf agar satu perangkat tak membuka yang lain.",
    },
  },
  server: {
    server: {
      en: "Ubuntu Server virtual machine that hosts the internal web application.",
      id: "Mesin virtual Ubuntu Server yang menjadi host aplikasi web internal.",
    },
    files: {
      en: "Filesystem layout: the web root lives in /var/www and backups in /backup, on separate paths.",
      id: "Tata folder: root web di /var/www dan backup di /backup, pada jalur terpisah.",
    },
    web: {
      en: "Nginx web server listening on HTTP port 80 and serving the application pages.",
      id: "Web server Nginx yang mendengarkan di port HTTP 80 dan menyajikan halaman aplikasi.",
    },
    db: {
      en: "MySQL database on localhost:3306 storing the application data.",
      id: "Database MySQL di localhost:3306 yang menyimpan data aplikasi.",
    },
    verify: {
      en: "Health check after a reboot to prove web, database and services come back on their own.",
      id: "Cek layanan setelah reboot untuk membuktikan web, database, dan service hidup kembali sendiri.",
    },
  },
  database: {
    legacy: {
      en: "Old database read only as the source; its data is migrated without altering the original.",
      id: "Database lama yang hanya dibaca sebagai sumber; datanya dipindah tanpa mengubah aslinya.",
    },
    fieldmap: {
      en: "Field mapping that matches each old column to its new name and type.",
      id: "Peta field yang mencocokkan tiap kolom lama ke nama dan tipe barunya.",
    },
    mysql: {
      en: "Target MySQL database for the employee system, filled from the migrated data.",
      id: "Database MySQL target untuk sistem pegawai, diisi dari data hasil migrasi.",
    },
    app: {
      en: "Internal employee web app that now reads and writes to the new database.",
      id: "Aplikasi web pegawai internal yang sekarang membaca dan menulis ke database baru.",
    },
    backup: {
      en: "Scheduled PostgreSQL backup that protects the migrated data for recovery.",
      id: "Backup PostgreSQL terjadwal yang melindungi data hasil migrasi untuk pemulihan.",
    },
  },
  cctv: {
    cameraA: {
      en: "IP camera 01 at the site office; sends video over UTP cable and is powered by PoE.",
      id: "Kamera IP 01 di kantor site; mengirim video lewat kabel UTP dan mendapat daya dari PoE.",
    },
    cameraB: {
      en: "IP camera 02 at the site office; its stream feeds the same recorder over the same cable path.",
      id: "Kamera IP 02 di kantor site; stream-nya masuk ke perekam yang sama lewat jalur kabel yang sama.",
    },
    junction: {
      en: "Junction box with the PoE switch/connector that powers both cameras and joins their UTP runs.",
      id: "Kotak sambung berisi switch/konektor PoE yang memberi daya kedua kamera dan menyatukan kabel UTP.",
    },
    nvr: {
      en: "Network video recorder host that receives the camera streams and stores the recordings.",
      id: "Host perekam video jaringan (NVR) yang menerima stream kamera dan menyimpan rekaman.",
    },
    display: {
      en: "Monitoring display showing the live view from the NVR for staff on site.",
      id: "Layar monitoring yang menampilkan tayangan langsung dari NVR untuk staf di site.",
    },
  },
  audit: {
    site: {
      en: "SPBU site being inspected; one of three regions covered by the audit.",
      id: "Site SPBU yang diperiksa; salah satu dari tiga wilayah dalam audit ini.",
    },
    server: {
      en: "Site server inspected for running services, logs and configuration.",
      id: "Server site yang diperiksa layanan aktif, log, dan konfigurasinya.",
    },
    network: {
      en: "Switch and router checked for link quality, switch ports and routing.",
      id: "Switch dan router yang dicek kualitas tautan, port switch, dan routing.",
    },
    atg: {
      en: "Automatic tank gauge; measures fuel level and sends tank readings to the site system.",
      id: "Automatic tank gauge; mengukur level BBM dan mengirim data tangki ke sistem site.",
    },
    pos: {
      en: "Point of sale terminal at the fuel pump; records each sale transaction.",
      id: "Terminal point of sale di pompa BBM; mencatat setiap transaksi penjualan.",
    },
    report: {
      en: "Inspection report collecting findings and recommendations per site.",
      id: "Laporan inspeksi yang mengumpulkan temuan dan rekomendasi tiap site.",
    },
  },
  web: {
    students: {
      en: "Students using the learning platform; the target users of the design.",
      id: "Mahasiswa pengguna platform belajar; pengguna sasaran rancangan ini.",
    },
    ui: {
      en: "React interface that runs the learning flow in the browser for students.",
      id: "Antarmuka React yang menjalankan alur belajar di browser untuk mahasiswa.",
    },
    api: {
      en: "FastAPI backend exposing REST endpoints that the interface calls for data.",
      id: "Backend FastAPI yang menyediakan endpoint REST untuk diambil antarmuka.",
    },
    model: {
      en: "Recommendation scoring model; ranks learning content for each student.",
      id: "Model skor rekomendasi; memberi peringkat konten belajar untuk tiap mahasiswa.",
    },
    sus: {
      en: "System Usability Scale test used to prove the +16% usability improvement.",
      id: "Uji System Usability Scale untuk membuktikan kenaikan kegunaan +16%.",
    },
  },
  campus: {
    depts: {
      en: "Departments split into staff, lab and guest VLANs at the access layer.",
      id: "Departemen yang dibagi ke VLAN staf, lab, dan tamu di lapisan akses.",
    },
    access: {
      en: "Access switch; connects users to the network and enforces port security.",
      id: "Switch akses; menghubungkan pengguna ke jaringan dan menerapkan port security.",
    },
    dist: {
      en: "Distribution switch; aggregates access switches over trunks and runs STP against loops.",
      id: "Switch distribusi; menggabungkan switch akses lewat trunk dan menjalankan STP cegah loop.",
    },
    core: {
      en: "Layer 3 core switch; handles inter-VLAN routing and DHCP relay.",
      id: "Switch inti Layer 3; menjalankan routing antar-VLAN dan DHCP relay.",
    },
    edge: {
      en: "Edge router; provides the default route and NAT out to the internet.",
      id: "Router tepi; menyediakan rute default dan NAT keluar ke internet.",
    },
    isp: {
      en: "ISP handoff at the internet edge; the boundary of the campus network.",
      id: "Titik serah ISP di tepi internet; batas jaringan kampus.",
    },
    acl: {
      en: "Access control list that blocks guest VLAN traffic from reaching internal resources.",
      id: "Access control list yang memblokir trafik VLAN tamu menuju sumber daya internal.",
    },
  },
  ospf: {
    hq: {
      en: "HQ router acting as area border router (ABR); connects area 0 to the branch areas.",
      id: "Router HQ sebagai area border router (ABR); menghubungkan area 0 ke area cabang.",
    },
    hqLan: {
      en: "HQ LAN with VLAN 10/20/30, advertised into OSPF area 0.",
      id: "LAN HQ dengan VLAN 10/20/30 yang diiklankan ke OSPF area 0.",
    },
    brA: {
      en: "BR-A is the branch router for area 1 (stub): one uplink to HQ, and all non-local traffic goes to HQ via a default route.",
      id: "BR-A adalah router cabang untuk area 1 (stub): satu uplink ke HQ, dan semua trafik non-lokal dikirim ke HQ lewat default route.",
    },
    brB: {
      en: "BR-B is the branch router for area 2 (stub); one uplink to HQ with a default route.",
      id: "BR-B adalah router cabang untuk area 2 (stub); satu uplink ke HQ dengan default route.",
    },
    brC: {
      en: "BR-C is the branch router for area 3 (stub); one uplink to HQ with a default route.",
      id: "BR-C adalah router cabang untuk area 3 (stub); satu uplink ke HQ dengan default route.",
    },
    isp: {
      en: "Guest and default egress to the internet, advertised from the HQ router.",
      id: "Egress tamu dan default ke internet, diiklankan dari router HQ.",
    },
    summary: {
      en: "ABR summary route (/16) that advertises branch networks toward area 0.",
      id: "Rute ringkas ABR (/16) yang mengiklankan jaringan cabang ke area 0.",
    },
  },
  dualwan: {
    lan: {
      en: "Client groups (staff, lab, guest) whose traffic is split across the two ISPs.",
      id: "Grup klien (staf, lab, tamu) yang trafiknya dibagi ke dua ISP.",
    },
    rtr: {
      en: "MikroTik router using mangle rules and recursive routes to monitor and select both ISPs.",
      id: "Router MikroTik dengan mangle dan rute rekursif untuk memantau dan memilih kedua ISP.",
    },
    ispA: {
      en: "Primary ISP line carrying staff traffic; fails over to ISP-B when it drops.",
      id: "Jalur ISP utama untuk trafik staf; dialihkan ke ISP-B saat putus.",
    },
    ispB: {
      en: "Backup ISP carrying lab and guest traffic and taking over when ISP-A fails.",
      id: "ISP cadangan untuk trafik lab dan tamu, mengambil alih saat ISP-A gagal.",
    },
    probeA: {
      en: "Upstream probe that checks whether ISP-A is reachable so failover can trigger.",
      id: "Probe upstream yang mengecek keterjangkauan ISP-A agar failover bisa terpicu.",
    },
    probeB: {
      en: "Upstream probe that checks whether ISP-B is reachable as the backup path.",
      id: "Probe upstream yang mengecek keterjangkauan ISP-B sebagai jalur cadangan.",
    },
  },
  vpn: {
    brLan: {
      en: "Branch LAN (192.168.20.0/24) behind the branch router; its traffic needs the tunnel to reach HQ.",
      id: "LAN cabang (192.168.20.0/24) di belakang router cabang; trafiknya butuh tunnel untuk ke HQ.",
    },
    brRtr: {
      en: "Branch edge router; encrypts branch traffic into the IPsec tunnel toward HQ.",
      id: "Router tepi cabang; mengenkripsi trafik cabang ke tunnel IPsec menuju HQ.",
    },
    inet: {
      en: "Public internet; carries the tunnel's encrypted packets between both sites.",
      id: "Internet publik; membawa paket terenkripsi tunnel antara kedua site.",
    },
    tunnel: {
      en: "IPsec security association (ESP/IKEv2) that protects and authenticates traffic between branch and HQ.",
      id: "Asosiasi keamanan IPsec (ESP/IKEv2) yang melindungi dan mengautentikasi trafik cabang-HQ.",
    },
    hqEdge: {
      en: "HQ edge router; the other end of the IPsec tunnel that decrypts and forwards traffic.",
      id: "Router tepi HQ; ujung lain tunnel IPsec yang mendekripsi dan meneruskan trafik.",
    },
    hqLan: {
      en: "HQ server network (192.168.10.0/24) reachable only through the tunnel from the branch.",
      id: "Jaringan server HQ (192.168.10.0/24) yang hanya bisa dicapai cabang lewat tunnel.",
    },
  },
  firewall: {
    lan: {
      en: "Inside zone; staff PCs that may reach the internet through the firewall.",
      id: "Zona inside; PC staf yang boleh ke internet lewat firewall.",
    },
    fw: {
      en: "Core firewall; default-deny policy with logging on every rule decision.",
      id: "Firewall inti; kebijakan default-deny dengan log pada tiap keputusan aturan.",
    },
    dmz: {
      en: "DMZ hosting public web/mail services on ports 80 and 443 only.",
      id: "DMZ yang menampung layanan web/mail publik hanya di port 80 dan 443.",
    },
    wan: {
      en: "Outside zone; the untrusted internet side of the firewall.",
      id: "Zona outside; sisi internet yang tidak tepercaya dari firewall.",
    },
    rules: {
      en: "Rule matrix mapping zones and ports to allow or deny actions.",
      id: "Matriks aturan yang memetakan zona dan port ke aksi izinkan atau tolak.",
    },
  },
  qos: {
    voip: {
      en: "VoIP calls (RTP/SIP) that get the highest queue priority to stay clear.",
      id: "Panggilan VoIP (RTP/SIP) yang mendapat prioritas antrean tertinggi agar lancar.",
    },
    cctv: {
      en: "CCTV video streams that need steady bandwidth so recording stays smooth.",
      id: "Stream video CCTV yang butuh bandwidth stabil agar rekaman lancar.",
    },
    data: {
      en: "Bulk downloads (best effort); they use whatever bandwidth is left over.",
      id: "Unduhan massal (best effort); memakai bandwidth sisa.",
    },
    rtr: {
      en: "QoS router using mangle and queues to classify traffic and shape bandwidth.",
      id: "Router QoS dengan mangle dan antrean untuk mengklasifikasi trafik dan membatasi bandwidth.",
    },
    isp: {
      en: "Shared internet uplink whose bandwidth is divided between the queues.",
      id: "Uplink internet bersama yang bandwidth-nya dibagi ke antrean.",
    },
    test: {
      en: "Jitter test comparing target values against real latency and jitter.",
      id: "Uji jitter yang membandingkan target dengan latensi dan jitter nyata.",
    },
  },
  noc: {
    devices: {
      en: "Routers, switches and access points that are polled and monitored.",
      id: "Router, switch, dan access point yang di-polling dan dipantau.",
    },
    snmp: {
      en: "SNMP polling and traps that carry device metrics and events to the monitor.",
      id: "Polling dan trap SNMP yang membawa metrik dan event perangkat ke monitoring.",
    },
    zabbix: {
      en: "Zabbix server storing items and triggers that decide when an alert should fire.",
      id: "Server Zabbix yang menyimpan item dan trigger untuk menentukan kapan alert menyala.",
    },
    alert: {
      en: "On-call alert and escalation path that notifies the engineer when a trigger fires.",
      id: "Alert on-call dan jalur eskalasi yang memberi tahu engineer saat trigger menyala.",
    },
    backup: {
      en: "Backup store for device configs and checksums, so changes can be compared over time.",
      id: "Penyimpanan backup konfigurasi perangkat dan checksum, agar perubahan bisa dibandingkan.",
    },
    runbook: {
      en: "Runbook of incident steps the engineer follows to respond to an alert.",
      id: "Runbook berisi langkah insiden yang diikuti engineer saat menanggapi alert.",
    },
  },
};

export function getNodeInfo(scene: string, nodeId: string): LabCopy | undefined {
  return LAB_NODE_INFO[scene]?.[nodeId];
}
