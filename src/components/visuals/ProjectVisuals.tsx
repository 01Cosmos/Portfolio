import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { ProjectVisual } from "../../data/profile";

/**
 * Hand-drawn, animated diagrams — one per project — so every case study
 * has a "preview" that explains the mechanism instead of a stock photo.
 */

const LIME = "#c6ff3d";
const INK = "#ededf0";
const MUTED = "#9a9aa3";
const LINE = "rgba(255,255,255,0.14)";
const BOX = "#141418";
const mono = "JetBrains Mono Variable, JetBrains Mono, ui-monospace, monospace";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label={label}>
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.06)" />
        </pattern>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="480" height="320" fill="url(#dots)" />
      {children}
    </svg>
  );
}

function Packet({ path, dur, delay = 0, r = 3.5, color = LIME, still }: { path: string; dur: number; delay?: number; r?: number; color?: string; still: boolean }) {
  if (still) return null;
  return (
    <circle r={r} fill={color} filter="url(#glow)">
      <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={path} />
    </circle>
  );
}

/* ── ft_irc ─────────────────────────────────────────────────────── */
function Irc({ still }: { still: boolean }) {
  const cx = 240, cy = 160;
  const clients = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * 165, y: cy + Math.sin(a) * 112, i };
  });
  const nicks = ["nick_a", "nick_b", "nick_c", "nick_d", "nick_e", "nick_f"];
  return (
    <Frame label="Diagram: six IRC clients connected to one server, messages flowing through it">
      {clients.map((c) => (
        <line key={c.i} x1={cx} y1={cy} x2={c.x} y2={c.y} stroke={LINE} strokeWidth="1.2" className="flow" />
      ))}
      {clients.map((c) => (
        <g key={`p${c.i}`}>
          <Packet still={still} path={`M${c.x},${c.y} L${cx},${cy}`} dur={2.4} delay={c.i * 0.4} />
          <Packet still={still} path={`M${cx},${cy} L${c.x},${c.y}`} dur={2.4} delay={1.2 + c.i * 0.4} r={2.5} color={INK} />
        </g>
      ))}
      {clients.map((c) => (
        <g key={`c${c.i}`} transform={`translate(${c.x},${c.y})`}>
          <rect x="-36" y="-14" width="72" height="28" rx="14" fill={BOX} stroke={LINE} />
          <text textAnchor="middle" y="4" fontFamily={mono} fontSize="11" fill={MUTED}>{nicks[c.i]}</text>
        </g>
      ))}
      <circle cx={cx} cy={cy} r="46" fill={BOX} stroke={LIME} strokeOpacity="0.6" />
      <circle cx={cx} cy={cy} r="58" fill="none" stroke={LIME} strokeOpacity="0.15">
        {!still && <animate attributeName="r" values="46;70" dur="2.4s" repeatCount="indefinite" />}
        {!still && <animate attributeName="stroke-opacity" values="0.4;0" dur="2.4s" repeatCount="indefinite" />}
      </circle>
      <text x={cx} y={cy - 4} textAnchor="middle" fontFamily={mono} fontSize="13" fill={LIME}>ircserv</text>
      <text x={cx} y={cy + 13} textAnchor="middle" fontFamily={mono} fontSize="10" fill={MUTED}>:6667 #general</text>
    </Frame>
  );
}

/* ── Minishell ──────────────────────────────────────────────────── */
function Shell({ still }: { still: boolean }) {
  const procs = [
    { x: 30, cmd: "cat log" },
    { x: 180, cmd: "grep err" },
    { x: 330, cmd: "wc -l" },
  ];
  return (
    <Frame label="Diagram: a shell forks three processes connected by pipes, output redirected to a file">
      <rect x="30" y="22" width="420" height="38" rx="10" fill={BOX} stroke={LINE} />
      <text x="46" y="46" fontFamily={mono} fontSize="13" fill={INK}>
        <tspan fill={LIME}>$ </tspan>cat log | grep err | wc -l &gt; out
      </text>
      {/* parent */}
      <rect x="185" y="86" width="110" height="34" rx="8" fill={BOX} stroke={LIME} strokeOpacity="0.6" />
      <text x="240" y="108" textAnchor="middle" fontFamily={mono} fontSize="12" fill={LIME}>minishell</text>
      {procs.map((p) => (
        <path key={p.x} d={`M240,120 C240,150 ${p.x + 60},140 ${p.x + 60},168`} fill="none" stroke={LINE} strokeDasharray="3 4" />
      ))}
      <text x="250" y="148" fontFamily={mono} fontSize="10" fill={MUTED}>fork() + execve()</text>
      {procs.map((p, i) => (
        <g key={p.cmd}>
          <rect x={p.x} y="168" width="120" height="52" rx="10" fill={BOX} stroke={LINE} />
          <text x={p.x + 60} y="190" textAnchor="middle" fontFamily={mono} fontSize="12" fill={INK}>{p.cmd}</text>
          <text x={p.x + 60} y="207" textAnchor="middle" fontFamily={mono} fontSize="9.5" fill={MUTED}>pid {4201 + i}</text>
        </g>
      ))}
      {[150, 300].map((x) => (
        <g key={x}>
          <line x1={x} y1="194" x2={x + 30} y2="194" stroke={LIME} strokeOpacity="0.5" strokeWidth="2" />
          <text x={x + 15} y="236" textAnchor="middle" fontFamily={mono} fontSize="9.5" fill={MUTED}>pipe</text>
        </g>
      ))}
      <path d="M390,220 L390,262 L330,262" fill="none" stroke={LIME} strokeOpacity="0.5" strokeWidth="2" />
      <text x="400" y="248" fontFamily={mono} fontSize="10" fill={MUTED}>&gt;</text>
      <rect x="230" y="248" width="100" height="30" rx="6" fill={BOX} stroke={LINE} />
      <text x="280" y="268" textAnchor="middle" fontFamily={mono} fontSize="12" fill={INK}>out</text>
      <Packet still={still} path="M90,194 L240,194 L390,194 L390,262 L330,262" dur={3} />
      <Packet still={still} path="M90,194 L240,194 L390,194 L390,262 L330,262" dur={3} delay={1} r={2.5} />
      <Packet still={still} path="M90,194 L240,194 L390,194 L390,262 L330,262" dur={3} delay={2} r={2.5} />
      <text x="30" y="300" fontFamily={mono} fontSize="10" fill={MUTED}>SIGINT handled · fds closed · children reaped</text>
    </Frame>
  );
}

/* ── Philosophers ───────────────────────────────────────────────── */
function Philo({ still }: { still: boolean }) {
  const n = 5, cx = 240, cy = 160, R = 108;
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setTick((t) => t + 1), 1300);
    return () => clearInterval(id);
  }, [still]);
  // two non-adjacent philosophers eat at a time, rotating fairly
  const eating = new Set([tick % n, (tick + 2) % n]);
  const state = (i: number) => (eating.has(i) ? "eating" : (i + tick) % 2 ? "sleeping" : "thinking");
  const pos = (i: number, r = R) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
  };
  return (
    <Frame label="Diagram: five philosophers around a table sharing five forks; two eat at a time">
      <circle cx={cx} cy={cy} r="62" fill={BOX} stroke={LINE} />
      <text x={cx} y={cy - 4} textAnchor="middle" fontFamily={mono} fontSize="11" fill={MUTED}>pthread_mutex_t</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontFamily={mono} fontSize="11" fill={MUTED}>forks[5]</text>
      {Array.from({ length: n }, (_, i) => {
        // fork i sits between philosopher i and i+1
        const owner = eating.has(i) ? i : eating.has((i + 1) % n) ? (i + 1) % n : -1;
        const a = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
        const shift = owner === -1 ? 0 : owner === i ? -0.22 : 0.22;
        const aa = a + shift;
        const p1 = { x: cx + Math.cos(aa) * 66, y: cy + Math.sin(aa) * 66 };
        const p2 = { x: cx + Math.cos(aa) * 92, y: cy + Math.sin(aa) * 92 };
        return (
          <line
            key={`f${i}`}
            x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
            stroke={owner === -1 ? MUTED : LIME}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ transition: "all 0.6s cubic-bezier(.22,1,.36,1)" }}
          />
        );
      })}
      {Array.from({ length: n }, (_, i) => {
        const p = pos(i);
        const s = state(i);
        const on = s === "eating";
        return (
          <g key={i} style={{ transition: "all 0.5s" }}>
            <circle cx={p.x} cy={p.y} r="24" fill={on ? LIME : BOX} stroke={on ? LIME : LINE} filter={on ? "url(#glow)" : undefined} style={{ transition: "fill 0.5s" }} />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontFamily={mono} fontSize="14" fontWeight="600" fill={on ? "#09090b" : INK}>{i + 1}</text>
            <text x={p.x} y={p.y + (p.y < cy ? -32 : 42)} textAnchor="middle" fontFamily={mono} fontSize="10" fill={on ? LIME : MUTED}>{s}</text>
          </g>
        );
      })}
    </Frame>
  );
}

/* ── CPP Modules ────────────────────────────────────────────────── */
function Cpp({ still }: { still: boolean }) {
  const node = (x: number, y: number, w: number, title: string, sub: string, hot = false) => (
    <g>
      <rect x={x} y={y} width={w} height="46" rx="8" fill={BOX} stroke={hot ? LIME : LINE} strokeOpacity={hot ? 0.7 : 1} />
      <text x={x + 12} y={y + 20} fontFamily={mono} fontSize="12" fill={hot ? LIME : INK}>{title}</text>
      <text x={x + 12} y={y + 36} fontFamily={mono} fontSize="9.5" fill={MUTED}>{sub}</text>
    </g>
  );
  return (
    <Frame label="Diagram: a C++ class hierarchy with virtual calls, a template class and STL containers">
      {node(160, 24, 160, "class Base", "virtual ~Base(); virtual void run() = 0;", true)}
      <path d="M240,70 L240,92 M110,92 L370,92 M110,92 L110,112 M240,92 L240,112 M370,92 L370,112" stroke={LINE} fill="none" />
      <path d="M232,78 L240,70 L248,78" fill="none" stroke={LINE} />
      {node(40, 112, 140, "Derived A", "void run() override;")}
      {node(190, 112, 100, "Derived B", "override")}
      {node(300, 112, 140, "Derived C", "void run() override;")}
      <Packet still={still} path="M240,70 L240,92 L110,92 L110,112" dur={2.6} />
      <Packet still={still} path="M240,70 L240,92 L370,92 L370,112" dur={2.6} delay={1.3} />
      <rect x="40" y="186" width="400" height="56" rx="10" fill="none" stroke={LIME} strokeOpacity="0.35" strokeDasharray="4 5" />
      <text x="56" y="210" fontFamily={mono} fontSize="12" fill={LIME}>template &lt;typename T&gt;</text>
      <text x="56" y="228" fontFamily={mono} fontSize="12" fill={INK}>class Array {"{"} T* _data; size_t _n; {"}"};</text>
      {["std::vector", "std::map", "std::stack", "try / catch"].map((t, i) => (
        <g key={t}>
          <rect x={40 + i * 102} y="258" width="94" height="28" rx="14" fill={BOX} stroke={LINE} />
          <text x={87 + i * 102} y="276" textAnchor="middle" fontFamily={mono} fontSize="10.5" fill={MUTED}>{t}</text>
        </g>
      ))}
    </Frame>
  );
}

/* ── Inception ──────────────────────────────────────────────────── */
function Inception({ still }: { still: boolean }) {
  const boxes = [
    { x: 130, name: "NGINX", port: ":443 TLS" },
    { x: 300, name: "WordPress", port: "php-fpm :9000" },
  ];
  return (
    <Frame label="Diagram: NGINX and WordPress containers on a Docker network with a persistent volume">
      <rect x="110" y="40" width="356" height="250" rx="16" fill="none" stroke={LIME} strokeOpacity="0.3" strokeDasharray="5 6" />
      <text x="126" y="62" fontFamily={mono} fontSize="10.5" fill={LIME}>docker network · inception</text>
      <rect x="18" y="110" width="66" height="48" rx="8" fill={BOX} stroke={LINE} />
      <rect x="26" y="120" width="50" height="4" rx="2" fill={LINE} />
      <text x="51" y="146" textAnchor="middle" fontFamily={mono} fontSize="10" fill={MUTED}>client</text>
      <line x1="84" y1="134" x2="130" y2="134" stroke={LINE} strokeWidth="1.5" />
      {boxes.map((b, i) => (
        <g key={b.name}>
          <rect x={b.x} y="98" width="140" height="72" rx="10" fill={BOX} stroke={i === 0 ? LIME : LINE} strokeOpacity={i === 0 ? 0.6 : 1} />
          <rect x={b.x + 10} y="108" width="16" height="10" rx="2" fill={i === 0 ? LIME : MUTED} opacity="0.7" />
          <text x={b.x + 70} y="140" textAnchor="middle" fontFamily={mono} fontSize="13" fill={INK}>{b.name}</text>
          <text x={b.x + 70} y="157" textAnchor="middle" fontFamily={mono} fontSize="9.5" fill={MUTED}>{b.port}</text>
        </g>
      ))}
      <line x1="270" y1="134" x2="300" y2="134" stroke={LINE} strokeWidth="1.5" />
      <path d="M370,170 L370,227" stroke={LINE} strokeDasharray="3 4" />
      <ellipse cx="370" cy="236" rx="48" ry="9" fill={BOX} stroke={LINE} />
      <path d="M322,236 L322,266 A48,9 0 0 0 418,266 L418,236" fill={BOX} stroke={LINE} />
      <ellipse cx="370" cy="236" rx="48" ry="9" fill="none" stroke={LINE} />
      <text x="370" y="258" textAnchor="middle" fontFamily={mono} fontSize="10.5" fill={MUTED}>volume</text>
      <Packet still={still} path="M51,134 L370,134" dur={2.4} />
      <Packet still={still} path="M370,134 L51,134" dur={2.4} delay={1.2} r={2.5} color={INK} />
      <text x="126" y="278" fontFamily={mono} fontSize="10" fill={MUTED}>docker compose up -d</text>
    </Frame>
  );
}

/* ── ft_transcendence ───────────────────────────────────────────── */
function Web({ still }: { still: boolean }) {
  const services = [0, 1, 2].map((i) => ({ y: 70 + i * 76, label: `service ${String.fromCharCode(65 + i)}` }));
  return (
    <Frame label="Diagram: a React app in the browser talks through an NGINX reverse proxy to Express.js microservices in Docker">
      {/* browser */}
      <rect x="16" y="78" width="132" height="164" rx="12" fill={BOX} stroke={LINE} />
      <rect x="16" y="78" width="132" height="22" rx="12" fill="rgba(255,255,255,0.04)" />
      {[0, 1, 2].map((i) => <circle key={i} cx={30 + i * 10} cy="89" r="3" fill={MUTED} opacity="0.6" />)}
      <rect x="28" y="112" width="108" height="14" rx="4" fill="rgba(198,255,61,0.18)" />
      <rect x="28" y="134" width="50" height="40" rx="6" fill="rgba(255,255,255,0.05)" />
      <rect x="86" y="134" width="50" height="40" rx="6" fill="rgba(255,255,255,0.05)" />
      <rect x="28" y="182" width="108" height="8" rx="3" fill="rgba(255,255,255,0.06)" />
      <text x="82" y="214" textAnchor="middle" fontFamily={mono} fontSize="11" fill={LIME}>React + TS</text>
      <text x="82" y="230" textAnchor="middle" fontFamily={mono} fontSize="9.5" fill={MUTED}>Vite · Tailwind</text>
      {/* compose boundary */}
      <rect x="182" y="30" width="284" height="266" rx="16" fill="none" stroke={LIME} strokeOpacity="0.3" strokeDasharray="5 6" />
      <text x="198" y="50" fontFamily={mono} fontSize="10" fill={LIME}>docker compose</text>
      {/* proxy */}
      <rect x="198" y="128" width="96" height="64" rx="10" fill={BOX} stroke={LIME} strokeOpacity="0.6" />
      <text x="246" y="156" textAnchor="middle" fontFamily={mono} fontSize="12.5" fill={INK}>NGINX</text>
      <text x="246" y="173" textAnchor="middle" fontFamily={mono} fontSize="9" fill={MUTED}>reverse proxy</text>
      <line x1="148" y1="160" x2="198" y2="160" stroke={LINE} strokeWidth="1.5" />
      <text x="173" y="150" textAnchor="middle" fontFamily={mono} fontSize="8.5" fill={MUTED}>HTTPS</text>
      {services.map((sv, i) => (
        <g key={sv.label}>
          <path d={`M294,160 C320,160 316,${sv.y + 30} 340,${sv.y + 30}`} fill="none" stroke={LINE} strokeWidth="1.2" />
          <rect x="340" y={sv.y} width="112" height="60" rx="10" fill={BOX} stroke={LINE} />
          <text x="396" y={sv.y + 26} textAnchor="middle" fontFamily={mono} fontSize="11.5" fill={INK}>Express.js</text>
          <text x="396" y={sv.y + 43} textAnchor="middle" fontFamily={mono} fontSize="9" fill={MUTED}>{sv.label} · REST</text>
          <Packet still={still} path={`M82,160 L294,160 C320,160 316,${sv.y + 30} 340,${sv.y + 30}`} dur={2.6} delay={i * 0.85} />
        </g>
      ))}
    </Frame>
  );
}

/* ── Database ───────────────────────────────────────────────────── */
function Db({ still }: { still: boolean }) {
  const [row, setRow] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setRow((r) => (r + 1) % 3), 1400);
    return () => clearInterval(id);
  }, [still]);
  const table = (x: number, y: number, name: string, cols: [string, string][], hot: number) => (
    <g>
      <rect x={x} y={y} width="128" height={30 + cols.length * 22} rx="10" fill={BOX} stroke={LINE} />
      <rect x={x} y={y} width="128" height="28" rx="10" fill="rgba(198,255,61,0.08)" />
      <text x={x + 12} y={y + 19} fontFamily={mono} fontSize="12" fill={LIME}>{name}</text>
      {cols.map(([c, k], i) => (
        <g key={c}>
          <rect x={x + 4} y={y + 31 + i * 22} width="120" height="20" rx="4" fill={i === hot ? "rgba(198,255,61,0.12)" : "transparent"} style={{ transition: "fill .4s" }} />
          <text x={x + 12} y={y + 45 + i * 22} fontFamily={mono} fontSize="10.5" fill={INK}>{c}</text>
          <text x={x + 116} y={y + 45 + i * 22} textAnchor="end" fontFamily={mono} fontSize="9" fill={k ? LIME : MUTED}>{k}</text>
        </g>
      ))}
    </g>
  );
  return (
    <Frame label="Diagram: three normalised tables linked by foreign keys, with an indexed transaction">
      {table(24, 34, "students", [["id", "PK"], ["name", ""], ["email", "IDX"]], row === 0 ? 0 : -1)}
      {table(176, 82, "enrollments", [["id", "PK"], ["student_id", "FK"], ["course_id", "FK"]], row === 1 ? 1 : row === 2 ? 2 : -1)}
      {table(328, 34, "courses", [["id", "PK"], ["title", ""], ["credits", ""]], row === 2 ? 0 : -1)}
      <path d="M152,76 C170,76 160,146 176,146" stroke={LIME} strokeOpacity="0.5" fill="none" />
      <path d="M328,76 C310,76 320,168 304,168" stroke={LIME} strokeOpacity="0.5" fill="none" />
      <rect x="24" y="236" width="432" height="58" rx="10" fill={BOX} stroke={LINE} />
      <text x="40" y="258" fontFamily={mono} fontSize="11" fill={LIME}>BEGIN;</text>
      <text x="40" y="276" fontFamily={mono} fontSize="11" fill={INK}>
        SELECT … JOIN enrollments USING … WHERE …;
      </text>
      <text x="440" y="258" textAnchor="end" fontFamily={mono} fontSize="11" fill={LIME}>COMMIT;</text>
      <text x="440" y="276" textAnchor="end" fontFamily={mono} fontSize="10" fill={MUTED}>3NF</text>
    </Frame>
  );
}

export default function ProjectVisualView({ kind }: { kind: ProjectVisual }) {
  const still = !!useReducedMotion();
  switch (kind) {
    case "irc": return <Irc still={still} />;
    case "shell": return <Shell still={still} />;
    case "philo": return <Philo still={still} />;
    case "cpp": return <Cpp still={still} />;
    case "inception": return <Inception still={still} />;
    case "database": return <Db still={still} />;
    case "web": return <Web still={still} />;
  }
}
