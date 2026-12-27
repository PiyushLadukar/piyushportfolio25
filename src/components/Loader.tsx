import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Spider } from "./SpiderDescent";
import { PROFILE } from "@/constants/data";

const SPOKES = 12;
const RINGS = [14, 26, 38, 50, 62];
const DURATION = 3000; // ms the counter takes to reach 100

/** Orb-web geometry around (80,80), built once. */
const spokes = Array.from({ length: SPOKES }, (_, k) => {
  const a = (k / SPOKES) * Math.PI * 2;
  return `M80 80 L${(80 + Math.cos(a) * 72).toFixed(1)} ${(80 + Math.sin(a) * 72).toFixed(1)}`;
});
const rings = RINGS.map((r) => {
  let d = "";
  for (let k = 0; k <= SPOKES; k++) {
    const a = (k / SPOKES) * Math.PI * 2;
    const x = 80 + Math.cos(a) * r;
    const y = 80 + Math.sin(a) * r;
    if (k === 0) d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    else {
      // sag each span toward the hub, like real silk under tension
      const pa = ((k - 0.5) / SPOKES) * Math.PI * 2;
      const cr = r * 0.9;
      d += ` Q${(80 + Math.cos(pa) * cr).toFixed(1)} ${(80 + Math.sin(pa) * cr).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return d;
});
/** dew drops sitting where the outer rings cross a few spokes */
const dew = [1, 4, 7, 10].map((k, i) => {
  const a = (k / SPOKES) * Math.PI * 2;
  const r = RINGS[2 + (i % 3)];
  return { x: 80 + Math.cos(a) * r, y: 80 + Math.sin(a) * r, d: 2.3 + i * 0.15 };
});

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPct(100);
      const t = setTimeout(() => setDone(true), 300);
      return () => clearTimeout(t);
    }
    let raf = 0;
    let t: ReturnType<typeof setTimeout>;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setPct(Math.round(easeInOut(p) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else t = setTimeout(() => setDone(true), 600);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);

  const complete = pct >= 100;
  const letters = PROFILE.shortName.split("");

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          // the spider reels the whole curtain up on its thread
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background"
          aria-label="Loading"
          role="status"
        >
          <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
          {/* crimson silk hem along the curtain's bottom edge */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-aurora" />

          {/* corner labels */}
          <div className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:left-10 sm:top-8">
            Chapter 00 <span className="text-primary">·</span> Origin
          </div>
          <div className="absolute right-6 top-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:right-10 sm:top-8">
            Portfolio · {new Date().getFullYear()}
          </div>

          <div className="relative flex flex-col items-center">
            <div className="relative h-44 w-44">
              {/* soft crimson bloom once the web is finished */}
              <motion.div
                aria-hidden
                className="absolute inset-6 rounded-full bg-primary/20 blur-2xl"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: complete ? 1 : 0.25, scale: complete ? 1.1 : 0.8 }}
                transition={{ duration: 0.6 }}
              />
              <motion.svg
                viewBox="0 0 160 160"
                className="relative h-full w-full"
                fill="none"
                initial={{ rotate: -30, scale: 0.9 }}
                animate={{ rotate: 0, scale: complete ? 1.04 : 1 }}
                transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <g stroke="oklch(0.25 0.03 20 / 0.45)" strokeWidth="0.6">
                  {spokes.map((d, i) => (
                    <motion.path
                      key={i}
                      d={d}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.3 + i * 0.05, duration: 0.6, ease: "easeOut" }}
                    />
                  ))}
                </g>
                <g stroke="oklch(0.55 0.21 25 / 0.8)" strokeWidth="0.8">
                  {rings.map((d, i) => (
                    <motion.path
                      key={i}
                      d={d}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.9 + i * 0.32, duration: 0.8, ease: "easeInOut" }}
                    />
                  ))}
                </g>
                {dew.map((p, i) => (
                  <motion.circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={1.6}
                    fill="white"
                    stroke="oklch(0.55 0.21 25 / 0.6)"
                    strokeWidth={0.5}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0.7], scale: [0, 1.4, 1] }}
                    transition={{ delay: p.d, duration: 0.6 }}
                  />
                ))}
              </motion.svg>

              {/* the spider drops on its silk to the hub */}
              <motion.div
                className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center"
                initial={{ y: -140 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 70, damping: 8 }}
              >
                <div className="h-[71px] w-px bg-foreground/40" />
                <Spider />
              </motion.div>
            </div>

            {/* name rises letter by letter */}
            <p className="mt-6 flex overflow-hidden font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl" aria-label={PROFILE.shortName}>
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 1 + i * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block whitespace-pre"
                >
                  {ch}
                </motion.span>
              ))}
            </p>

            {/* silk progress line + counter */}
            <div className="mt-5 w-56">
              <div className="relative h-px w-full bg-foreground/10">
                <div className="absolute inset-y-0 left-0 bg-primary" style={{ width: `${pct}%` }} />
                <span
                  className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_8px_oklch(0.55_0.21_25/0.8)]"
                  style={{ left: `${pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span>{complete ? "Web spun" : "Spinning the web"}</span>
                <span className="tabular-nums text-foreground">{String(pct).padStart(3, "0")}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
