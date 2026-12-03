// Decorative ERP / construction motifs for the edges of the landing page sections. Everything here is
// aria-hidden SVG or CSS, sits behind the content, and is placed half outside its section so only half
// shows. Reveal (scale-in) and motion are in src/styles/decor.css; `data-inview` (src/effects/kit.js)
// adds `is-in` when the motif scrolls into view, and the motion starts then. Reduced motion: shown still.
const TAU = Math.PI * 2;

// A gear outline: `teeth` trapezoid teeth between the root radius rIn and the tip radius rOut.
function gearPath(cx, cy, rOut, rIn, teeth) {
  const step = TAU / teeth;
  const pt = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    pts.push(pt(rIn, a), pt(rOut, a + step * 0.18), pt(rOut, a + step * 0.42), pt(rIn, a + step * 0.6));
  }
  return `M${pts.join(" L")} Z`;
}

const wrap = (cls, extra) => `decor decor--${cls}${extra ? ` ${extra}` : ""}`;

/* Two meshing gears (14 and 7 teeth, so the small one turns twice as fast, the other way). */
export function DecorGears({ side = "right", tone = "dark" }) {
  return (
    <div className={wrap("gears", `decor--${side} decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 330 270" focusable="false">
        <g className="decor__spin" style={{ transformOrigin: "110px 140px", "--spin": "56s" }}>
          <path d={gearPath(110, 140, 100, 82, 14)} />
          <circle cx="110" cy="140" r="52" />
          <circle cx="110" cy="140" r="10" />
          <path d="M110 88 V130 M110 150 V192 M58 140 H100 M120 140 H162" />
        </g>
        <g className="decor__spin decor__spin--back" style={{ transformOrigin: "228px 71px", "--spin": "28s" }}>
          <path d={gearPath(228, 71, 52, 38, 7)} />
          <circle cx="228" cy="71" r="20" />
          <circle cx="228" cy="71" r="6" className="decor__accent" />
        </g>
      </svg>
    </div>
  );
}

/* A tower crane that raises and lowers a steel beam. `uid` keeps the SVG ids unique on the page. */
export function DecorCrane({ side = "left", tone = "dark" }) {
  const mast = Array.from({ length: 17 }, (_, k) => `${k % 2 ? 60 : 74},${44 + k * 17}`).join(" ");
  return (
    <div className={wrap("crane", `decor--${side} decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 260 340" focusable="false">
        <line x1="60" y1="40" x2="60" y2="340" />
        <line x1="74" y1="40" x2="74" y2="340" />
        <polyline points={mast} />
        <line className="decor__jib" x1="14" y1="40" x2="250" y2="40" />
        <path d="M67 12 L14 40 M67 12 L250 40" />
        <rect x="18" y="44" width="20" height="15" className="decor__accent" />
        <rect x="78" y="42" width="12" height="10" rx="1.5" />
        <rect x="134" y="37" width="12" height="7" rx="1.5" />
        <g className="decor__hoist" style={{ transformOrigin: "140px 40px" }}>
          <line className="decor__cable" x1="140" y1="44" x2="140" y2="138" style={{ transformOrigin: "140px 44px" }} />
          <g className="decor__load">
            <polyline points="106,152 140,138 174,152" />
            <rect x="102" y="152" width="76" height="9" className="decor__accent" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/* An ERP document flow with a dot travelling along it: requisition, order, goods receipt, bill. */
export function DecorFlow({ tone = "dark" }) {
  const nodes = [["PR", 0], ["PO", 1.2], ["GRN", 4.1], ["BILL", 6.9]];
  return (
    <div className={wrap("flow", `decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 520 90" focusable="false">
        <line x1="90" y1="45" x2="150" y2="45" className="decor__dash" />
        <line x1="230" y1="45" x2="290" y2="45" className="decor__dash" />
        <line x1="370" y1="45" x2="430" y2="45" className="decor__dash" />
        {nodes.map(([label, delay], i) => (
          <g key={label} className="decor__node" style={{ "--nd": `${delay}s` }}>
            <rect x={10 + i * 140} y="26" width="80" height="38" rx="8" />
            <text x={50 + i * 140} y="50" textAnchor="middle">{label}</text>
          </g>
        ))}
        <circle className="decor__dot decor__accent" cx="90" cy="45" r="4" />
      </svg>
    </div>
  );
}

/* A blueprint corner: rulers, a dimension line and a survey mark. The lines draw themselves in. */
export function DecorBlueprint({ side = "right", tone = "dark" }) {
  const top = Array.from({ length: 23 }, (_, k) => `M${20 + k * 9} 20 v${k % 5 === 0 ? 10 : 5}`).join(" ");
  const left = Array.from({ length: 14 }, (_, k) => `M20 ${20 + k * 9} h${k % 5 === 0 ? 10 : 5}`).join(" ");
  return (
    <div className={wrap("blueprint", `decor--${side} decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 240 160" focusable="false">
        <path pathLength="1" className="decor__draw" style={{ "--n": 0 }} d="M20 20 H228 M20 20 V146" />
        <path pathLength="1" className="decor__draw" style={{ "--n": 1 }} d={top} />
        <path pathLength="1" className="decor__draw" style={{ "--n": 2 }} d={left} />
        <path pathLength="1" className="decor__draw" style={{ "--n": 3 }} d="M62 86 H196 M62 80 V92 M196 80 V92 M70 86 l6 -3 v6 z M188 86 l-6 -3 v6 z" />
        <text x="129" y="78" textAnchor="middle">12.40 m</text>
        <g className="decor__survey">
          <circle cx="188" cy="124" r="14" />
          <circle cx="188" cy="124" r="2.5" className="decor__accent" />
          <path d="M188 102 V146 M166 124 H210" />
        </g>
      </svg>
    </div>
  );
}

/* A steel-beam border: a slim riveted strip with a light that slides along it. */
export function DecorBeam({ edge = "top", tone = "dark" }) {
  return <div className={wrap("beam", `decor--strip decor--${edge} decor--${tone}`)} aria-hidden="true" />;
}

/* Planned against actual progress: the S-curve a daily progress report is built around. */
export function DecorChart({ side = "right", tone = "dark" }) {
  return (
    <div className={wrap("chart", `decor--${side} decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 250 200" focusable="false">
        <path className="decor__grid" d="M20 170 H236 M20 130 H236 M20 90 H236 M20 50 H236" />
        <path d="M20 14 V170" />
        <path className="decor__plan" d="M20 170 C80 168 108 150 124 104 S196 36 236 30" />
        <path pathLength="1" className="decor__draw decor__actual" style={{ "--n": 0 }} d="M20 170 C70 168 104 156 120 120 S160 90 176 84" />
        <circle className="decor__accent decor__ping" cx="176" cy="84" r="4.5" />
        <circle className="decor__ring" cx="176" cy="84" r="9" />
        <text x="196" y="22">PLAN</text>
        <text x="132" y="74">ACTUAL</text>
      </svg>
    </div>
  );
}

/* A scaffold tower with a construction hoist climbing it. */
export function DecorHoist({ side = "left", tone = "dark" }) {
  const rungs = Array.from({ length: 10 }, (_, k) => 14 + k * 34);
  return (
    <div className={wrap("hoist", `decor--${side} decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 160 350" focusable="false">
        <line x1="44" y1="14" x2="44" y2="350" />
        <line x1="116" y1="14" x2="116" y2="350" />
        {rungs.map((y, k) => (
          <g key={y}>
            <line x1="44" y1={y} x2="116" y2={y} />
            {k < rungs.length - 1 && <path d={k % 2 ? `M44 ${y + 34} L116 ${y}` : `M44 ${y} L116 ${y + 34}`} />}
          </g>
        ))}
        <circle className="decor__accent decor__ping" cx="80" cy="6" r="4" />
        <g className="decor__car">
          <rect x="52" y="272" width="56" height="6" className="decor__accent" />
          <rect x="54" y="278" width="52" height="36" rx="3" />
          <rect x="62" y="285" width="36" height="13" rx="2" />
        </g>
      </svg>
    </div>
  );
}

/* A brick wall that is laid course by course along an edge. */
export function DecorBricks({ edge = "bottom", tone = "dark" }) {
  return (
    <div className={wrap("bricks", `decor--strip decor--${edge} decor--${tone}`)} data-inview aria-hidden="true">
      <svg width="100%" height="36" focusable="false">
        <defs>
          <pattern id="decor-bricks" width="72" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 .75 H72 M0 12.75 H72 M0 .75 V12 M36 .75 V12 M18 12.75 V24 M54 12.75 V24" />
          </pattern>
        </defs>
        <rect className="decor__wall" width="100%" height="36" fill="url(#decor-bricks)" />
      </svg>
    </div>
  );
}

/* A building that goes up as you scroll, one floor per stage of the Process section. */
export function DecorBuild({ side = "right", tone = "dark" }) {
  const FLOORS = 6, H = 44, GROUND = 352;
  return (
    <div className={wrap("build", `decor--${side} decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 240 370" focusable="false">
        <line x1="14" y1={GROUND} x2="226" y2={GROUND} />
        {Array.from({ length: FLOORS }, (_, i) => {
          const y = GROUND - H * (i + 1);
          return (
            <g key={i} className="decor__floor" style={{ "--i": i }}>
              <rect x="64" y={y} width="108" height={H} />
              {[0, 1, 2].map((k) => <rect key={k} x={76 + k * 30} y={y + 15} width="16" height="14" rx="1.5" className="decor__accent decor__window" />)}
              <text x="26" y={y + 27}>{`0${i + 1}`}</text>
              <path d={`M40 ${y + H / 2} H58`} />
            </g>
          );
        })}
        <g className="decor__floor decor__floor--top" style={{ "--i": FLOORS }}>
          <path d={`M60 ${GROUND - H * FLOORS} H176`} />
          <path d={`M118 ${GROUND - H * FLOORS} V${GROUND - H * FLOORS - 30}`} />
          <path d={`M118 ${GROUND - H * FLOORS - 30} l22 8 l-22 8`} className="decor__flag" />
        </g>
      </svg>
    </div>
  );
}

/* A skyline that rises out of the bottom edge, with a few windows lighting up. */
const TOWERS = [[10, 36, 46], [54, 30, 74], [92, 44, 58], [144, 28, 90], [180, 50, 66], [238, 34, 50], [280, 42, 80], [330, 30, 60], [368, 50, 72], [426, 34, 46], [468, 40, 86], [516, 46, 56]];
export function DecorSkyline({ edge = "bottom", tone = "dark" }) {
  const one = (copy) => (
    <svg key={copy} viewBox="0 0 570 100" focusable="false">
      <line x1="0" y1="99" x2="570" y2="99" />
      {TOWERS.map(([x, w, h], i) => (
        <g key={x} className="decor__tower" style={{ "--i": i + copy * 3 }}>
          <path d={`M${x} 99 V${99 - h} H${x + w} V99`} />
          <path d={`M${x + 6} ${99 - h + 10} h${w - 12} M${x + 6} ${99 - h + 20} h${w - 12}`} />
          {i % 3 === 0 && <rect x={x + w / 2 - 3} y={99 - h + 28} width="6" height="6" className="decor__accent decor__twinkle" style={{ "--t": (i + copy) * 0.7 }} />}
        </g>
      ))}
    </svg>
  );
  return <div className={wrap("skyline", `decor--strip decor--${edge} decor--${tone}`)} data-inview aria-hidden="true">{[0, 1, 2, 3].map(one)}</div>;
}

/* Modules sending their postings to one ledger: pulses run along the links into the hub. */
export function DecorNetwork({ side = "right", tone = "dark" }) {
  const nodes = [["DPR", 40, 36], ["PO", 28, 108], ["GRN", 44, 182], ["RA", 118, 214]];
  const hub = [190, 112];
  return (
    <div className={wrap("network", `decor--${side} decor--${tone}`)} data-inview aria-hidden="true">
      <svg viewBox="0 0 260 250" focusable="false">
        {nodes.map(([label, x, y], i) => (
          <g key={label}>
            <path className="decor__link" d={`M${x} ${y} L${hub[0]} ${hub[1]}`} />
            <path className="decor__pulse" style={{ "--p": i }} d={`M${x} ${y} L${hub[0]} ${hub[1]}`} />
            <circle cx={x} cy={y} r="13" />
            <text x={x} y={y + 4} textAnchor="middle">{label}</text>
          </g>
        ))}
        <circle className="decor__hubring" cx={hub[0]} cy={hub[1]} r="26" />
        <circle cx={hub[0]} cy={hub[1]} r="22" />
        <text x={hub[0]} y={hub[1] + 4} textAnchor="middle">LEDGER</text>
      </svg>
    </div>
  );
}
