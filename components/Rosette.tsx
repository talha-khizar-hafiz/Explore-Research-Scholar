// Islamic geometric rosette: interlaced eight-point stars (khatam) inside concentric rings.
// Pure SVG, coloured with CSS variables; `spin` slowly rotates the outer star layer.

const C = 100;
const star = (r: number, inner: number, rot = 0) => {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = ((i * 22.5 + rot - 90) * Math.PI) / 180;
    const rr = i % 2 === 0 ? r : inner;
    pts.push(`${(C + rr * Math.cos(a)).toFixed(2)},${(C + rr * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
};
const square = (r: number, rot: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 4; i++) {
    const a = ((i * 90 + rot) * Math.PI) / 180;
    pts.push(`${(C + r * Math.cos(a)).toFixed(2)},${(C + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
};

export default function Rosette({ className = "", spin = false, label }: { className?: string; spin?: boolean; label?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`rosette ${spin ? "spin" : ""} ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <circle cx={C} cy={C} r="97" className="ro-ring" />
      <circle cx={C} cy={C} r="91" className="ro-ring thin" />
      <g className="ro-outer">
        <polygon points={square(84, 0)} className="ro-line" />
        <polygon points={square(84, 45)} className="ro-line" />
        {Array.from({ length: 16 }).map((_, i) => {
          const a = ((i * 22.5 - 90) * Math.PI) / 180;
          return <circle key={i} cx={(C + 91 * Math.cos(a)).toFixed(2)} cy={(C + 91 * Math.sin(a)).toFixed(2)} r="2.2" className="ro-dot" />;
        })}
      </g>
      <polygon points={star(62, 47, 11.25)} className="ro-fill" />
      <polygon points={star(62, 47, 11.25)} className="ro-line" />
      <polygon points={square(44, 22.5)} className="ro-line soft" />
      <polygon points={square(44, 67.5)} className="ro-line soft" />
      <polygon points={star(30, 22)} className="ro-inner" />
      <circle cx={C} cy={C} r="9" className="ro-core" />
    </svg>
  );
}
