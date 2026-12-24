import React from 'react';
import Stars from './Stars';
import Dolphin from './Dolphin';
import Unicorn from './Unicorn';
import { Bunny, Walker, Clover } from './ForestIvanaScenes';
import { Sock, SockMonster } from './SockMonsterScenes';

const GOLD = '#ffd36b';
const WOOD = '#6a4630';
const SVG_FULL = { position: 'absolute', bottom: 0, width: '100%', height: '100%' };

// One color per friend, in the order they arrive:
// Bayani's pearl, Duga's rainbow, Svetlost's stardust, Ivana's clover, the Sock Monster's sock
const GIFTS = ['#7fe3e3', '#d9a0ff', '#ffe08a', '#a8e6a0', '#ff8fc8'];
const LANTERNS = ['#ff6b6b', '#7ed87e', '#ffd36b', '#7fc8ff', '#ff9fd8'];

/* ── Shared pieces ───────────────────────────── */
const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
};
const INNER = [0, 1, 2, 3, 4].map(i => polar(20, i * 72 + 36));

function Glow({ id, x, y, r, color = GOLD, strength = 0.6 }) {
  return (
    <>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={color} stopOpacity={strength} />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </radialGradient>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`}
        style={{ animation: 'glowPulse 3.5s ease-in-out infinite', '--glow-min': 0.7, '--glow-max': 1 }} />
    </>
  );
}

// The parol. `points` = how many friends have given their gift, `lit` = the middle is shining.
function Parol({ x, y, scale = 1, points = 0, lit = false, twinkling = false, opacity = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {lit && <Glow id="csParolGlow" x={0} y={0} r={105} strength={0.7} />}
      <line x1="0" y1="-50" x2="0" y2="-66" stroke={WOOD} strokeWidth="1.5" />
      <circle r="50" fill="none" stroke={lit ? GOLD : '#8a6a50'} strokeWidth="1.5" opacity="0.7" />
      {GIFTS.map((color, i) => {
        const on = i < points;
        return (
          <polygon key={color}
            points={`${polar(50, i * 72)} ${INNER[i]} ${INNER[(i + 4) % 5]}`}
            fill={on || twinkling ? color : '#2c3558'}
            stroke={lit ? '#fff3cf' : '#a88a68'} strokeWidth="1.6" strokeLinejoin="round"
            opacity={lit ? 1 : 0.85}
            style={twinkling ? {
              animation: 'glowPulse 3s ease-in-out infinite', animationDelay: `${i * 0.5}s`,
              '--glow-min': 0.2, '--glow-max': 0.95,
            } : undefined} />
        );
      })}
      <polygon points={INNER.join(' ')} fill={lit ? '#fff6d8' : '#1d2542'}
        stroke={lit ? '#fff3cf' : '#a88a68'} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Paper tassels on the two lower points */}
      {[144, 216].map(deg => {
        const [tx, ty] = polar(50, deg).split(',').map(Number);
        return [-3, 0, 3].map(dx => (
          <line key={`${deg}${dx}`} x1={tx} y1={ty} x2={tx + dx} y2={ty + 17}
            stroke={lit ? GOLD : '#8a6a50'} strokeWidth="1.3" opacity="0.8" />
        ));
      })}
    </g>
  );
}

// Tiny plain star lantern for the neighbors' windows
function MiniParol({ x, y, r = 9, color, delay = 0 }) {
  const pts = Array.from({ length: 10 }, (_, i) => polar(i % 2 ? r * 0.42 : r, i * 36)).join(' ');
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g style={{ animation: 'glowPulse 2.6s ease-in-out infinite', animationDelay: `${delay}s`, '--glow-min': 0.6, '--glow-max': 1 }}>
        <circle r={r * 2} fill={color} opacity="0.16" />
        <polygon points={pts} fill={color} />
      </g>
    </g>
  );
}

function StringLights({ y = 14, opacity = 0.8 }) {
  return (
    <g opacity={opacity}>
      <path d={`M0,${y} Q100,${y + 22} 200,${y} Q300,${y + 22} 400,${y}`} fill="none" stroke="#4a5a7a" strokeWidth="1" />
      {Array.from({ length: 15 }, (_, i) => {
        const x = 14 + i * 26.5;
        const t = (x % 200) / 200;
        return (
          <circle key={i} cx={x} cy={y + 44 * t * (1 - t) + 3} r="3" fill={LANTERNS[i % 5]}
            style={{ animation: 'glowPulse 2s ease-in-out infinite', animationDelay: `${(i % 5) * 0.4}s`, '--glow-min': 0.35, '--glow-max': 1 }} />
        );
      })}
    </g>
  );
}

// Inside Sip & Sing: floor, string lights and the window the star hangs in
function Room({ children, windowX = 270 }) {
  return (
    <>
      <Stars count={12} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <rect x="0" y="184" width="400" height="16" fill="#4a2c28" opacity="0.6" />
        <g opacity="0.75">
          <rect x={windowX - 62} y="28" width="124" height="138" rx="4" fill="#0b1536" stroke={WOOD} strokeWidth="5" />
          <rect x={windowX - 70} y="165" width="140" height="7" rx="2" fill={WOOD} />
        </g>
        <StringLights />
        {children}
      </svg>
    </>
  );
}

function Door({ x = 60, open = false, children }) {
  return (
    <g>
      <rect x={x} y="68" width="66" height="116" rx="3" fill={open ? '#0b1536' : '#7a3b34'} stroke={WOOD} strokeWidth="4" opacity="0.85" />
      {open
        ? <path d={`M${x},68 L${x - 24},78 L${x - 24},192 L${x},184Z`} fill="#7a3b34" stroke={WOOD} strokeWidth="2" opacity="0.85" />
        : <circle cx={x + 56} cy="128" r="3" fill={GOLD} />}
      {children}
    </g>
  );
}

function Svetlost({ x, y, scale = 1, opacity = 0.9 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path d="M0,20 Q10,-5 60,-8 Q110,-5 120,20 Q100,28 60,30 Q20,28 0,20Z" fill="#c0c8e0" />
      <path d="M12,14 Q60,0 108,14" fill="none" stroke="#8a78c8" strokeWidth="2" />
      {[34, 51, 68, 85].map(cx => <circle key={cx} cx={cx} cy="14" r="4.5" fill={GOLD} />)}
    </g>
  );
}

function Mammy({ x }) {
  return (
    <g>
      <path d={`M${x - 12},126 Q${x - 14},94 ${x},95 Q${x + 14},94 ${x + 12},126Z`} fill="#2a1a20" opacity="0.9" />
      <Walker x={x} tall shirt="#c8485e" opacity={0.95} />
    </g>
  );
}

const Bob = ({ dur = 4, children }) => (
  <g style={{ animation: `gentleBob ${dur}s ease-in-out infinite` }}>{children}</g>
);

function Dust({ cx, cy, rx, ry, n = 14, color = GOLD }) {
  return Array.from({ length: n }, (_, i) => (
    <circle key={i} cx={cx + Math.cos(i * 2.4) * rx * (0.35 + (i % 4) * 0.21)} cy={cy + Math.sin(i * 2.4) * ry * (0.35 + (i % 4) * 0.21)}
      r={1.2 + (i % 3) * 0.6} fill={color}
      style={{ animation: `glowPulse ${1.6 + (i % 5) * 0.4}s ease-in-out infinite`, animationDelay: `${(i % 7) * 0.25}s`, '--glow-min': 0.15, '--glow-max': 1 }} />
  ));
}

/* ── 1. The lane, and one empty window ───────── */
export function CsLaneScene() {
  const houses = [[8, 74, 0], [86, 88, 1], [262, 84, 2], [336, 72, 3]];
  return (
    <>
      <Stars count={35} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <rect x="0" y="184" width="400" height="16" fill="#2a2038" />
        {houses.map(([x, h, i]) => (
          <g key={x}>
            <rect x={x} y={184 - h} width="58" height={h} fill="#33406e" opacity="0.8" />
            <path d={`M${x - 6},${184 - h} L${x + 29},${160 - h} L${x + 64},${184 - h}Z`} fill="#54365a" opacity="0.9" />
            <rect x={x + 15} y={196 - h} width="28" height="28" rx="2" fill="#1a1430" />
            <MiniParol x={x + 29} y={210 - h} r={11} color={LANTERNS[i]} delay={i * 0.5} />
          </g>
        ))}
        {/* Sip & Sing, waiting */}
        <rect x="156" y="82" width="96" height="102" fill="#4a3350" />
        <path d="M148,82 L204,52 L260,82Z" fill="#6a3f4c" />
        <rect x="164" y="88" width="80" height="16" rx="3" fill="#251a34" />
        <text x="204" y="100" textAnchor="middle" fill={GOLD} fontSize="12" fontFamily="Caveat, cursive">Sip &amp; Sing</text>
        <rect x="168" y="112" width="38" height="38" rx="2" fill="#10142c" stroke={WOOD} strokeWidth="3" />
        <rect x="216" y="118" width="24" height="66" rx="2" fill="#7a3b34" />
      </svg>
    </>
  );
}

/* ── 2. Bamboo, paper, string and glue ───────── */
export function CsBambooScene() {
  return (
    <Room windowX={320}>
      <Walker x={62} tall opacity={0.9} />
      <Walker x={104} opacity={0.95} />
      <rect x="134" y="146" width="112" height="7" rx="2" fill={WOOD} />
      <rect x="142" y="153" width="6" height="32" fill={WOOD} />
      <rect x="232" y="153" width="6" height="32" fill={WOOD} />
      {[-24, -12, 0, 12, 24].map(r => (
        <line key={r} x1="178" y1="144" x2={178 + r} y2="98" stroke="#b8c878" strokeWidth="4" strokeLinecap="round" />
      ))}
      <rect x="210" y="124" width="22" height="22" rx="3" fill="#f4f0e4" />
      <text x="221" y="139" textAnchor="middle" fontSize="9" fill="#c8485e" fontFamily="Caveat, cursive">glue</text>
      <path d="M140,145 L160,134 L168,145Z" fill="#ff6b6b" />
    </Room>
  );
}

/* ── 3. The star that would not light ────────── */
export function CsDarkScene() {
  return (
    <Room>
      <Bob dur={2}><Parol x={270} y={98} scale={0.95} /></Bob>
      <Walker x={120} tall opacity={0.9} />
      <Walker x={164} opacity={0.95} />
      <text x="150" y="88" fontSize="24" fill={GOLD} opacity="0.8" fontFamily="Caveat, cursive">?</text>
    </Room>
  );
}

/* ── 4. Knock, knock, KNOCK ──────────────────── */
export function CsKnockScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} />
      <Door x={62} />
      {[0, 1, 2].map(i => (
        <path key={i} d={`M${140 + i * 12},${112 - i * 6} Q${150 + i * 14},126 ${140 + i * 12},${140 + i * 6}`}
          fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round"
          style={{ animation: 'glowPulse 1.2s ease-in-out infinite', animationDelay: `${i * 0.2}s`, '--glow-min': 0.1, '--glow-max': 0.9 }} />
      ))}
    </Room>
  );
}

/* ── 5–9. Five friends, five gifts ───────────── */
export function CsBayaniScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} points={1} />
      <Bob><Dolphin x={54} y={112} scale={1.5} opacity={0.95} /></Bob>
      <circle cx="182" cy="98" r="8" fill="#f6f4ff" />
      <circle cx="179" cy="95" r="2.5" fill="#fff" />
      <Dust cx={110} cy={150} rx={70} ry={26} n={10} color="#7fe3e3" />
    </Room>
  );
}

export function CsDugaScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} points={2} />
      <Bob><Unicorn x={48} y={116} scale={1.15} opacity={0.95} /></Bob>
      {['#ff6b6b', '#ffb060', '#ffe08a', '#7ed87e', '#7fc8ff', '#d9a0ff'].map((c, i) => (
        <path key={c} d={`M138,${64 + i * 3} Q170,${38 + i * 3} 206,${70 + i * 3}`} fill="none" stroke={c} strokeWidth="3" opacity="0.85" />
      ))}
    </Room>
  );
}

export function CsSvetlostScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} points={3} />
      <Bob dur={5}><Svetlost x={42} y={84} scale={1.15} /></Bob>
      <Dust cx={150} cy={138} rx={90} ry={34} n={22} />
    </Room>
  );
}

export function CsIvanaScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} points={4} />
      <Door x={76} open>
        <Bunny x={110} y={164} scale={1.25} opacity={1} />
        <Clover x={142} y={146} scale={1.5} opacity={1} four />
      </Door>
    </Room>
  );
}

export function CsSocksScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} points={5} />
      <SockMonster x={98} y={136} scale={1.45} opacity={0.95} happy />
      <Sock x={158} y={98} scale={1.1} rotate={-12} hearts opacity={1} />
    </Room>
  );
}

/* ── 10. Still dark in the middle ────────────── */
export function CsCountScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} points={5} />
      <Bunny x={34} y={170} scale={0.9} opacity={0.75} />
      <SockMonster x={78} y={161} scale={0.7} opacity={0.75} />
      <Walker x={136} tall opacity={0.9} />
      <Walker x={168} opacity={0.95} />
    </Room>
  );
}

/* ── 11. "Little star" ───────────────────────── */
export function CsZvezdiceScene() {
  return (
    <Room>
      <Parol x={270} y={98} scale={0.95} points={5} opacity={0.8} />
      <Walker x={112} tall opacity={0.9} />
      <Glow id="csHeart" x={148} y={158} r={48} strength={0.75} />
      <Walker x={148} opacity={1} />
      <MiniParol x={148} y={154} r={6} color="#fff0b8" />
    </Room>
  );
}

/* ── 12. Light! ──────────────────────────────── */
export function CsLightScene() {
  return (
    <>
      <Stars count={30} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        {Array.from({ length: 16 }, (_, i) => (
          <polygon key={i} points={`${polar(46, i * 22.5 - 3)} ${polar(230, i * 22.5)} ${polar(46, i * 22.5 + 3)}`}
            transform="translate(200, 92)" fill={GIFTS[i % 5]}
            style={{ animation: 'glowPulse 3s ease-in-out infinite', animationDelay: `${(i % 4) * 0.4}s`, '--glow-min': 0.12, '--glow-max': 0.4 }} />
        ))}
        <Parol x={200} y={92} scale={1.1} points={5} lit />
        <Walker x={200} y={200} opacity={1} />
        <path d="M194,166 L176,138 M206,166 L224,138" stroke="#e8c8a8" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </>
  );
}

/* ── 13. Everybody sings ─────────────────────── */
export function CsPartyScene() {
  return (
    <>
      <Stars count={12} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <rect x="0" y="184" width="400" height="16" fill="#4a2c28" opacity="0.6" />
        <StringLights />
        <Parol x={200} y={84} scale={0.85} points={5} lit />
        <Bob dur={2.4}><Dolphin x={22} y={76} scale={0.95} opacity={0.95} /></Bob>
        <Bob dur={2.8}><Unicorn x={352} y={128} scale={0.95} opacity={0.95} flip /></Bob>
        <Bob dur={2}><Svetlost x={296} y={48} scale={0.62} /></Bob>
        <SockMonster x={56} y={153} scale={0.95} opacity={0.95} happy />
        <Bunny x={112} y={172} scale={0.95} opacity={1} />
        <Mammy x={152} />
        <Walker x={200} opacity={1} />
        <Walker x={242} tall opacity={0.95} />
        {[[118, 62], [276, 104], [140, 40], [262, 38]].map(([x, y], i) => (
          <text key={x} x={x} y={y} fontSize="17" fill={LANTERNS[i]}
            style={{ animation: 'floatUp 4s ease-out infinite', animationDelay: `${i * 0.8}s`, '--start-opacity': 0.95 }}>{i % 2 ? '♫' : '♪'}</text>
        ))}
      </svg>
    </>
  );
}

/* ── 14. One star over two countries ─────────── */
export function CsTwoCountriesScene() {
  return (
    <>
      <Stars count={40} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <path d="M60,150 Q200,10 340,146" fill="none" stroke={GOLD} strokeWidth="14" opacity="0.14" />
        <path d="M60,150 Q200,10 340,146" fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="3 6" opacity="0.8" />
        {/* The ocean between */}
        <path d="M120,186 Q160,178 200,186 T280,186 L280,200 L120,200Z" fill="#2a5a8a" opacity="0.7" />
        {/* Angeles City: volcano, palms, Sip & Sing */}
        <path d="M0,184 L52,128 L68,128 L128,184Z" fill="#35506a" opacity="0.7" />
        <path d="M0,184 Q70,174 140,190 L140,200 L0,200Z" fill="#2f6b4a" />
        {[18, 118].map(x => (
          <g key={x}>
            <path d={`M${x},186 Q${x + 4},164 ${x},146`} stroke={WOOD} strokeWidth="3.5" fill="none" />
            {[-60, -20, 20, 60].map(r => <ellipse key={r} cx={x} cy="134" rx="3.5" ry="13" fill="#5aa060" transform={`rotate(${r} ${x} 146)`} />)}
          </g>
        ))}
        <rect x="46" y="154" width="42" height="30" fill="#7a4a58" />
        <path d="M41,154 L67,140 L93,154Z" fill="#a0525c" />
        <MiniParol x={67} y={168} r={9} color={GOLD} />
        {/* Belgrade: Kalemegdan in the snow */}
        <path d="M262,190 Q330,170 400,182 L400,200 L262,200Z" fill="#e8eef8" />
        <g fill="#8a90b0">
          <rect x="296" y="152" width="88" height="28" />
          <rect x="312" y="124" width="22" height="56" />
          <rect x="358" y="136" width="18" height="44" />
        </g>
        <path d="M308,124 L323,106 L338,124Z M354,136 L367,122 L380,136Z" fill="#e8eef8" />
        {[298, 342, 382].map(x => <rect key={x} x={x - 2} y="148" width="10" height="5" fill="#e8eef8" />)}
        {[[320, 136], [364, 148], [346, 164]].map(([x, y]) => <rect key={x} x={x} y={y} width="5" height="8" rx="2" fill={GOLD} />)}
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cx={270 + (i * 37) % 128} cy={84 + (i * 23) % 90} r="1.6" fill="#fff"
            style={{ animation: 'gentleBob 4s ease-in-out infinite', animationDelay: `${(i % 5) * 0.6}s` }} opacity="0.85" />
        ))}
        <Parol x={200} y={78} scale={0.62} points={5} lit />
      </svg>
    </>
  );
}

/* ── 15. Home they go ────────────────────────── */
export function CsFarewellScene() {
  return (
    <>
      <Stars count={45} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <path d="M60,200 L60,170 L130,128 L200,170 L200,200Z" fill="#4a3350" />
        <path d="M48,174 L130,122 L212,174" fill="none" stroke="#8a4a54" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <Parol x={130} y={174} scale={0.36} points={5} lit />
        <Bob dur={4}><Dolphin x={212} y={104} scale={0.7} opacity={0.95} /></Bob>
        <Bob dur={5}><Unicorn x={272} y={78} scale={0.6} opacity={0.95} /></Bob>
        <Bob dur={6}>
          <Svetlost x={292} y={150} scale={0.75} />
          <Bunny x={318} y={140} scale={0.6} opacity={1} />
          <SockMonster x={350} y={144} scale={0.45} opacity={1} happy />
        </Bob>
        <Dust cx={270} cy={130} rx={90} ry={60} n={18} />
      </svg>
    </>
  );
}

/* ── 16. The present was the stories ─────────── */
export function CsPresentScene() {
  return (
    <>
      <Stars count={30} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <Glow id="csBook" x={200} y={140} r={130} strength={0.55} />
        {/* An open storybook, tied like a gift */}
        <path d="M200,168 Q160,146 108,156 L108,190 Q160,180 200,196Z" fill="#fbf4e0" />
        <path d="M200,168 Q240,146 292,156 L292,190 Q240,180 200,196Z" fill="#f2e8cc" />
        {[0, 1, 2].map(i => (
          <g key={i} stroke="#b0a080" strokeWidth="1.2" fill="none">
            <path d={`M120,${164 + i * 7} Q160,${156 + i * 7} 190,${172 + i * 7}`} />
            <path d={`M210,${172 + i * 7} Q240,${156 + i * 7} 280,${164 + i * 7}`} />
          </g>
        ))}
        <path d="M200,168 L200,196" stroke="#c8485e" strokeWidth="5" />
        <path d="M200,166 Q180,148 176,162 Q180,172 200,166 Q220,148 224,162 Q220,172 200,166Z" fill="#c8485e" />
        {/* Everyone rising out of the pages */}
        <Bob dur={4}><Dolphin x={70} y={112} scale={0.75} opacity={0.95} /></Bob>
        <Bob dur={5}><Unicorn x={136} y={92} scale={0.62} opacity={0.95} /></Bob>
        <Bob dur={6}><Svetlost x={206} y={66} scale={0.62} /></Bob>
        <Bob dur={4.5}><Bunny x={256} y={132} scale={0.8} opacity={1} /></Bob>
        <Bob dur={5.5}><SockMonster x={312} y={132} scale={0.7} opacity={0.95} happy /></Bob>
        <Dust cx={200} cy={110} rx={130} ry={60} n={22} />
      </svg>
    </>
  );
}

/* ── 17. The star he follows home ────────────── */
export function CsPromiseScene() {
  return (
    <>
      <Stars count={50} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <path d="M0,186 Q200,160 400,186 L400,200 L0,200Z" fill="#2a2a50" />
        {/* The long road, leading to them */}
        <path d="M392,196 Q300,186 330,176 Q350,168 236,174" fill="none" stroke={GOLD} strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" opacity="0.8" />
        <Parol x={200} y={46} scale={0.55} points={5} lit />
        <Walker x={190} y={178} tall opacity={1} />
        <Walker x={211} y={178} opacity={1} />
        <path d="M197,122 Q214,132 220,146" fill="none" stroke="#e8c8a8" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    </>
  );
}

/* ── 18. Sleep, little star ──────────────────── */
export function CsFinalScene() {
  return (
    <Room windowX={292}>
      <Parol x={292} y={98} scale={0.85} points={5} lit />
      {/* Samantha asleep */}
      <path d="M28,190 L28,120 Q28,112 36,112 L44,112 L44,190Z" fill={WOOD} />
      <rect x="40" y="150" width="168" height="36" rx="6" fill="#5a3a68" />
      <ellipse cx="68" cy="146" rx="24" ry="10" fill="#fbf0f4" />
      <path d="M56,144 Q56,124 74,126 Q90,128 86,146Z" fill="#2a1a20" />
      <circle cx="75" cy="139" r="10" fill="#e8c8a8" />
      <path d="M72,139 Q74,141 76,139 M79,139 Q81,141 83,139" fill="none" stroke="#5a3a40" strokeWidth="1.2" />
      <path d="M84,150 Q130,122 206,146 L208,176 L84,176Z" fill="#c8485e" />
      <path d="M84,150 Q130,122 206,146 L206,152 Q130,130 84,157Z" fill="#fbf0f4" />
      {/* One sock hung up, just in case */}
      <Sock x={168} y={84} scale={0.8} hearts opacity={1} />
      <circle cx="172" cy="80" r="2" fill={GOLD} />
    </Room>
  );
}

/* ── Refrains ────────────────────────────────── */
export function CsRefrainScene() {
  return (
    <>
      <Stars count={40} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <Parol x={200} y={104} scale={1.3} twinkling />
      </svg>
    </>
  );
}

export function CsRefrainLitScene() {
  return (
    <>
      <Stars count={40} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" style={SVG_FULL}>
        <Parol x={200} y={104} scale={1.3} points={5} lit />
        <Dust cx={200} cy={104} rx={150} ry={80} n={24} />
      </svg>
    </>
  );
}
