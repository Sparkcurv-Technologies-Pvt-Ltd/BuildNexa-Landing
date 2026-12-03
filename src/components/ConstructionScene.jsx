// Decorative scene for the thank-you page: a tower crane lowers four floors one after another, then
// the windows light up and a flag goes on the roof. Plain SVG; the motion is CSS in styles.css
// (".cscene"), plays once when the page opens, and is shown finished for visitors who prefer reduced motion.
const GROUND = 210;
const FLOOR_H = 28;
const FLOORS = 4;
const LEFT = 190;
const W = 110;
const CX = LEFT + W / 2;
const HOOK_START = 62; // top of a floor while it still hangs under the jib
const ROOF = GROUND - FLOOR_H * FLOORS - 5;

// Zig-zag bracing between the two sides of the crane mast.
const mastBracing = Array.from({ length: 11 }, (_, k) => `${k % 2 ? 110 : 124},${40 + k * 16}`).join(" ");

export default function ConstructionScene() {
  return (
    <svg className="cscene" viewBox="0 0 400 226" aria-hidden="true" focusable="false">
      <defs>
        {/* The hoist cable is drawn long and cut off below the jib, so it always seems to hang from it. */}
        <clipPath id="cscene-clip"><rect x="0" y="42" width="400" height="190" /></clipPath>
      </defs>

      <line className="cscene__line" x1="20" y1={GROUND} x2="385" y2={GROUND} />

      <g clipPath="url(#cscene-clip)">
        {Array.from({ length: FLOORS }, (_, i) => {
          const top = GROUND - FLOOR_H * (i + 1);
          return (
            <g key={i} className="cscene__floor" style={{ "--from": `${HOOK_START - top}px`, "--d": `${0.3 + i * 0.8}s` }}>
              <g className="cscene__rig">
                <line x1={CX} y1={top - 300} x2={CX} y2={top - 16} />
                <polyline points={`${LEFT + 12},${top} ${CX},${top - 16} ${LEFT + W - 12},${top}`} />
                <circle cx={CX} cy={top - 16} r="3.5" />
              </g>
              <rect className="cscene__body" x={LEFT} y={top} width={W} height={FLOOR_H} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} className="cscene__win" style={{ "--w": i * 4 + k }} x={LEFT + 12 + k * 24} y={top + 9} width="14" height="11" rx="1.5" />
              ))}
              {i === FLOORS - 1 && <rect className="cscene__roof" x={LEFT - 4} y={top - 5} width={W + 8} height="5" />}
            </g>
          );
        })}
        <g className="cscene__flag">
          <line className="cscene__line" x1={CX + 40} y1={ROOF} x2={CX + 40} y2={ROOF - 26} />
          <polygon className="cscene__roof" points={`${CX + 40},${ROOF - 26} ${CX + 58},${ROOF - 19} ${CX + 40},${ROOF - 12}`} />
        </g>
      </g>

      {/* tower crane */}
      <g className="cscene__crane">
        <rect className="cscene__roof" x="100" y="205" width="32" height="6" />
        <line x1="110" y1="40" x2="110" y2="205" />
        <line x1="124" y1="40" x2="124" y2="205" />
        <polyline points={mastBracing} />
        <line className="cscene__jib" x1="76" y1="40" x2="312" y2="40" />
        <path d="M117 18 L76 40 M117 18 L312 40" />
        <rect className="cscene__roof" x="80" y="44" width="18" height="14" />
        <rect x="127" y="42" width="12" height="10" rx="1.5" />
        <rect className="cscene__trolley" x={CX - 6} y="38" width="12" height="7" rx="1.5" />
      </g>
    </svg>
  );
}
