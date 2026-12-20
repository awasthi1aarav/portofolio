export type ProjectCategory = 'hardware' | 'space' | 'fullstack';

export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: string;
  year: string;
  role: string;
  stack: string[];
  problem: string;
  constraints: string;
  architectureSummary: string;
  whatBroke: string;
  codeTitle?: string;
  codeSnippet?: string;
  specs: { label: string; value: string }[];
  heroImage?: {
    url: string;
    alt: string;
    caption: string;
  };
  gallery?: {
    url: string;
    alt: string;
    caption: string;
  }[];
  schematicId?: 'aura' | 'lc41' | 'argus' | 'pedrakshak' | 'solartracker' | 'orderlybites';
  links: ProjectLink[];
}

export const PROFILE = {
  name: 'Aarav Awasthi',
  location: 'Lucknow, India',
  school: 'St. Fidelis College, Lucknow · Class XII (ISC)',
  icse: 'ICSE Class X: 95.2%',
  heroSubline: 'embedded hardware, space software, and full-stack systems built in lucknow',
  aboutParagraph:
    'Started in 2020 after accidentally booting Ubuntu on an uncle’s laptop and watching a firewall script run in Notepad++. Today the work spans SecureX (a military-base security simulation shown at MICFEST 2025 for Naferion), ESP32 safety wearables, NASA Space Apps builds with Orbital Five, cloud architecture, and an 86K+ YouTube audience—alongside piano, NCC leadership with NACT, and Lucknow trails.',
  email: 'aarav10awasthi@gmail.com',
  links: {
    github: 'https://github.com/awasthi1aarav',
    linkedin: 'https://www.linkedin.com/in/awasthiaarav/',
    instagram: 'https://www.instagram.com/impact.of.awasthi/',
    youtubeSkygliders: 'https://www.youtube.com/@Skygliders_',
    youtubeZenith: 'https://www.youtube.com/@zeni_th_vibe',
  },
  proofBar: [
    'NASA Space Apps 2026',
    'DST INSPIRE MANAK',
    '4× Oracle Cloud Certified',
    '86K+ YouTube Audience',
    'Best Cadet CATC-230',
  ],
};

export const DISCIPLINES = [
  {
    num: '01',
    name: 'SecureX · MICFEST 2025 (Naferion)',
    desc: 'Flagship physical military-base security system simulation built for Naferion (inter-school competition) and presented live at MICFEST 2025, combining a scale restricted-base structure with IR intrusion sensors and automated alert logic.',
  },
  {
    num: '02',
    name: 'Embedded Hardware & INSPIRE MANAK',
    desc: 'Shakti Tag (ESP32 + SIM800L + TinyGPS++ + 3.7V Li-Ion buck rail, presented at DST INSPIRE MANAK), Solar Sun Tracker (LDR + servo deadband control), ARGUS (Shakti Tag 2.0 R&D), and Ped-Rakshak (INSPIRE MANAK crop-protection concept).',
  },
  {
    num: '03',
    name: 'NASA Space Apps 2026 · Orbital Five',
    desc: 'AURA Crew Health System (live multi-mission astronaut vitals, NASA 5 Hazards body map, offline behavioral safety escalation) and LC-41 · The Last Lifeline (playable Voyager 1 1977 Grand Tour mass & RTG decay simulator).',
  },
  {
    num: '04',
    name: 'Full-Stack & 4× Oracle Cloud',
    desc: 'Orderly Bites (QR restaurant operations SaaS with RBAC), 2× Inter-School Coding Competition Winner, and 4× Oracle Cloud certifications (95% AI Foundations, 88% OCI Foundations, 85% Data Platform, 74% Multicloud Architect).',
  },
  {
    num: '05',
    name: 'NCC Leadership & NACT',
    desc: 'Co-Founder & Operations In-Charge of NACT (cadet-led community action and mentoring initiative), Best Cadet at CATC-230, and NCC ‘A’ Certificate (Grade A, 64 UP Battalion).',
  },
  {
    num: '06',
    name: 'Digital Media (86K+), Academics, Music & Sports',
    desc: 'Built @Skygliders_ (81K+) & @zeni_th_vibe (5K+) with DaVinci Resolve, CapCut & Blender; 95.2% ICSE Class X (St. Fidelis, Lucknow); 1st Piano U.P. Mahotsav, 3rd Lucknow Mahotsav; 1st School Swimming, Zonal Swimming & Tennis.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'securex',
    index: '01',
    title: 'SecureX Simulation',
    subtitle: 'Military-Base Security System Simulation · MICFEST 2025 (Naferion)',
    category: 'hardware',
    categoryLabel: 'Flagship · Hardware & Security',
    status: 'Flagship Build',
    year: '2025',
    role: 'Builder & Presenter · Naferion Inter-School Competition · MICFEST 2025',
    stack: ['IR Intrusion Sensors', 'Embedded Control', 'Scale Physical Model', 'Perimeter Alert Logic'],
    problem:
      'Built for Naferion (inter-school competition) and presented live at MICFEST 2025: a physical military-base security system simulation engineered to detect unauthorized perimeter breaches across a restricted compound and trigger automated defense alerts.',
    constraints:
      'Integrating IR intrusion sensors cleanly into a physical scale restricted-base model so live demonstrations at MICFEST 2025 stayed reliable under bright outdoor/courtyard lighting and crowd movement.',
    architectureSummary:
      'Combines a modular physical restricted-base structure with IR perimeter detection zones, embedded controller logic, and real-time intrusion alert triggers—documented with live demo videos, build photos, and code captures on GitHub.',
    whatBroke:
      'Ambient courtyard light at a live competition venue easily triggers unshielded IR sensors falsely; shielding sensor alignment and tightening trigger thresholds kept perimeter detection consistent during live judging.',
    specs: [
      { label: 'Event', value: 'Presented at MICFEST 2025 (built for Naferion)' },
      { label: 'Type', value: 'Physical Military-Base Security System Simulation' },
      { label: 'Detection', value: 'IR perimeter intrusion sensors + automated alert logic' },
      { label: 'Repository', value: 'awasthi1aarav/-SecureX-Simulation' },
    ],
    heroImage: {
      url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation7.jpeg',
      alt: 'Presenting SecureX military-base security system simulation live at MICFEST 2025',
      caption: 'SecureX military-base security simulation presented live at MICFEST 2025.',
    },
    gallery: [
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation3.jpeg',
        alt: 'Scale military-base physical structure of SecureX',
        caption: 'Physical scale restricted-base frame and perimeter layout.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation2.jpeg',
        alt: 'SecureX table assembly view',
        caption: 'Bench structural build prior to MICFEST 2025.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation4.jpeg',
        alt: 'SecureX alternate angle',
        caption: 'Perimeter zone layout detail.',
      },
    ],
    links: [
      {
        label: 'SecureX repo',
        url: 'https://github.com/awasthi1aarav/-SecureX-Simulation',
        primary: true,
      },
    ],
  },
  {
    id: 'shakti-tag',
    index: '02',
    title: 'Shakti Tag',
    subtitle: 'ESP32 Women’s Safety Wearable (GPS + 2G GSM)',
    category: 'hardware',
    categoryLabel: 'Hardware & IoT',
    status: 'Hardware Prototype',
    year: '2025–2026',
    role: 'Solo Builder · Circuit, Firmware & DST INSPIRE MANAK Presenter',
    stack: ['ESP32', 'SIM800L (2G GSM)', 'TinyGPS++', 'UART1 / UART2', 'GPIO 12', 'C++ / Arduino'],
    problem:
      'Phone safety apps fail under panic: unlocking a screen and waiting for mobile data adds fatal delay. Shakti Tag reduces distress alerting to one physical button that sends a live Google Maps SMS without a phone.',
    constraints:
      'Dual hardware UARTs (GPS on GPIO 16/17, SIM800L on GPIO 26/27 at 9600 baud), high-current cellular bursts, and GPIO 12 (MTDI) boot-strapping rules—wired active-LOW to GND using only internal INPUT_PULLUP after boot so flash voltage stays unaffected.',
    architectureSummary:
      'On boot, the ESP32 polls AT, AT+CSQ, AT+CCID, and AT+CREG? until the SIM800L registers on a 2G tower (active in India on Airtel and Vi; Jio is 4G/5G-only). TinyGPS++ parses NMEA streams continuously; pressing GPIO 12 runs AT+CMGF=1 and AT+CMGS to transmit a 6-decimal Maps link.',
    whatBroke:
      'SIM800L transmit spikes browned out the ESP32 over USB power; moving the modem onto a dedicated 3.7V 1000mAh Li-Ion pack through a DC-DC buck regulator with onboard decoupling capacitors fixed the resets. Open bug in v1: indoor GPS cold starts return gps.location.isValid() == false and skip sending instead of falling back to a cached coordinate.',
    codeTitle: 'ShaktiTag.ino — Pinout & SMS Dispatch',
    codeSnippet: `#define BUTTON_PIN 12        // Active-LOW to GND; internal INPUT_PULLUP avoids MTDI boot fault
HardwareSerial gpsSerial(1); // RX 16, TX 17 (9600 baud)
HardwareSerial sim800(2);    // RX 26, TX 27 (9600 baud)

if (!smsSent && digitalRead(BUTTON_PIN) == LOW) {
  delay(50);
  if (digitalRead(BUTTON_PIN) == LOW && gps.location.isValid()) {
    sendATCommand("AT+CMGF=1");
    sim800.print("AT+CMGS=\\""); sim800.print(number); sim800.println("\\"");
    // Wait up to 5000 ms for '>' prompt, send Maps link + Ctrl+Z (26)
  }
}`,
    specs: [
      { label: 'MCU', value: 'ESP32 (CP2102 USB-C, 115200 debug)' },
      { label: 'Power Rail', value: '3.7V 1000mAh Li-Ion + DC-DC buck regulator' },
      { label: 'GPS Bus', value: 'UART1 · GPIO 16 / 17 · TinyGPS++' },
      { label: 'GSM Bus', value: 'UART2 · GPIO 26 / 27 · SIM800L (2G on Airtel/Vi)' },
      { label: 'Trigger', value: 'GPIO 12 · Active-LOW to GND · internal INPUT_PULLUP' },
      { label: 'Recognition', value: 'Presented at DST INSPIRE MANAK (Govt. of India)' },
    ],
    heroImage: {
      url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_11.jpeg',
      alt: 'Shakti Tag wired breadboard assembly with ESP32, GPS patch antenna, buck regulator, and push-button',
      caption: 'Shakti Tag v1 wired breadboard assembly.',
    },
    gallery: [
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_9.jpeg',
        alt: 'Shakti Tag kit layout showing 3.7V 1000mAh Li-Ion battery, DC-DC regulator, GPS patch antenna, ESP32, and switch',
        caption: 'Bench kit: 3.7V 1000mAh Li-Ion, DC-DC regulator, GPS antenna, ESP32, switch.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_7.jpeg',
        alt: 'Macro close-up of ESP32 board showing D12, D26, D27, RX2, TX2 pins',
        caption: 'ESP32 board close-up showing pin assignments.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_8.jpeg',
        alt: 'ESP32 pin header check',
        caption: 'Header inspection prior to wiring.',
      },
    ],
    links: [
      { label: 'Shakti Tag repo', url: 'https://github.com/awasthi1aarav/Shakti_Tag', primary: true },
      { label: 'ShaktiTag.ino', url: 'https://github.com/awasthi1aarav/Shakti_Tag/blob/main/ShaktiTag.ino' },
    ],
  },
  {
    id: 'aura',
    index: '03',
    title: 'AURA — Crew Health System',
    subtitle: 'Multi-Mission Astronaut Health & Habitat Platform',
    category: 'space',
    categoryLabel: 'Space & AI',
    status: 'Live Deployed',
    year: '2026',
    role: 'Orbital Five · NASA Space Apps Challenge 2026',
    stack: ['Python Backend', 'Web Frontend', 'Render', 'Test Suite', 'JSON/CSV Backup'],
    problem:
      'Lunar and Mars crews face minutes-long radio delays with no flight surgeon on board. AURA consolidates crew vitals, cabin environment, and explainable risk alerts into isolated 6-character mission rooms.',
    constraints:
      'Four mission profiles (ISS, deep space, lunar base/rover, Mars base), NASA’s 5 Hazards & HRP risk mapping, 24h–90d trends, and deterministic behavioral-health escalation that never depends on an online AI model.',
    architectureSummary:
      'Python backend serving a live multi-mission dashboard on Render with an interactive human body map, Earth signal-delay orbit calculator, explainable anomaly checks, and JSON/CSV record backup and restore.',
    whatBroke:
      'Early anomaly scores read like black-box numbers a crew wouldn’t trust. Rebuilt alerts to expose the exact drifting metric and decoupled crisis escalation from the AI service so protocols fire offline.',
    specs: [
      { label: 'Event', value: 'NASA Space Apps Challenge 2026' },
      { label: 'Team', value: 'Orbital Five' },
      { label: 'Environments', value: 'ISS · Deep Space · Lunar Base/Rover · Mars Base' },
      { label: 'Safety Rule', value: 'Non-AI-dependent behavioral health escalation' },
    ],
    heroImage: {
      url: '/media/aura_live.png',
      alt: 'AURA Crew Health System live NASA Space Apps dashboard',
      caption: 'Live AURA Crew Health System dashboard (aura-ai-bk7d.onrender.com).',
    },
    schematicId: 'aura',
    links: [
      { label: 'AURA live demo', url: 'https://aura-ai-bk7d.onrender.com', primary: true },
      { label: 'AURA repo', url: 'https://github.com/awasthi1aarav/aura_ai' },
    ],
  },
  {
    id: 'lc-41',
    index: '04',
    title: 'LC-41 · The Last Lifeline',
    subtitle: 'Voyager 1 Mission Design & Deep-Space Simulation Game',
    category: 'space',
    categoryLabel: 'Space & AI',
    status: 'Playable Build',
    year: '2026',
    role: 'Orbital Five · NASA Space Apps Challenge 2026',
    stack: ['HTML5 / CSS3', 'Vanilla JavaScript', 'Orbital Mass Math', 'GitHub Pages'],
    problem:
      'Named after Cape Canaveral Launch Complex 41 (Voyager 1, 5 Sep 1977), LC-41 forces real launch-vehicle mass trade-offs and RTG nuclear power decay before branching into a speculative deep-space timeline.',
    constraints:
      'Strict Atlas-Centaur vs. Titan IIIE-Centaur payload caps, 1977–1979 Grand Tour windows, 10 real Voyager instruments, hydrazine reserves, and multi-decade RTG wattage decay.',
    architectureSummary:
      'Browser-native 3-phase simulator hosted on GitHub Pages: spacecraft assembly bay with hard mass checks, the real Grand Tour under shrinking power budgets, and a what-if branch where Voyager dispatches a mining drone.',
    whatBroke:
      'Early strict mass caps made first runs unwinnable without clear pre-launch visibility into RTG decay curves and per-instrument power draw—fixed by surfacing live wattage budgets directly in the configurator.',
    specs: [
      { label: 'Event', value: 'NASA Space Apps Challenge 2026' },
      { label: 'Team', value: 'Orbital Five' },
      { label: 'Launchers', value: 'Atlas-Centaur vs. Titan IIIE-Centaur' },
      { label: 'Payload', value: 'RTGs · Hydrazine · 10 Real Instruments' },
    ],
    heroImage: {
      url: '/media/lc41_live.png',
      alt: 'LC-41 The Last Lifeline retro JPL Mission Control terminal',
      caption: 'Live LC-41 Mission Control terminal (awasthi1aarav.github.io/LC-41/).',
    },
    schematicId: 'lc41',
    links: [
      { label: 'Play LC-41', url: 'https://awasthi1aarav.github.io/LC-41/', primary: true },
      { label: 'LC-41 repo', url: 'https://github.com/awasthi1aarav/LC-41' },
    ],
  },
  {
    id: 'argus',
    index: '05',
    title: 'ARGUS',
    subtitle: 'Augmented Reality Guardian Utility System (Shakti Tag 2.0)',
    category: 'hardware',
    categoryLabel: 'Hardware & IoT',
    status: 'Work in Progress',
    year: '2026',
    role: 'Solo Architect · Systems & Modular Repo Structure',
    stack: ['Wearable AR Concepts', 'Computer Vision', 'Voice Assistance', 'Modular Monorepo'],
    problem:
      'Next-generation architecture for Shakti Tag 2.0 addressing 2G GSM power draw, indoor GPS cold starts, and lack of situational awareness.',
    constraints:
      'Work in progress: the GitHub repo currently holds the modular folder scaffold (hardware/, firmware/, software/, ai-modules/, mobile-app/, research/) while implementation is underway.',
    architectureSummary:
      'Separates the low-power embedded SOS core from heavier vision/voice inference so emergency telemetry survives even when AR modules sleep, targeting LTE-M / NB-IoT migration.',
    whatBroke:
      'Combining vision models, AR display concepts, and cellular telemetry on one MCU blows past wearable battery and thermal budgets—forcing clean hardware/companion boundaries before writing firmware.',
    specs: [
      { label: 'Status', value: 'Work in Progress (repo scaffolded; code in development)' },
      { label: 'Next Milestone', value: 'LTE-M / NB-IoT migration + cached GPS fallback' },
    ],
    schematicId: 'argus',
    links: [
      {
        label: 'ARGUS repo (WIP)',
        url: 'https://github.com/awasthi1aarav/ARGUS-Augmented-Reality-Guardian-Utility-System',
        primary: true,
      },
    ],
  },
  {
    id: 'solar-tracker',
    index: '06',
    title: 'Solar Sun Tracker',
    subtitle: 'Closed-Loop LDR + Servo Embedded Rig',
    category: 'hardware',
    categoryLabel: 'Hardware & IoT',
    status: 'Work in Progress',
    year: '2025–2026',
    role: 'Solo Builder · Sensors, Actuators & Control Loop',
    stack: ['Embedded C++', 'LDR Sensors', 'Servo Motors', 'Closed-Loop Control'],
    problem:
      'Fixed panels lose efficiency off-axis. This bench rig tests differential analog light sensing and closed-loop servo alignment without astronomical clocks.',
    constraints:
      'Work in progress: control loop and bench hardware are under iteration; public repo and demo clip pending enclosure mounting.',
    architectureSummary:
      'Paired LDR voltage dividers measure light differential across the panel and step the servo incrementally until the error falls inside a calibrated deadband.',
    whatBroke:
      'Early runs oscillated nonstop under indoor fluorescent lighting and passing shadows. Adding a deadband threshold and rolling sample smoothing stopped servo chatter.',
    specs: [
      { label: 'Status', value: 'Work in Progress (local bench iteration)' },
      { label: 'Control Fix', value: 'Calibrated deadband + sample smoothing' },
    ],
    schematicId: 'solartracker',
    links: [],
  },
  {
    id: 'orderly-bites',
    index: '07',
    title: 'Orderly Bites',
    subtitle: 'QR Restaurant Operations SaaS',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Simulation',
    status: 'Work in Progress',
    year: '2025–2026',
    role: 'Solo Builder · Full-Stack & Auth Workflow',
    stack: ['Full-Stack Web', 'QR Ordering', 'Role-Based Auth', 'Operations Dashboard'],
    problem:
      'Handwritten table tickets drop orders during rush hours. Orderly Bites routes table QR scans straight into a live kitchen and admin queue.',
    constraints:
      'Work in progress: core ordering, role-based staff/admin auth, and kitchen queue states are being refined ahead of public release.',
    architectureSummary:
      'Zero-install customer QR menu feeding a real-time backend with role separation between kitchen staff and restaurant admins (placed → preparing → served).',
    whatBroke:
      'Concurrent edits from multiple staff screens caused order-state race conditions, driving stricter backend state validation and role permissions.',
    specs: [
      { label: 'Status', value: 'Work in Progress (private build)' },
      { label: 'Access Model', value: 'Role-based Staff & Admin authentication' },
    ],
    schematicId: 'orderlybites',
    links: [],
  },
  {
    id: 'ped-rakshak',
    index: '08',
    title: 'Ped-Rakshak',
    subtitle: 'Anti-Habituation Crop Protection Concept',
    category: 'hardware',
    categoryLabel: 'Hardware & IoT',
    status: 'Concept Stage',
    year: '2025',
    role: 'Solo Designer · DST INSPIRE MANAK Submission',
    stack: ['Intrusion Sensing', 'Randomized Deterrents', 'Agricultural Field Design'],
    problem:
      'Fixed alarms and repeating lights stop working on farms within days once animals learn the pattern. Ped-Rakshak pairs perimeter sensing with non-repeating deterrents.',
    constraints:
      'Concept stage only: submitted to DST INSPIRE MANAK (Government of India). No physical prototype or field testing has been built yet.',
    architectureSummary:
      'Event-triggered perimeter sensing activates randomized deterrent patterns only during active intrusion, conserving battery power and delaying habituation.',
    whatBroke:
      'Paper design surfaced weatherproofing, wind/foliage false triggers, and solar autonomy trade-offs early—kept strictly labeled concept-stage until outdoor sensor testing.',
    specs: [
      { label: 'Status', value: 'Concept / Design Stage (no field prototype yet)' },
      { label: 'Submission', value: 'DST INSPIRE MANAK (Government of India)' },
    ],
    schematicId: 'pedrakshak',
    links: [
      { label: 'Ped-Rakshak repo', url: 'https://github.com/awasthi1aarav/Ped-Rakshak', primary: true },
    ],
  },
];

export const CERTIFICATIONS = [
  { name: 'OCI 2025 AI Foundations Associate', score: '95%', issuer: 'Oracle Cloud' },
  { name: 'OCI Foundations Associate', score: '88%', issuer: 'Oracle Cloud' },
  { name: 'Oracle Data Platform Foundations', score: '85%', issuer: 'Oracle Cloud' },
  { name: 'OCI Multicloud Architect Professional', score: '74%', issuer: 'Oracle Cloud' },
];
