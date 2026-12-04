// Topographic contour lines, generated once at build time.
// Deterministic so server and client markup always match.

function ring(cx, cy, r, seed, squash) {
  const n = 72;
  const pts = [];
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * Math.PI * 2;
    const wobble =
      Math.sin(3 * a + seed) * 0.09 +
      Math.sin(5 * a + seed * 1.7) * 0.05 +
      Math.sin(2 * a + seed * 0.6) * 0.07;
    const rr = r * (1 + wobble);
    pts.push([cx + rr * Math.cos(a), cy + rr * squash * Math.sin(a)]);
  }
  let d = "";
  for (let i = 0; i < n; i += 1) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    const mx = ((p[0] + q[0]) / 2).toFixed(1);
    const my = ((p[1] + q[1]) / 2).toFixed(1);
    d += i === 0 ? `M${mx} ${my}` : ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mx} ${my}`;
  }
  const p = pts[0];
  const q = pts[1];
  d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}Z`;
  return d;
}

function hill(cx, cy, count, step, seed, squash = 0.72) {
  return Array.from({ length: count }, (_, i) =>
    ring(cx, cy, 30 + i * step, seed + i * 0.35, squash)
  );
}

const HILLS = [
  ...hill(180, 160, 9, 34, 1.2),
  ...hill(1080, 120, 8, 38, 4.1, 0.6),
  ...hill(760, 520, 6, 40, 2.7, 0.5),
];

export default function Contours({ className = "", stroke = "currentColor" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth="1"
      vectorEffect="non-scaling-stroke"
    >
      {HILLS.map((d, i) => (
        <path key={i} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
