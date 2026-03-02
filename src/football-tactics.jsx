import { useState, useEffect, useRef, useCallback } from "react";

const TACTICS = {
  total: {
    name: "Fútbol Total",
    era: "1970s Netherlands",
    icon: "🇳🇱",
    color: "#FF6B00",
    accent: "#FFB800",
    philosophy: "Every player can play every position. Fluid, interchangeable roles create chaos for the opposition.",
    keyPrinciple: "Universal players, total interchange",
    pioneers: "Rinus Michels & Johan Cruyff — Ajax & Netherlands",
    strengths: ["Positional fluidity", "Numerical superiority everywhere", "Constant pressing"],
    weaknesses: ["Requires elite intelligence", "Physically exhausting", "Risky if one player fails"],
    formations: {
      base: [
        [50, 92], [20, 72], [38, 76], [62, 76], [80, 72],
        [15, 50], [38, 52], [62, 52], [85, 50],
        [35, 28], [65, 28]
      ],
      phase1: [
        [50, 92], [35, 55], [30, 72], [55, 68], [75, 58],
        [20, 35], [50, 40], [68, 38], [85, 42],
        [40, 18], [60, 15]
      ],
      phase2: [
        [50, 90], [45, 48], [25, 70], [60, 60], [70, 45],
        [30, 30], [55, 32], [72, 28], [80, 35],
        [45, 12], [55, 20]
      ],
      phase3: [
        [50, 88], [38, 42], [28, 68], [52, 55], [78, 50],
        [18, 38], [48, 28], [65, 35], [82, 40],
        [38, 15], [62, 18]
      ],
    }
  },
  catenaccio: {
    name: "Catenaccio",
    era: "1960s Italy",
    icon: "🇮🇹",
    color: "#0055A4",
    accent: "#4ECDC4",
    philosophy: "The 'door bolt' — an ultra-defensive system with a sweeper behind the backline. Absorb pressure, then strike on the counter.",
    keyPrinciple: "Defensive solidity, lethal counter-attacks",
    pioneers: "Helenio Herrera — Inter Milan",
    strengths: ["Nearly impenetrable defense", "Devastating counter-attacks", "Tactical discipline"],
    weaknesses: ["Can be overly passive", "Relies on individual brilliance up front", "Criticized as 'anti-football'"],
    formations: {
      base: [
        [50, 92], [50, 82], [20, 70], [40, 72], [60, 72], [80, 70],
        [18, 52], [40, 55], [60, 55], [82, 52],
        [50, 28]
      ],
      phase1: [
        [50, 92], [50, 80], [22, 68], [42, 70], [58, 70], [78, 68],
        [20, 50], [42, 53], [58, 53], [80, 50],
        [50, 25]
      ],
      phase2: [
        [50, 92], [50, 78], [25, 65], [43, 68], [57, 68], [75, 65],
        [25, 45], [45, 48], [55, 48], [75, 45],
        [50, 20]
      ],
      phase3: [
        [50, 92], [50, 80], [22, 66], [40, 70], [60, 70], [78, 66],
        [22, 42], [42, 50], [58, 50], [78, 42],
        [50, 22]
      ],
    }
  },
  tiki: {
    name: "Tiki-Taka",
    era: "2008–2012 Spain",
    icon: "🇪🇸",
    color: "#E63946",
    accent: "#FFD166",
    philosophy: "Short, rapid passing to maintain possession and pull the opposition out of shape. The ball does the work.",
    keyPrinciple: "Possession as the ultimate weapon",
    pioneers: "Pep Guardiola — FC Barcelona & Spain NT",
    strengths: ["Suffocating possession", "Opponent fatigue", "Controlled tempo"],
    weaknesses: ["Can be sterile without a finisher", "Vulnerable to high press", "Requires technical perfection"],
    formations: {
      base: [
        [50, 92], [18, 68], [38, 75], [62, 75], [82, 68],
        [50, 58], [22, 42], [50, 40], [78, 42],
        [30, 22], [70, 22]
      ],
      phase1: [
        [50, 92], [22, 62], [40, 72], [60, 72], [78, 62],
        [50, 52], [28, 38], [50, 35], [72, 38],
        [35, 18], [65, 18]
      ],
      phase2: [
        [50, 92], [25, 58], [42, 70], [58, 70], [75, 58],
        [45, 48], [30, 35], [55, 32], [70, 35],
        [38, 15], [62, 15]
      ],
      phase3: [
        [50, 92], [20, 60], [38, 72], [62, 72], [80, 60],
        [48, 50], [25, 40], [52, 38], [75, 40],
        [32, 20], [68, 20]
      ],
    }
  },
  gegenpress: {
    name: "Gegenpressing",
    era: "2010s Germany",
    icon: "🇩🇪",
    color: "#DC143C",
    accent: "#FFE066",
    philosophy: "Win the ball back within 5 seconds of losing it. The moment of transition is the moment of greatest vulnerability — attack it relentlessly.",
    keyPrinciple: "Counter-press immediately, chaos as strategy",
    pioneers: "Jürgen Klopp — Borussia Dortmund & Liverpool",
    strengths: ["Wins ball in dangerous areas", "Opponent has no time to organize", "Creates high-percentage chances"],
    weaknesses: ["Extreme physical demands", "Leaves space behind if press is beaten", "Injuries from intensity"],
    formations: {
      base: [
        [50, 92], [18, 65], [38, 72], [62, 72], [82, 65],
        [30, 50], [50, 55], [70, 50],
        [20, 30], [50, 22], [80, 30]
      ],
      phase1: [
        [50, 92], [22, 55], [40, 60], [60, 55], [78, 50],
        [35, 38], [50, 35], [65, 38],
        [25, 22], [50, 18], [75, 22]
      ],
      phase2: [
        [50, 90], [28, 48], [42, 50], [58, 48], [72, 45],
        [38, 32], [52, 30], [62, 32],
        [28, 18], [50, 14], [72, 18]
      ],
      phase3: [
        [50, 90], [20, 58], [38, 65], [62, 65], [80, 58],
        [30, 42], [50, 38], [70, 42],
        [22, 18], [50, 12], [78, 18]
      ],
    }
  },
  jogo: {
    name: "Jogo Bonito",
    era: "1970 Brazil",
    icon: "🇧🇷",
    color: "#FFCE00",
    accent: "#009B3A",
    philosophy: "The Beautiful Game. Freedom, creativity, and individual brilliance woven into an attacking 4-2-4 that overwhelms through sheer flair and joy.",
    keyPrinciple: "Creative freedom, attack with beauty",
    pioneers: "Mário Zagallo & Pelé — Brazil 1970 World Cup",
    strengths: ["Unmatched attacking firepower", "Individual genius thrives", "Demoralizes opponents with skill"],
    weaknesses: ["Defensively exposed", "Relies on world-class talent", "Can lack structure under pressure"],
    formations: {
      base: [
        [50, 92], [18, 70], [38, 75], [62, 75], [82, 70],
        [38, 52], [62, 52],
        [15, 28], [38, 22], [62, 22], [85, 28]
      ],
      phase1: [
        [50, 92], [22, 55], [35, 72], [65, 72], [78, 55],
        [40, 45], [60, 45],
        [18, 22], [40, 16], [60, 16], [82, 22]
      ],
      phase2: [
        [50, 92], [25, 50], [38, 70], [62, 70], [75, 50],
        [42, 38], [58, 38],
        [15, 18], [42, 12], [58, 12], [85, 18]
      ],
      phase3: [
        [50, 90], [20, 48], [35, 68], [65, 68], [80, 48],
        [38, 35], [62, 35],
        [20, 20], [40, 14], [60, 14], [80, 20]
      ],
    }
  },
  wm: {
    name: "WM Formation",
    era: "1920s–30s England",
    icon: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    color: "#8B4513",
    accent: "#D4A574",
    philosophy: "The original tactical revolution. A 3-2-2-3 shape that forms a 'W' in defense and an 'M' in attack, countering the 1925 offside rule change.",
    keyPrinciple: "Balanced W-defense, M-attack structure",
    pioneers: "Herbert Chapman — Arsenal FC",
    strengths: ["Balanced attack & defense", "Revolutionary for its era", "Clear positional structure"],
    weaknesses: ["Rigid by modern standards", "Vulnerable on the flanks", "Requires disciplined wingers"],
    formations: {
      base: [
        [50, 92], [25, 72], [50, 70], [75, 72],
        [35, 55], [65, 55],
        [35, 38], [65, 38],
        [15, 22], [50, 18], [85, 22]
      ],
      phase1: [
        [50, 92], [28, 70], [50, 68], [72, 70],
        [38, 52], [62, 52],
        [38, 35], [62, 35],
        [18, 20], [50, 15], [82, 20]
      ],
      phase2: [
        [50, 92], [25, 72], [50, 72], [75, 72],
        [32, 50], [68, 50],
        [32, 32], [68, 32],
        [15, 16], [50, 12], [85, 16]
      ],
      phase3: [
        [50, 90], [27, 68], [50, 66], [73, 68],
        [36, 48], [64, 48],
        [36, 34], [64, 34],
        [16, 18], [50, 14], [84, 18]
      ],
    }
  },
  bus: {
    name: "Park the Bus",
    era: "2000s–2010s",
    icon: "🚌",
    color: "#5C6BC0",
    accent: "#90CAF9",
    philosophy: "Pack 10 men behind the ball in two disciplined banks of four. Deny space, deny joy, deny everything — then nick a goal on the break.",
    keyPrinciple: "Deep block, zero space, ruthless counter",
    pioneers: "José Mourinho — Porto, Chelsea, Inter Milan",
    strengths: ["Incredibly hard to break down", "Frustrates elite opposition", "Effective giant-killing strategy"],
    weaknesses: ["Requires immense concentration", "One mistake is fatal", "Boring to watch (by design)"],
    formations: {
      base: [
        [50, 92], [18, 78], [38, 82], [62, 82], [82, 78],
        [15, 65], [35, 68], [50, 65], [65, 68], [85, 65],
        [50, 35]
      ],
      phase1: [
        [50, 92], [22, 80], [40, 83], [60, 83], [78, 80],
        [20, 68], [38, 70], [50, 68], [62, 70], [80, 68],
        [50, 38]
      ],
      phase2: [
        [50, 92], [20, 78], [36, 80], [56, 82], [75, 78],
        [18, 65], [32, 67], [48, 65], [60, 68], [78, 66],
        [50, 32]
      ],
      phase3: [
        [50, 92], [18, 75], [38, 80], [62, 80], [82, 75],
        [18, 62], [38, 65], [55, 58], [70, 55], [85, 60],
        [50, 25]
      ],
    }
  }
};

const PASS_SEQUENCES = {
  tiki: [
    [[50,58],[38,75]], [[38,75],[62,75]], [[62,75],[82,68]], [[82,68],[78,42]],
    [[78,42],[50,40]], [[50,40],[22,42]], [[22,42],[18,68]], [[18,68],[38,75]],
    [[38,75],[50,40]], [[50,40],[70,22]]
  ],
  total: [
    [[38,76],[15,50]], [[15,50],[35,28]], [[35,28],[62,52]], [[62,52],[80,72]],
    [[80,72],[85,50]], [[85,50],[65,28]], [[65,28],[38,52]]
  ],
  catenaccio: [
    [[50,82],[40,72]], [[40,72],[18,52]], [[18,52],[50,28]],
    [[60,72],[82,52]], [[82,52],[50,28]]
  ],
  gegenpress: [
    [[50,55],[30,50]], [[30,50],[20,30]], [[70,50],[80,30]],
    [[50,55],[50,22]], [[35,38],[50,22]], [[65,38],[50,22]]
  ],
  jogo: [
    [[38,52],[15,28]], [[62,52],[85,28]], [[38,52],[38,22]],
    [[62,52],[62,22]], [[38,22],[62,22]], [[18,70],[15,28]],
    [[82,70],[85,28]]
  ],
  wm: [
    [[50,70],[35,55]], [[35,55],[35,38]], [[35,38],[15,22]],
    [[50,70],[65,55]], [[65,55],[65,38]], [[65,38],[85,22]],
    [[35,38],[50,18]], [[65,38],[50,18]]
  ],
  bus: [
    [[50,65],[50,35]], [[62,82],[85,65]], [[85,65],[50,35]],
    [[38,82],[15,65]], [[15,65],[50,35]]
  ]
};

const PHASE_LABELS = {
  total: ["Base Shape", "Rotation Left", "CB Pushes Up", "Full Interchange"],
  catenaccio: ["Defensive Block", "Compact Shape", "Deep Retreat", "Counter Launch"],
  tiki: ["Base Position", "Build-up", "Overload Left", "Switch Play"],
  gegenpress: ["Defensive Shape", "Ball Lost — Swarm!", "Press Tightens", "Ball Won — Attack!"],
  jogo: ["4-2-4 Base", "Fullbacks Overlap", "Creative Link-up", "All-Out Attack Wave"],
  wm: ["3-2-2-3 Shape", "W Defensive Form", "M Attack Form", "Transition"],
  bus: ["Deep Block 4-5-1", "Compact Box", "Ball-Side Shift", "Counter Launch!"]
};

const COMPARISON = [
  ["Possession", "60%", "30–35%", "70–75%", "45–50%", "55%", "50%", "25–30%"],
  ["Defensive", "Medium", "Ultra", "Low", "Medium", "Low", "High", "Ultra"],
  ["Pressing", "Aggressive", "Passive", "Moderate", "Extreme", "Low", "Medium", "None"],
  ["Tempo", "Fast", "Counter", "Patient", "Frantic", "Expressive", "Structured", "Glacial"],
  ["Risk", "High", "Low", "Medium", "Very High", "Very High", "Medium", "Low"],
];

const Pitch = ({ children }) => (
  <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
    <defs>
      <pattern id="grass" patternUnits="userSpaceOnUse" width="4" height="4">
        <rect width="4" height="4" fill="#1B5E20" />
        <rect width="4" height="2" fill="#1B6E22" opacity="0.3" />
      </pattern>
      <filter id="glow">
        <feGaussianBlur stdDeviation="0.8" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <rect x="0" y="0" width="100" height="100" fill="url(#grass)" rx="2" />
    <rect x="5" y="5" width="90" height="90" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.4" />
    <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
    <circle cx="50" cy="50" r="9" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
    <circle cx="50" cy="50" r="0.6" fill="rgba(255,255,255,0.3)" />
    <rect x="28" y="5" width="44" height="14" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
    <rect x="28" y="81" width="44" height="14" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
    <rect x="35" y="5" width="30" height="6" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.3" />
    <rect x="35" y="89" width="30" height="6" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.3" />
    <rect x="42" y="3.5" width="16" height="2" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.4" />
    <rect x="42" y="94.5" width="16" height="2" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.4" />
    {children}
  </svg>
);

const Player = ({ x, y, color, accent, index }) => (
  <g filter="url(#glow)" style={{ transition: "all 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}>
    <circle cx={x} cy={y} r="2.8" fill={color} opacity="0.2"
      style={{ transition: "all 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }} />
    <circle cx={x} cy={y} r="1.8" fill={color} stroke={accent} strokeWidth="0.35"
      style={{ transition: "all 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }} />
    <text x={x} y={y + 0.6} textAnchor="middle" fill="white" fontSize="1.6"
      fontWeight="bold" fontFamily="monospace"
      style={{ transition: "all 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}>
      {index + 1}
    </text>
  </g>
);

const PassLines = ({ lines, color, visible }) => (
  <g opacity={visible ? 0.5 : 0} style={{ transition: "opacity 0.8s ease" }}>
    {lines.map((line, i) => (
      <line key={i} x1={line[0][0]} y1={line[0][1]} x2={line[1][0]} y2={line[1][1]}
        stroke={color} strokeWidth="0.3" strokeDasharray="1.5 1" opacity={0.6}>
        <animate attributeName="stroke-dashoffset" from="0" to="-5" dur="1.5s" repeatCount="indefinite" />
      </line>
    ))}
  </g>
);

const MovementTrails = ({ fromPositions, toPositions, color }) => {
  if (!fromPositions || !toPositions) return null;
  return (
    <g opacity={0.25}>
      {fromPositions.map((from, i) => {
        const to = toPositions[i];
        if (!to) return null;
        const dx = to[0] - from[0], dy = to[1] - from[1];
        if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return null;
        return (
          <line key={i} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}
            stroke={color} strokeWidth="0.2" strokeDasharray="0.8 0.6" />
        );
      })}
    </g>
  );
};

export default function FootballTactics() {
  const [activeTactic, setActiveTactic] = useState("total");
  const [phase, setPhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showPasses, setShowPasses] = useState(true);
  const [showComparison, setShowComparison] = useState(false);
  const intervalRef = useRef(null);
  const scrollRef = useRef(null);

  const tactic = TACTICS[activeTactic];
  const phases = ["base", "phase1", "phase2", "phase3"];
  const currentPositions = tactic.formations[phases[phase]];
  const prevPositions = tactic.formations[phases[(phase + 3) % 4]];

  const cycle = useCallback(() => {
    setPhase(p => (p + 1) % 4);
  }, []);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (isPlaying) {
      intervalRef.current = setInterval(cycle, 2200);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, cycle]);

  useEffect(() => {
    setPhase(0);
  }, [activeTactic]);

  const tacticKeys = Object.keys(TACTICS);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "white",
      fontFamily: "'Courier New', monospace",
      overflow: "auto"
    }}>
      {/* Header */}
      <div style={{
        textAlign: "center",
        padding: "24px 16px 10px",
        borderBottom: "1px solid rgba(255,255,255,0.08)"
      }}>
        <div style={{ fontSize: "10px", letterSpacing: "6px", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "4px" }}>
          Tactical Systems Encyclopedia
        </div>
        <h1 style={{
          fontSize: "clamp(20px, 3.5vw, 30px)",
          fontWeight: 800,
          margin: 0,
          letterSpacing: "-1px",
          background: `linear-gradient(90deg, ${tactic.color}, ${tactic.accent})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          transition: "all 0.4s ease"
        }}>
          {tactic.icon} {tactic.name}
        </h1>
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginTop: "3px" }}>
          {tactic.era} — {tactic.pioneers}
        </div>
      </div>

      {/* Tab Selector — scrollable */}
      <div ref={scrollRef} style={{
        display: "flex",
        gap: "5px",
        padding: "12px 12px",
        overflowX: "auto",
        WebkitOverflowScrolling: "touch",
        justifyContent: "flex-start",
        scrollbarWidth: "none",
      }}>
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {tacticKeys.map(key => {
          const t = TACTICS[key];
          const active = activeTactic === key;
          return (
            <button key={key} onClick={() => setActiveTactic(key)} style={{
              padding: "7px 12px",
              border: `1px solid ${active ? t.color : "rgba(255,255,255,0.1)"}`,
              borderRadius: "6px",
              background: active ? `${t.color}18` : "transparent",
              color: active ? t.color : "rgba(255,255,255,0.4)",
              cursor: "pointer",
              fontSize: "10px",
              fontWeight: 700,
              fontFamily: "'Courier New', monospace",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              transition: "all 0.3s ease",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}>
              {t.icon} {t.name}
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px",
        padding: "0 12px 20px",
        maxWidth: "900px",
        margin: "0 auto"
      }}>
        {/* Pitch */}
        <div style={{
          width: "100%",
          maxWidth: "400px",
          aspectRatio: "1",
          borderRadius: "12px",
          overflow: "hidden",
          border: `1px solid ${tactic.color}30`,
          boxShadow: `0 0 40px ${tactic.color}15`,
          position: "relative",
          transition: "border-color 0.4s ease, box-shadow 0.4s ease"
        }}>
          <Pitch>
            <MovementTrails fromPositions={prevPositions} toPositions={currentPositions}
              color={tactic.accent} />
            <PassLines lines={PASS_SEQUENCES[activeTactic] || []}
              color={tactic.accent} visible={showPasses} />
            {currentPositions.map((pos, i) => (
              <Player key={i} x={pos[0]} y={pos[1]}
                color={tactic.color} accent={tactic.accent} index={i} />
            ))}
            <text x="50" y="8" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="2.2">↑ ATTACKING</text>
          </Pitch>
          {/* Phase indicator */}
          <div style={{
            position: "absolute",
            bottom: "8px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(0,0,0,0.78)",
            backdropFilter: "blur(8px)",
            borderRadius: "8px",
            padding: "4px 12px",
            fontSize: "9px",
            fontWeight: 700,
            color: tactic.accent,
            letterSpacing: "1px",
            textTransform: "uppercase",
            border: `1px solid ${tactic.color}40`,
            whiteSpace: "nowrap",
            transition: "color 0.3s ease, border-color 0.3s ease"
          }}>
            Phase {phase + 1}: {PHASE_LABELS[activeTactic][phase]}
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={() => setIsPlaying(!isPlaying)} style={{
            padding: "5px 12px", borderRadius: "6px",
            border: `1px solid ${tactic.color}60`,
            background: isPlaying ? `${tactic.color}25` : "transparent",
            color: tactic.color, cursor: "pointer", fontSize: "11px",
            fontFamily: "monospace", fontWeight: 700
          }}>
            {isPlaying ? "⏸ Pause" : "▶ Play"}
          </button>
          <button onClick={() => setShowPasses(!showPasses)} style={{
            padding: "5px 12px", borderRadius: "6px",
            border: "1px solid rgba(255,255,255,0.15)",
            background: showPasses ? "rgba(255,255,255,0.08)" : "transparent",
            color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: "11px",
            fontFamily: "monospace"
          }}>
            ⚡ Passes {showPasses ? "ON" : "OFF"}
          </button>
          <div style={{ display: "flex", gap: "5px", marginLeft: "4px" }}>
            {[0,1,2,3].map(i => (
              <div key={i} onClick={() => { setPhase(i); setIsPlaying(false); }} style={{
                width: "8px", height: "8px", borderRadius: "50%",
                background: phase === i ? tactic.color : "rgba(255,255,255,0.15)",
                cursor: "pointer", transition: "all 0.3s ease",
                boxShadow: phase === i ? `0 0 6px ${tactic.color}` : "none"
              }} />
            ))}
          </div>
        </div>

        {/* Philosophy Card */}
        <div style={{
          width: "100%",
          maxWidth: "600px",
          background: `linear-gradient(135deg, ${tactic.color}08, ${tactic.color}04)`,
          border: `1px solid ${tactic.color}20`,
          borderRadius: "10px",
          padding: "16px 18px",
          transition: "border-color 0.4s ease"
        }}>
          <div style={{
            fontSize: "9px", letterSpacing: "3px", color: tactic.accent,
            textTransform: "uppercase", marginBottom: "6px", fontWeight: 700,
            transition: "color 0.3s ease"
          }}>
            Philosophy
          </div>
          <p style={{
            fontSize: "13px", lineHeight: 1.7, color: "rgba(255,255,255,0.72)",
            margin: 0
          }}>
            {tactic.philosophy}
          </p>
          <div style={{
            marginTop: "10px", padding: "7px 12px",
            background: `${tactic.color}12`, borderRadius: "6px",
            borderLeft: `3px solid ${tactic.color}`,
            fontSize: "12px", fontWeight: 700, color: tactic.accent,
            transition: "all 0.3s ease"
          }}>
            🔑 {tactic.keyPrinciple}
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div style={{
          width: "100%",
          maxWidth: "600px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px"
        }}>
          <div style={{
            background: "rgba(76,175,80,0.06)",
            border: "1px solid rgba(76,175,80,0.15)",
            borderRadius: "10px",
            padding: "12px 14px"
          }}>
            <div style={{ fontSize: "9px", letterSpacing: "2px", color: "#66BB6A", textTransform: "uppercase", marginBottom: "6px", fontWeight: 700 }}>
              ✓ Strengths
            </div>
            {tactic.strengths.map((s, i) => (
              <div key={i} style={{
                fontSize: "11px", color: "rgba(255,255,255,0.6)",
                padding: "2px 0", lineHeight: 1.5
              }}>
                → {s}
              </div>
            ))}
          </div>
          <div style={{
            background: "rgba(239,83,80,0.06)",
            border: "1px solid rgba(239,83,80,0.15)",
            borderRadius: "10px",
            padding: "12px 14px"
          }}>
            <div style={{ fontSize: "9px", letterSpacing: "2px", color: "#EF5350", textTransform: "uppercase", marginBottom: "6px", fontWeight: 700 }}>
              ✗ Weaknesses
            </div>
            {tactic.weaknesses.map((w, i) => (
              <div key={i} style={{
                fontSize: "11px", color: "rgba(255,255,255,0.6)",
                padding: "2px 0", lineHeight: 1.5
              }}>
                → {w}
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Toggle */}
        <button onClick={() => setShowComparison(!showComparison)} style={{
          padding: "8px 20px",
          borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.12)",
          background: showComparison ? "rgba(255,255,255,0.06)" : "transparent",
          color: "rgba(255,255,255,0.5)",
          cursor: "pointer",
          fontSize: "11px",
          fontFamily: "monospace",
          fontWeight: 600,
          letterSpacing: "1px",
          textTransform: "uppercase"
        }}>
          {showComparison ? "▲ Hide" : "▼ Show"} Full Comparison Table
        </button>

        {/* Comparison Table */}
        {showComparison && (
          <div style={{
            width: "100%",
            maxWidth: "800px",
            overflowX: "auto",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "10px",
            padding: "14px 10px"
          }}>
            <div style={{ fontSize: "9px", letterSpacing: "3px", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: "10px", fontWeight: 700, paddingLeft: "4px" }}>
              All Systems Compared
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: `70px repeat(${tacticKeys.length}, 1fr)`,
              gap: "0",
              fontSize: "10px",
              minWidth: "650px"
            }}>
              <div style={{ padding: "5px 4px" }}></div>
              {tacticKeys.map(key => (
                <div key={key} style={{
                  padding: "5px 4px",
                  color: TACTICS[key].color,
                  fontWeight: 700,
                  textAlign: "center",
                  fontSize: "8px",
                  letterSpacing: "0.5px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  cursor: "pointer",
                  lineHeight: 1.3
                }} onClick={() => setActiveTactic(key)}>
                  {TACTICS[key].icon}<br />{TACTICS[key].name.split(" ").pop()}
                </div>
              ))}
              {COMPARISON.map(([label, ...vals], ri) => (
                [
                  <div key={`l${ri}`} style={{
                    padding: "5px 4px", color: "rgba(255,255,255,0.4)", fontWeight: 600,
                    borderBottom: ri < COMPARISON.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    fontSize: "9px"
                  }}>
                    {label}
                  </div>,
                  ...vals.map((v, ci) => (
                    <div key={`v${ri}${ci}`} style={{
                      padding: "5px 4px", textAlign: "center",
                      color: activeTactic === tacticKeys[ci] ? TACTICS[tacticKeys[ci]].color : "rgba(255,255,255,0.45)",
                      fontWeight: activeTactic === tacticKeys[ci] ? 700 : 400,
                      borderBottom: ri < COMPARISON.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                      fontSize: "9px",
                      transition: "all 0.3s ease"
                    }}>
                      {v}
                    </div>
                  ))
                ]
              )).flat()}
            </div>
          </div>
        )}

        <div style={{
          fontSize: "9px", color: "rgba(255,255,255,0.18)",
          textAlign: "center", padding: "6px 0 20px",
          letterSpacing: "2px"
        }}>
          7 SYSTEMS • SCROLL TABS TO SWITCH • DOTS TO STEP THROUGH PHASES
        </div>
      </div>
    </div>
  );
}
