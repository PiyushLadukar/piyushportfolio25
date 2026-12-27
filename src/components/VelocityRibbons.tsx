import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { useRef } from "react";

const WORDS = ["Design", "Build", "Ship", "Iterate", "Scale", "Repeat"];

/**
 * Two crossing ribbons of kinetic type. They drift on their own and speed up,
 * or reverse, with the visitor's scroll velocity.
 * Pattern after Magic UI's "scroll-based velocity" (github.com/magicuidesign/magicui).
 */
export function VelocityRibbons() {
  return (
    <div aria-hidden className="relative h-[210px] overflow-hidden sm:h-[280px]">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[4deg]">
        <Ribbon baseVelocity={-2.2} tone="crimson" />
      </div>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg]">
        <Ribbon baseVelocity={1.8} tone="ink" />
      </div>
    </div>
  );
}

function Ribbon({ baseVelocity, tone }: { baseVelocity: number; tone: "crimson" | "ink" }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    base.set(base.get() + move);
  });

  const items = [...WORDS, ...WORDS, ...WORDS, ...WORDS];
  const crimson = tone === "crimson";

  return (
    <div
      className={`overflow-hidden py-3 shadow-[0_18px_40px_-18px_oklch(0.3_0.08_25/0.5)] ${
        crimson ? "bg-primary text-white" : "bg-foreground text-background"
      }`}
    >
      <motion.div style={{ x }} className="flex w-max items-center whitespace-nowrap">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {items.map((w, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span
                  className={`px-6 font-display text-3xl font-bold uppercase tracking-tight sm:text-5xl ${
                    i % 2 === 1 ? "serif-accent normal-case" : ""
                  }`}
                >
                  {w}
                </span>
                <WebGlyph className={crimson ? "text-white/80" : "text-primary"} />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/** Tiny orb-web mark used as the ribbon separator. */
function WebGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 sm:h-8 sm:w-8 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2">
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1="12" y1="12" x2={12 + Math.cos((a * Math.PI) / 180) * 11} y2={12 + Math.sin((a * Math.PI) / 180) * 11} />
      ))}
      {[0, 45, 90, 135].map((a) => (
        <line key={`b${a}`} x1="12" y1="12" x2={12 - Math.cos((a * Math.PI) / 180) * 11} y2={12 - Math.sin((a * Math.PI) / 180) * 11} />
      ))}
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}
