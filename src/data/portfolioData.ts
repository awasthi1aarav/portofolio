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
  school: 'St. Fidelis College, Lucknow (Class XII, ISC)',
  icse: 'ICSE Class X: 95.2%',
  heroSubline: 'hardware projects, space software, and full-stack web apps built in Lucknow',
  aboutParagraph:
    "I got into tech back in 2020 after accidentally booting Ubuntu on my uncle's laptop and watching a firewall script run in Notepad++. Since then, I've built SecureX (a military-base security simulation I showed at MICFEST 2025 for Naferion), ESP32 safety wearables, NASA Space Apps projects with Orbital Five, and cloud and web apps. Outside code and circuits, I run YouTube channels with 86K+ subscribers, play piano, lead NCC initiatives with NACT, and spend time out on trails around Lucknow.",
  email: 'aarav10awasthi@gmail.com',
  links: {
    github: 'https://github.com/awasthi1aarav',
    linkedin: 'https://www.linkedin.com/in/awasthiaarav/',
    instagram: 'https://www.instagram.com/impact.of.awasthi/',
    youtubeSkygliders: 'https://www.youtube.com/@Skygliders_',
    youtubeZenith: 'https://www.youtube.com/@zeni_th_vibe',
  },
  proofBar: [
    '95.2% ICSE Class X',
    'Best Cadet CATC-230',
    'NACT Co-Founder',
    'NASA Space Apps 2026',
    'DST INSPIRE MANAK',
    '86K+ YouTube Audience',
  ],
};

export const DISCIPLINES = [
  {
    num: '01',
    name: 'SecureX, MICFEST 2025 (Naferion)',
    desc: 'A physical military-base security simulation built for the Naferion inter-school competition and presented live at MICFEST 2025. It pairs a scale base model with IR intrusion sensors and automated alerts.',
  },
  {
    num: '02',
    name: 'Hardware & INSPIRE MANAK',
    desc: 'Shakti Tag (ESP32, SIM800L, TinyGPS++, and a 3.7V Li-Ion buck rail, presented at DST INSPIRE MANAK), Solar Sun Tracker (LDR and servo deadband control), ARGUS (Shakti Tag 2.0), and Ped-Rakshak (crop-protection concept for INSPIRE MANAK).',
  },
  {
    num: '03',
    name: 'NASA Space Apps 2026 (Orbital Five)',
    desc: 'AURA Crew Health System (live multi-mission astronaut vitals, NASA 5 Hazards body map, and offline safety escalation) and LC-41: The Last Lifeline (a playable Voyager 1 1977 Grand Tour mass and RTG decay simulator).',
  },
  {
    num: '04',
    name: 'Full-Stack & 4x Oracle Cloud',
    desc: 'Orderly Bites (a QR restaurant operations web app with role-based access), 2x Inter-School Coding Competition Winner, and 4x Oracle Cloud certifications (95% AI Foundations, 88% OCI Foundations, 85% Data Platform, 74% Multicloud Architect).',
  },
  {
    num: '05',
    name: 'NCC Leadership & NACT',
    desc: "Co-Founder and Operations In-Charge of NACT (a cadet-led community action and mentoring group), Best Cadet at CATC-230, and NCC 'A' Certificate (Grade A, 64 UP Battalion).",
  },
  {
    num: '06',
    name: 'YouTube (86K+), Academics, Music & Sports',
    desc: 'Grew @Skygliders_ (81K+) and @zeni_th_vibe (5K+) using DaVinci Resolve, CapCut, and Blender. Scored 95.2% in ICSE Class X (St. Fidelis, Lucknow), placed 1st in Piano at U.P. Mahotsav and 3rd at Lucknow Mahotsav, and won 1st in School Swimming along with Zonal Swimming and Tennis.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'securex',
    index: '01',
    title: 'SecureX Simulation',
    subtitle: 'Military-Base Security System Simulation, MICFEST 2025 (Naferion)',
    category: 'hardware',
    categoryLabel: 'Flagship / Hardware & Security',
    status: 'Flagship Build',
    year: '2025',
    role: 'Builder & Presenter, Naferion Inter-School Competition (MICFEST 2025)',
    stack: ['IR Intrusion Sensors', 'Embedded Control', 'Scale Physical Model', 'Perimeter Alert Logic'],
    problem:
      'Built for the Naferion inter-school competition and presented live at MICFEST 2025. It is a physical military-base security simulation made to spot unauthorized perimeter breaches around a restricted compound and trigger automated alerts.',
    constraints:
      'Fitting IR sensors cleanly into a scale physical model so the live demo at MICFEST 2025 stayed reliable under bright courtyard lighting and crowds walking past.',
    architectureSummary:
      'Pairs a modular scale base with IR perimeter zones, microcontroller logic, and real-time intrusion alerts. Build photos, live demo clips, and code captures are all up on GitHub.',
    whatBroke:
      'Ambient courtyard light at a live venue sets off unshielded IR sensors constantly. Shielding the sensors, tightening alignment, and tuning trigger thresholds kept detection steady during judging.',
    specs: [
      { label: 'Event', value: 'Presented at MICFEST 2025 (built for Naferion)' },
      { label: 'Type', value: 'Physical Military-Base Security System Simulation' },
      { label: 'Detection', value: 'IR perimeter intrusion sensors + automated alert logic' },
      { label: 'Repository', value: 'awasthi1aarav/-SecureX-Simulation' },
    ],
    heroImage: {
      url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation7.jpeg',
      alt: 'Presenting SecureX military-base security system simulation live at MICFEST 2025',
      caption: 'Presenting SecureX live at MICFEST 2025.',
    },
    gallery: [
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation3.jpeg',
        alt: 'Scale military-base physical structure of SecureX',
        caption: 'Scale restricted-base frame and perimeter layout.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation2.jpeg',
        alt: 'SecureX table assembly view',
        caption: 'Bench assembly before MICFEST 2025.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation4.jpeg',
        alt: 'SecureX alternate angle',
        caption: 'Closer view of the perimeter zones.',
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
    subtitle: "ESP32 Women's Safety Wearable (GPS + 2G GSM)",
    category: 'hardware',
    categoryLabel: 'Hardware & IoT',
    status: 'Hardware Prototype',
    year: '2025-2026',
    role: 'Solo Builder, Circuit, Firmware & DST INSPIRE MANAK Presenter',
    stack: ['ESP32', 'SIM800L (2G GSM)', 'TinyGPS++', 'UART1 / UART2', 'GPIO 12', 'C++ / Arduino'],
    problem:
      'Phone safety apps are slow when someone is panicking: unlocking a screen and waiting for mobile data wastes time. Shakti Tag cuts that down to one physical button that texts a live Google Maps link without needing a phone.',
    constraints:
      'Two hardware UARTs (GPS on GPIO 16/17, SIM800L on GPIO 26/27 at 9600 baud), heavy cellular current spikes, and ESP32 GPIO 12 (MTDI) boot rules. The button is wired active-LOW to GND using only internal INPUT_PULLUP after boot so flash voltage stays unaffected.',
    architectureSummary:
      'On startup, the ESP32 checks AT, AT+CSQ, AT+CCID, and AT+CREG? until the SIM800L locks onto a 2G tower (works in India on Airtel and Vi; Jio is 4G/5G-only). TinyGPS++ reads NMEA data in the background, and pressing GPIO 12 runs AT+CMGF=1 and AT+CMGS to send a 6-decimal Maps link.',
    whatBroke:
      'SIM800L transmit spikes kept browning out the ESP32 on USB power. Putting the modem on its own 3.7V 1000mAh Li-Ion battery through a DC-DC buck regulator with decoupling capacitors stopped the resets. Known v1 bug: indoor GPS cold starts return gps.location.isValid() == false and skip sending instead of falling back to the last saved coordinate.',
    codeTitle: 'ShaktiTag.ino (Pinout & SMS Dispatch)',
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
      { label: 'GPS Bus', value: 'UART1, GPIO 16/17, TinyGPS++' },
      { label: 'GSM Bus', value: 'UART2, GPIO 26/27, SIM800L (2G on Airtel/Vi)' },
      { label: 'Trigger', value: 'GPIO 12, Active-LOW to GND, internal INPUT_PULLUP' },
      { label: 'Recognition', value: 'Presented at DST INSPIRE MANAK (Govt. of India)' },
    ],
    heroImage: {
      url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_11.jpeg',
      alt: 'Shakti Tag wired breadboard assembly with ESP32, GPS patch antenna, buck regulator, and push-button',
      caption: 'Shakti Tag v1 wired on a breadboard.',
    },
    gallery: [
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_9.jpeg',
        alt: 'Shakti Tag kit layout showing 3.7V 1000mAh Li-Ion battery, DC-DC regulator, GPS patch antenna, ESP32, and switch',
        caption: 'Parts layout: 3.7V 1000mAh Li-Ion, DC-DC regulator, GPS antenna, ESP32, and switch.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_7.jpeg',
        alt: 'Macro close-up of ESP32 board showing D12, D26, D27, RX2, TX2 pins',
        caption: 'Close-up of the ESP32 pin layout.',
      },
      {
        url: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_8.jpeg',
        alt: 'ESP32 pin header check',
        caption: 'Checking pin headers before wiring.',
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
    title: 'AURA: Crew Health System',
    subtitle: 'Multi-Mission Astronaut Health & Habitat Platform',
    category: 'space',
    categoryLabel: 'Space & AI',
    status: 'Live Deployed',
    year: '2026',
    role: 'Orbital Five, NASA Space Apps Challenge 2026',
    stack: ['Python Backend', 'Web Frontend', 'Render', 'Test Suite', 'JSON/CSV Backup'],
    problem:
      'Crews on the Moon or Mars deal with long radio delays and have no flight surgeon on board. AURA brings crew vitals, cabin conditions, and clear risk alerts into private 6-character mission rooms.',
    constraints:
      "Four mission profiles (ISS, deep space, lunar base/rover, Mars base), NASA's 5 Hazards and HRP risk mapping, 24h-90d trend views, and behavioral-health escalation rules that still work offline without an AI model.",
    architectureSummary:
      'A Python backend serving a live multi-mission dashboard on Render, with an interactive human body map, Earth signal-delay calculator, readable anomaly checks, and JSON/CSV backup and restore.',
    whatBroke:
      "Early anomaly scores looked like black-box numbers nobody would trust. I rewrote the alerts to point to the exact metric drifting out of range and separated crisis escalation from the AI layer so safety protocols run offline.",
    specs: [
      { label: 'Event', value: 'NASA Space Apps Challenge 2026' },
      { label: 'Team', value: 'Orbital Five' },
      { label: 'Environments', value: 'ISS, Deep Space, Lunar Base/Rover, Mars Base' },
      { label: 'Safety Rule', value: 'Offline behavioral health escalation (no AI dependency)' },
    ],
    heroImage: {
      url: '/media/aura_live.png',
      alt: 'AURA Crew Health System live NASA Space Apps dashboard',
      caption: 'Live AURA dashboard on Render (aura-ai-bk7d.onrender.com).',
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
    title: 'LC-41: The Last Lifeline',
    subtitle: 'Voyager 1 Mission Design & Deep-Space Simulation Game',
    category: 'space',
    categoryLabel: 'Space & AI',
    status: 'Playable Build',
    year: '2026',
    role: 'Orbital Five, NASA Space Apps Challenge 2026',
    stack: ['HTML5 / CSS3', 'Vanilla JavaScript', 'Orbital Mass Math', 'GitHub Pages'],
    problem:
      'Named after Cape Canaveral Launch Complex 41 (where Voyager 1 launched on 5 Sep 1977), LC-41 makes you juggle real rocket payload limits and RTG power decay before branching into a what-if deep-space timeline.',
    constraints:
      'Strict Atlas-Centaur vs. Titan IIIE-Centaur mass caps, 1977-1979 Grand Tour windows, 10 real Voyager instruments, hydrazine fuel budgets, and decades of RTG wattage drop.',
    architectureSummary:
      'A 3-phase browser game on GitHub Pages: a spacecraft assembly bay with hard mass limits, the real Grand Tour under shrinking power, and a what-if branch where Voyager deploys a mining drone.',
    whatBroke:
      'Early mass caps made first runs almost impossible because players could not see RTG decay curves or instrument wattage before launch. Showing live power budgets right in the assembly screen fixed that.',
    specs: [
      { label: 'Event', value: 'NASA Space Apps Challenge 2026' },
      { label: 'Team', value: 'Orbital Five' },
      { label: 'Launchers', value: 'Atlas-Centaur vs. Titan IIIE-Centaur' },
      { label: 'Payload', value: 'RTGs, Hydrazine, 10 Real Instruments' },
    ],
    heroImage: {
      url: '/media/lc41_live.png',
      alt: 'LC-41 The Last Lifeline retro JPL Mission Control terminal',
      caption: 'Live LC-41 Mission Control screen (awasthi1aarav.github.io/LC-41/).',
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
    role: 'Solo Builder, System Design & Repo Structure',
    stack: ['Wearable AR Concepts', 'Computer Vision', 'Voice Assistance', 'Modular Monorepo'],
    problem:
      'The next version of Shakti Tag, aimed at fixing 2G GSM power draw, indoor GPS cold starts, and the lack of live situational awareness.',
    constraints:
      'Work in progress: the GitHub repo currently holds the folder layout (hardware/, firmware/, software/, ai-modules/, mobile-app/, research/) while the actual build is underway.',
    architectureSummary:
      'Keeps the low-power SOS core separate from heavier vision and voice tasks so emergency alerts still go out even when AR features are asleep, with a planned move to LTE-M / NB-IoT.',
    whatBroke:
      'Trying to run vision models, AR display logic, and cellular comms on a single chip quickly ran past wearable battery and heat limits. That forced a split between the wearable hardware and a companion layer before writing firmware.',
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
    subtitle: 'Closed-Loop LDR + Servo Bench Rig',
    category: 'hardware',
    categoryLabel: 'Hardware & IoT',
    status: 'Work in Progress',
    year: '2025-2026',
    role: 'Solo Builder, Sensors, Actuators & Control Loop',
    stack: ['Embedded C++', 'LDR Sensors', 'Servo Motors', 'Closed-Loop Control'],
    problem:
      'Fixed solar panels lose output when the sun moves off-axis. This bench setup tests analog light sensing and servo tracking without needing an astronomical clock.',
    constraints:
      'Work in progress: still iterating on the control loop and bench rig. Public repo and demo video will go up once the enclosure is mounted.',
    architectureSummary:
      'Paired LDR voltage dividers compare light across the panel and nudge the servo step by step until the difference drops inside a set deadband.',
    whatBroke:
      'Early tests jittered nonstop under indoor tube lights and passing shadows. Adding a deadband threshold and rolling sample averaging stopped the servo chatter.',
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
    subtitle: 'QR Restaurant Operations Web App',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Simulation',
    status: 'Work in Progress',
    year: '2025-2026',
    role: 'Solo Builder, Full-Stack & Auth Workflow',
    stack: ['Full-Stack Web', 'QR Ordering', 'Role-Based Auth', 'Operations Dashboard'],
    problem:
      'Handwritten table tickets get lost during rush hours. Orderly Bites sends table QR scans straight into a live kitchen and admin queue.',
    constraints:
      'Work in progress: refining core ordering, staff/admin role login, and kitchen queue states before a public release.',
    architectureSummary:
      'A browser QR menu with no app install needed, connected to a live backend with separate views for kitchen staff and admins (placed, preparing, served).',
    whatBroke:
      'Two staff screens editing the same order at once caused state clashes, which pushed me to add stricter backend checks and role permissions.',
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
    role: 'Solo Designer, DST INSPIRE MANAK Submission',
    stack: ['Intrusion Sensing', 'Randomized Deterrents', 'Agricultural Field Design'],
    problem:
      'Fixed alarms and repeating lights stop working on farms within days once animals get used to them. Ped-Rakshak pairs perimeter sensing with non-repeating deterrents.',
    constraints:
      'Concept stage only: submitted to DST INSPIRE MANAK (Government of India). No physical prototype or field test has been built yet.',
    architectureSummary:
      'Perimeter sensors wake up randomized deterrent patterns only when something actually crosses the boundary, saving battery and keeping animals from adapting.',
    whatBroke:
      'Working through the design early brought up weatherproofing, wind and foliage false triggers, and solar power limits. Keeping it clearly marked as concept-stage until outdoor sensor tests happen.',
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
