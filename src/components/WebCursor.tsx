import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const TARGETS = "a, button, [role='button'], input, textarea, select, label";

/**
 * A crimson reticle that trails the pointer and locks onto links and buttons.
 * It sits on top of the native cursor (which stays visible), only on mouse devices.
 * Pattern after React Bits' "target cursor" (github.com/DavidHDev/react-bits).
 */
export function WebCursor() {
  const [enabled, setEnabled] = useState(false);
  const [locked, setLocked] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 380, damping: 30, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setLocked(!!(e.target as Element | null)?.closest?.(TARGETS));
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    const onLeave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = locked ? 46 : 30;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[95]"
      style={{ x: rx, y: ry }}
    >
      <motion.div
        animate={{ width: size, height: size, rotate: locked ? 45 : 0, scale: down ? 0.8 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="relative -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/70"
      >
        {/* crosshair ticks */}
        {[0, 90, 180, 270].map((a) => (
          <span
            key={a}
            className="absolute left-1/2 top-1/2 h-[2px] bg-primary transition-all duration-300"
            style={{
              width: locked ? 9 : 5,
              transform: `translate(-50%, -50%) rotate(${a}deg) translateX(${size / 2 + (locked ? 3 : 1)}px)`,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
