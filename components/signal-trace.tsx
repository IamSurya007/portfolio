/** Decorative brain-signal style trace with a pulse travelling along it. */
function buildPath() {
  const points: string[] = [];
  for (let x = 0; x <= 600; x += 4) {
    const burst = Math.exp(-Math.pow((x % 200) - 100, 2) / 900);
    const y =
      40 +
      Math.sin(x * 0.045) * 6 +
      Math.sin(x * 0.13 + 1) * 5 +
      Math.sin(x * 0.37 + 2) * (3 + burst * 16);
    points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

const PATH = buildPath();

export function SignalTrace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 80" fill="none" preserveAspectRatio="none" aria-hidden className={className}>
      <path d={PATH} stroke="currentColor" strokeWidth="1" opacity="0.22" vectorEffect="non-scaling-stroke" />
      <path
        d={PATH}
        pathLength={1}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="trace-pulse"
      />
    </svg>
  );
}
