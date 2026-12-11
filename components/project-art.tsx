import { cn } from "@/lib/utils";

const f = (n: number) => n.toFixed(1);

function Rings() {
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx="310" cy="110" r={18 + i * 22} opacity={0.75 - i * 0.07} />
      ))}
    </>
  );
}

function Dots() {
  const dots = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 18; col++) {
      const x = 14 + col * 22;
      const y = 14 + row * 22;
      const d = Math.hypot(x - 300, y - 60) / 260;
      dots.push(
        <circle key={`${row}-${col}`} cx={x} cy={y} r={f(Math.max(0.6, 2.6 - d * 2.4))} fill="currentColor" stroke="none" opacity={f(Math.max(0.12, 1 - d))} />
      );
    }
  }
  return <>{dots}</>;
}

function Waves() {
  return (
    <>
      {Array.from({ length: 7 }, (_, i) => {
        let d = "";
        for (let x = 0; x <= 400; x += 8) {
          const y = 40 + i * 20 + Math.sin(x * 0.022 + i * 0.7) * (10 + i * 2.5);
          d += `${x === 0 ? "M" : "L"}${x} ${f(y)} `;
        }
        return <path key={i} d={d} opacity={f(0.25 + i * 0.09)} />;
      })}
    </>
  );
}

function Orbits() {
  return (
    <>
      {[0, 30, 60, 90, 120, 150].map((angle, i) => (
        <ellipse key={angle} cx="290" cy="100" rx="150" ry="48" transform={`rotate(${angle} 290 100)`} opacity={0.3 + i * 0.07} />
      ))}
      <circle cx="290" cy="100" r="5" fill="currentColor" stroke="none" />
    </>
  );
}

function Bars() {
  return (
    <>
      {Array.from({ length: 26 }, (_, i) => {
        const h = 30 + Math.abs(Math.sin(i * 0.55) * 90) + (i % 3) * 8;
        return <rect key={i} x={12 + i * 15} y={f(190 - h)} width="6" height={f(h)} rx="3" fill="currentColor" stroke="none" opacity={f(0.18 + (i / 26) * 0.6)} />;
      })}
    </>
  );
}

const variants = [Rings, Waves, Dots, Orbits, Bars];

/** Generated cover art for a project card; the pattern is picked from the seed. */
export function ProjectArt({ seed, className }: { seed: number; className?: string }) {
  const Pattern = variants[seed % variants.length];

  return (
    <div aria-hidden className={cn("relative overflow-hidden bg-surface-2", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_80%_0%,rgb(var(--glow)/0.18),transparent_60%)]" />
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="absolute inset-0 h-full w-full text-primary opacity-60 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
      >
        <Pattern />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
    </div>
  );
}
