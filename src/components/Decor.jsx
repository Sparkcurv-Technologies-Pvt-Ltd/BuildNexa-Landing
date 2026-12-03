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
  return <div className={wrap("beam", `decor--${edge} decor--${tone}`)} aria-hidden="true" />;
}
