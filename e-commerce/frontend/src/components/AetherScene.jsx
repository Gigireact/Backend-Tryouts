import { useMemo } from "react";

// Trefoil knot, drawn flat as an SVG path.
function knotPath(scale = 46, steps = 360) {
  const pts = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const x = Math.sin(t) + 2 * Math.sin(2 * t);
    const y = Math.cos(t) - 2 * Math.cos(2 * t);
    pts.push(`${i === 0 ? "M" : "L"}${(x * scale).toFixed(2)} ${(y * scale).toFixed(2)}`);
  }
  return `${pts.join(" ")} Z`;
}

// Flat polygon ring with spokes, standing in for the old wireframe shape.
function wireRing(radius, sides, rotation = -Math.PI / 2) {
  return Array.from({ length: sides }, (_, i) => {
    const a = rotation + (i / sides) * Math.PI * 2;
    return [Math.cos(a) * radius, Math.sin(a) * radius];
  });
}

export default function AetherScene() {
  const knot = useMemo(() => knotPath(), []);
  const outer = useMemo(() => wireRing(190, 10), []);
  const inner = useMemo(() => wireRing(150, 10, -Math.PI / 2 + Math.PI / 10), []);
  const toPoints = (ring) => ring.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

  return (
    <svg
      className="scene"
      viewBox="-250 -250 500 500"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Gold knot inside a wireframe ring"
    >
      <defs>
        <radialGradient id="aether-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e4c27a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e4c27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aether-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6e2b0" />
          <stop offset="50%" stopColor="#e4c27a" />
          <stop offset="100%" stopColor="#8a6a2b" />
        </linearGradient>
      </defs>

      <circle r="240" fill="url(#aether-glow)" />

      <g className="scene-ring">
        <polygon points={toPoints(outer)} fill="none" stroke="#8ec9d6" strokeOpacity="0.32" />
        <polygon points={toPoints(inner)} fill="none" stroke="#8ec9d6" strokeOpacity="0.22" />
        {outer.map(([x, y], i) => (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={inner[i][0]}
            y2={inner[i][1]}
            stroke="#8ec9d6"
            strokeOpacity="0.22"
          />
        ))}
      </g>

      <g className="scene-knot">
        <path d={knot} fill="none" stroke="#6d5424" strokeWidth="30" strokeLinejoin="round" />
        <path d={knot} fill="none" stroke="url(#aether-gold)" strokeWidth="24" strokeLinejoin="round" />
        <path
          d={knot}
          fill="none"
          stroke="#fff6dc"
          strokeOpacity="0.55"
          strokeWidth="3"
          strokeLinejoin="round"
          transform="translate(-4 -4)"
        />
      </g>
    </svg>
  );
}
