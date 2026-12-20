import React from 'react';

interface SchematicProps {
  id: 'aura' | 'lc41' | 'argus' | 'pedrakshak' | 'solartracker' | 'orderlybites';
  dark?: boolean;
}

export const ProjectSchematic: React.FC<SchematicProps> = ({ id, dark = true }) => {
  const stroke = dark ? 'rgba(244, 241, 234, 0.78)' : 'rgba(20, 21, 23, 0.82)';
  const muted = dark ? 'rgba(244, 241, 234, 0.25)' : 'rgba(20, 21, 23, 0.22)';
  const accent = dark ? '#E07A54' : '#B84A27';
  const fillBox = dark ? 'rgba(255,255,255,0.04)' : 'rgba(20,21,23,0.04)';
  const textFill = dark ? '#F4F1EA' : '#141517';

  if (id === 'aura') {
    return (
      <svg viewBox="0 0 640 380" className="schematic-svg" role="img" aria-label="AURA Crew Health System Architecture Schematic">
        <defs>
          <pattern id="grid-aura" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={muted} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#grid-aura)" />
        <text x="24" y="34" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.5">
          SYS-02 // AURA CREW HEALTH ARCHITECTURE · NASA SPACE APPS 2026
        </text>
        {/* Mission Room Block */}
        <rect x="28" y="64" width="168" height="104" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
        <text x="42" y="88" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">01 / MISSION ROOMS</text>
        <text x="42" y="112" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="600">6-Char Join Code</text>
        <text x="42" y="134" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">ISS · DEEP SPACE</text>
        <text x="42" y="150" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">LUNAR · MARS BASE</text>

        {/* Arrow 1 -> 2 */}
        <line x1="196" y1="116" x2="236" y2="116" stroke={stroke} strokeWidth="1.2" />
        <polygon points="236,112 244,116 236,120" fill={stroke} />

        {/* Body Map & Trends */}
        <rect x="244" y="64" width="176" height="104" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
        <text x="258" y="88" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">02 / NASA 5 HAZARDS</text>
        <text x="258" y="112" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="600">HRP Body Map</text>
        <text x="258" y="134" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">24h / 7d / 30d / 90d</text>
        <text x="258" y="150" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Explainable Anomalies</text>

        {/* Arrow 2 -> 3 */}
        <line x1="420" y1="116" x2="454" y2="116" stroke={stroke} strokeWidth="1.2" />
        <polygon points="454,112 462,116 454,120" fill={stroke} />

        {/* Signal Delay */}
        <rect x="462" y="64" width="150" height="104" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
        <text x="476" y="88" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">03 / ORBIT DELAY</text>
        <text x="476" y="112" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="600">Earth Comms</text>
        <text x="476" y="134" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Signal Lag Model</text>
        <text x="476" y="150" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">JSON / CSV Export</text>

        {/* Safety Rail */}
        <rect x="28" y="212" width="584" height="128" fill={fillBox} stroke={accent} strokeWidth="1.4" strokeDasharray="6 4" />
        <text x="46" y="240" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11">
          HARD SAFETY INVARIANT // NON-AI-DEPENDENT BEHAVIORAL ESCALATION PATH
        </text>
        <text x="46" y="268" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="16" fontWeight="600">
          Deterministic Crisis Protocol (Active Even When AI Layer Is Offline)
        </text>
        <text x="46" y="294" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="11">
          Python Backend · Automated Test Suite · Live Render Deployment (aura-ai-bk7d.onrender.com)
        </text>
        <line x1="332" y1="168" x2="332" y2="212" stroke={accent} strokeWidth="1.2" />
      </svg>
    );
  }

  if (id === 'lc41') {
    return (
      <svg viewBox="0 0 640 380" className="schematic-svg" role="img" aria-label="LC-41 Voyager 1 Mission Trajectory & RTG Decay Schematic">
        <defs>
          <pattern id="grid-lc41" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={muted} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#grid-lc41)" />
        <text x="24" y="34" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.5">
          SYS-03 // LC-41 · VOYAGER 1 (5 SEP 1977) · GRAND TOUR + WHAT-IF BRANCH
        </text>
        {/* Trajectory arc */}
        <path d="M 56 260 Q 190 95, 360 150 T 585 98" fill="none" stroke={stroke} strokeWidth="1.6" />
        <path d="M 360 150 Q 470 210, 585 245" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="5 4" />

        {/* Nodes */}
        <circle cx="56" cy="260" r="6" fill={accent} />
        <text x="44" y="286" fill={textFill} fontFamily="JetBrains Mono, monospace" fontSize="10">LC-41 (1977)</text>
        <text x="44" y="302" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="9">TITAN IIIE / ATLAS</text>

        <circle cx="195" cy="148" r="5" fill={textFill} />
        <text x="165" y="132" fill={textFill} fontFamily="JetBrains Mono, monospace" fontSize="10">JUPITER</text>

        <circle cx="360" cy="150" r="6" fill={textFill} />
        <text x="332" y="132" fill={textFill} fontFamily="JetBrains Mono, monospace" fontSize="10">SATURN</text>

        <circle cx="585" cy="98" r="5" fill={textFill} />
        <text x="492" y="84" fill={textFill} fontFamily="JetBrains Mono, monospace" fontSize="10">HELIOPAUSE</text>

        <circle cx="585" cy="245" r="6" fill={accent} />
        <text x="438" y="268" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">WHAT-IF: ARTIFICIAL LIFEFORM</text>
        <text x="462" y="284" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="9">DISPATCHES MINING DRONE</text>

        {/* RTG Power Bar */}
        <rect x="32" y="324" width="576" height="34" fill={fillBox} stroke={stroke} strokeWidth="1" />
        <text x="44" y="345" fill={textFill} fontFamily="JetBrains Mono, monospace" fontSize="10">
          RTG POWER DECAY · HYDRAZINE BUDGET · 10 REAL INSTRUMENTS · TAPE RECORDER · MASS CHECK
        </text>
      </svg>
    );
  }

  if (id === 'argus') {
    return (
      <svg viewBox="0 0 640 380" className="schematic-svg" role="img" aria-label="ARGUS Shakti Tag 2.0 Modular Architecture">
        <defs>
          <pattern id="grid-argus" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={muted} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#grid-argus)" />
        <text x="24" y="34" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.5">
          SYS-04 // ARGUS · SHAKTI TAG 2.0 MODULAR R&amp;D ARCHITECTURE
        </text>
        {[
          { x: 32, y: 74, title: 'hardware/', sub: 'Low-Power Wearable + Sensors' },
          { x: 230, y: 74, title: 'firmware/', sub: 'Always-On SOS + GPS Cache' },
          { x: 428, y: 74, title: 'software/', sub: 'Real-Time Emergency Bus' },
          { x: 32, y: 214, title: 'ai-modules/', sub: 'CV + Voice Assistance' },
          { x: 230, y: 214, title: 'mobile-app/', sub: 'Companion Sync & Alerts' },
          { x: 428, y: 214, title: 'research/', sub: 'AR Optics & Power Budgets' },
        ].map((box) => (
          <g key={box.title}>
            <rect x={box.x} y={box.y} width="180" height="98" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
            <text x={box.x + 14} y={box.y + 34} fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600">
              {box.title}
            </text>
            <text x={box.x + 14} y={box.y + 62} fill={textFill} fontFamily="DM Sans, sans-serif" fontSize="12">
              {box.sub}
            </text>
          </g>
        ))}
        <line x1="212" y1="123" x2="230" y2="123" stroke={accent} strokeWidth="1.4" />
        <line x1="410" y1="123" x2="428" y2="123" stroke={accent} strokeWidth="1.4" />
        <line x1="320" y1="172" x2="320" y2="214" stroke={accent} strokeWidth="1.4" strokeDasharray="4 3" />
      </svg>
    );
  }

  if (id === 'solartracker') {
    return (
      <svg viewBox="0 0 640 380" className="schematic-svg" role="img" aria-label="Automated Solar Sun Tracker Closed-Loop Control Schematic">
        <defs>
          <pattern id="grid-solar" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={muted} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#grid-solar)" />
        <text x="24" y="34" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.5">
          SYS-05 // AUTOMATED SOLAR SUN TRACKER · CLOSED-LOOP CONTROL
        </text>
        <rect x="34" y="96" width="150" height="86" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
        <text x="48" y="126" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">INPUT SENSORS</text>
        <text x="48" y="152" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="600">Paired LDRs</text>

        <line x1="184" y1="139" x2="234" y2="139" stroke={stroke} strokeWidth="1.4" />
        <polygon points="234,135 242,139 234,143" fill={stroke} />

        <rect x="242" y="96" width="164" height="86" fill={fillBox} stroke={accent} strokeWidth="1.4" />
        <text x="256" y="126" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">CONTROL LOGIC</text>
        <text x="256" y="152" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="600">|ΔL| &gt; Deadband</text>

        <line x1="406" y1="139" x2="452" y2="139" stroke={stroke} strokeWidth="1.4" />
        <polygon points="452,135 460,139 452,143" fill={stroke} />

        <rect x="460" y="96" width="146" height="86" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
        <text x="474" y="126" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">ACTUATOR</text>
        <text x="474" y="152" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="600">Servo + Panel</text>

        {/* Feedback Loop */}
        <path d="M 533 182 L 533 274 L 109 274 L 109 182" fill="none" stroke={stroke} strokeWidth="1.2" strokeDasharray="5 4" />
        <polygon points="105,190 109,182 113,190" fill={stroke} />
        <text x="200" y="298" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="11">
          CONTINUOUS OPTICAL FEEDBACK · DEADBAND ELIMINATES SERVO JITTER
        </text>
      </svg>
    );
  }

  if (id === 'orderlybites') {
    return (
      <svg viewBox="0 0 640 380" className="schematic-svg" role="img" aria-label="Orderly Bites Full-Stack QR Restaurant SaaS Architecture">
        <defs>
          <pattern id="grid-ob" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={muted} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#grid-ob)" />
        <text x="24" y="34" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.5">
          SYS-06 // ORDERLY BITES · QR RESTAURANT OPERATIONS SAAS
        </text>
        <rect x="34" y="88" width="160" height="184" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
        <text x="48" y="116" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">CLIENT</text>
        <text x="48" y="144" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="16" fontWeight="600">Table QR Scan</text>
        <text x="48" y="172" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Zero-Install Menu</text>
        <text x="48" y="194" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Live Cart &amp; Status</text>

        <line x1="194" y1="180" x2="236" y2="180" stroke={stroke} strokeWidth="1.4" />
        <polygon points="236,176 244,180 236,184" fill={stroke} />

        <rect x="244" y="88" width="160" height="184" fill={fillBox} stroke={accent} strokeWidth="1.4" />
        <text x="258" y="116" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">BACKEND</text>
        <text x="258" y="144" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="16" fontWeight="600">Workflow API</text>
        <text x="258" y="172" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Role-Based Auth</text>
        <text x="258" y="194" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Staff / Admin Guard</text>

        <line x1="404" y1="180" x2="444" y2="180" stroke={stroke} strokeWidth="1.4" />
        <polygon points="444,176 452,180 444,184" fill={stroke} />

        <rect x="452" y="88" width="154" height="184" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
        <text x="466" y="116" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">OPERATIONS</text>
        <text x="466" y="144" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="16" fontWeight="600">Live Dashboard</text>
        <text x="466" y="172" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Kitchen Queue</text>
        <text x="466" y="194" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">State Automation</text>
      </svg>
    );
  }

  // pedrakshak
  return (
    <svg viewBox="0 0 640 380" className="schematic-svg" role="img" aria-label="Ped-Rakshak Anti-Habituation Concept Schematic">
      <defs>
        <pattern id="grid-ped" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke={muted} strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="640" height="380" fill="url(#grid-ped)" />
      <text x="24" y="34" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.5">
        SYS-08 // PED-RAKSHAK · CONCEPT / DESIGN STAGE · DST INSPIRE MANAK
      </text>
      <rect x="34" y="84" width="166" height="114" fill={fillBox} stroke={stroke} strokeWidth="1.2" />
      <text x="48" y="112" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">PERIMETER</text>
      <text x="48" y="140" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="600">Intrusion Trigger</text>
      <text x="48" y="166" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">Event-Driven Only</text>

      <line x1="200" y1="141" x2="242" y2="141" stroke={stroke} strokeWidth="1.4" />
      <polygon points="242,137 250,141 242,145" fill={stroke} />

      <rect x="250" y="84" width="356" height="114" fill={fillBox} stroke={accent} strokeWidth="1.4" />
      <text x="266" y="112" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10">ANTI-HABITUATION CONTROLLER</text>
      <text x="266" y="140" fill={textFill} fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="600">
        Non-Repeating Deterrent Pattern
      </text>
      <text x="266" y="166" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="10">
        Varies stimulus cadence so field animals do not adapt
      </text>

      <rect x="34" y="236" width="572" height="84" fill={fillBox} stroke={stroke} strokeWidth="1.1" strokeDasharray="5 4" />
      <text x="50" y="268" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="11">
        STATUS DISCLOSURE: CONCEPT &amp; DESIGN ARCHITECTURE ONLY
      </text>
      <text x="50" y="294" fill={textFill} fontFamily="DM Sans, sans-serif" fontSize="13">
        Submitted to DST INSPIRE MANAK. No physical field prototype built yet; pending outdoor sensor &amp; weatherproofing validation.
      </text>
    </svg>
  );
};
