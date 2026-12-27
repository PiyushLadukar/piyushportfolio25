import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type Shot = { id: number; x: number; y: number; fromX: number; fromY: number };

const INTERACTIVE = "a, button, input, textarea, select, label, canvas, [role='button']";

/** Click empty space to shoot a silk line from the nearest top corner, ending in a small web splat. */
export function WebShooter() {
  const [shots, setShots] = useState<Shot[]>([]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let id = 0;
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest(INTERACTIVE)) return;
      if (window.getSelection()?.toString()) return; // don't fight text selection
      const fromX = e.clientX < window.innerWidth / 2 ? 0 : window.innerWidth;
      const shot = { id: ++id, x: e.clientX, y: e.clientY, fromX, fromY: 0 };
      setShots((s) => [...s.slice(-3), shot]);
      window.setTimeout(() => setShots((s) => s.filter((x) => x.id !== shot.id)), 1400);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return (
    <svg aria-hidden className="pointer-events-none fixed inset-0 z-[85] h-full w-full">
      <AnimatePresence>
        {shots.map((s) => (
          <motion.g key={s.id} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <motion.line
              x1={s.fromX}
              y1={s.fromY}
              x2={s.x}
              y2={s.y}
              stroke="oklch(0.25 0.03 20 / 0.7)"
              strokeWidth={1.4}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
            />
            <g transform={`translate(${s.x} ${s.y})`}>
              {/* splat is drawn around (0,0), so it scales out from the impact point */}
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.14, type: "spring", stiffness: 420, damping: 16 }}
              >
                <Splat x={0} y={0} />
              </motion.g>
            </g>
          </motion.g>
        ))}
      </AnimatePresence>
    </svg>
  );
}

function Splat({ x, y }: { x: number; y: number }) {
  const spokes = 8;
  const rings = [7, 13, 19];
  const pt = (k: number, r: number) => {
    const a = (k / spokes) * Math.PI * 2 + 0.2;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r] as const;
  };
  return (
    <g fill="none" strokeLinecap="round">
      {Array.from({ length: spokes }, (_, k) => {
        const [ex, ey] = pt(k, 24);
        return <line key={k} x1={x} y1={y} x2={ex} y2={ey} stroke="oklch(0.25 0.03 20 / 0.6)" strokeWidth={0.9} />;
      })}
      {rings.map((r) => {
        let d = "";
        for (let k = 0; k <= spokes; k++) {
          const [px, py] = pt(k % spokes, r);
          if (k === 0) d = `M${px} ${py}`;
          else {
            const [ax, ay] = pt(k - 1, r);
            const mx = (ax + px) / 2 + (x - (ax + px) / 2) * 0.18;
            const my = (ay + py) / 2 + (y - (ay + py) / 2) * 0.18;
            d += ` Q${mx} ${my} ${px} ${py}`;
          }
        }
        return <path key={r} d={d} stroke="oklch(0.55 0.21 25 / 0.75)" strokeWidth={0.9} />;
      })}
      <circle cx={x} cy={y} r={2.2} fill="oklch(0.55 0.21 25)" />
    </g>
  );
}
