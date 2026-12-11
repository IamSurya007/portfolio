"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

interface CountUpProps {
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

/** Counts to its value the first time it scrolls into view. */
export function CountUp({ to, from = 0, prefix = "", suffix = "", duration = 1.8 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, from, to, duration]);

  return (
    <span className="tabular-nums">
      {prefix}
      <span ref={ref}>{to}</span>
      {suffix}
    </span>
  );
}
