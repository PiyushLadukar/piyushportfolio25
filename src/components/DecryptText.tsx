import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+/<>";

/**
 * Text that decodes itself from scrambled glyphs, left to right, when it enters the viewport.
 * Pattern after React Bits' "decrypted text" (github.com/DavidHDev/react-bits).
 */
export function DecryptText({ text, className = "", duration = 900 }: { text: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const revealed = Math.floor(p * text.length);
      setOut(
        text
          .split("")
          .map((c, i) => (i < revealed || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(""),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, duration]);

  // the real text stays available to screen readers while the visual scrambles
  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{out}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
