import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

/**
 * A small spider that lowers itself on a silk thread as the page scrolls:
 * the storyline's guide. It sways with scroll speed and rests at the bottom.
 */
export function SpiderDescent() {
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });
  // thread length in viewport height units (kept clear of the navbar and the bottom edge)
  const length = useTransform(progress, [0, 1], ["9vh", "82vh"]);
  const velocity = useVelocity(scrollY);
  const sway = useSpring(useTransform(velocity, [-3000, 0, 3000], [14, 0, -14]), { stiffness: 60, damping: 8 });

  return (
    <div aria-hidden className="pointer-events-none fixed right-5 top-0 z-[60] hidden lg:block xl:right-8">
      <motion.div style={{ rotate: sway, transformOrigin: "50% 0%" }} className="flex flex-col items-center">
        <motion.div style={{ height: length }} className="w-px bg-gradient-to-b from-transparent via-foreground/25 to-foreground/40" />
        <Spider />
      </motion.div>
    </div>
  );
}

export function Spider() {
  return (
    <svg width="34" height="38" viewBox="0 0 34 38" className="-mt-px drop-shadow-[0_4px_6px_rgba(0,0,0,0.18)]">
      <g className="spider-legs" stroke="oklch(0.17 0.02 20)" strokeWidth="1.4" fill="none" strokeLinecap="round">
        {/* left legs */}
        <path d="M14 13 Q7 8 3 2" />
        <path d="M13.5 15 Q6 13 1 10" />
        <path d="M13.5 17 Q6 19 1.5 25" />
        <path d="M14 19 Q8 25 5 33" />
        {/* right legs */}
        <path d="M20 13 Q27 8 31 2" />
        <path d="M20.5 15 Q28 13 33 10" />
        <path d="M20.5 17 Q28 19 32.5 25" />
        <path d="M20 19 Q26 25 29 33" />
      </g>
      {/* cephalothorax + abdomen */}
      <ellipse cx="17" cy="15.5" rx="4.2" ry="4" fill="oklch(0.17 0.02 20)" />
      <ellipse cx="17" cy="25" rx="6.3" ry="7.6" fill="oklch(0.17 0.02 20)" />
      {/* crimson diamond marking */}
      <path d="M17 20.5 L19.6 25 L17 29.5 L14.4 25 Z" fill="oklch(0.55 0.21 25)" />
      <circle cx="15.6" cy="13.6" r="0.9" fill="white" />
      <circle cx="18.4" cy="13.6" r="0.9" fill="white" />
    </svg>
  );
}
