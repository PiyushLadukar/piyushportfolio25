import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { NAV, PROFILE } from "@/constants/data";
import { MagneticButton } from "./MagneticButton";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  const [active, setActive] = useState<string | null>(null);

  // scroll-spy: the last section whose top has passed the middle of the
  // viewport is "active". Sections are looked up on every check because the
  // lazily loaded ones replace their skeletons after mount.
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let found: string | null = null;
      for (const n of NAV) {
        const el = document.querySelector(n.href);
        if (el && el.getBoundingClientRect().top <= mid) found = n.href;
      }
      setActive(window.scrollY < 200 ? null : found);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gradient-aurora"
      />
      <header
        className={`fixed inset-x-0 top-2 z-[70] mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-300 ${
          scrolled ? "glass-strong shadow-soft" : "bg-transparent"
        }`}
      >
        <a href="#home" className="group flex items-center gap-2 pl-2">
          <span className="relative h-8 w-8 overflow-hidden rounded-full bg-gradient-aurora p-[2px] shadow-glow">
            <img src={PROFILE.avatar} alt="" aria-hidden className="h-full w-full rounded-full object-cover object-top" />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
            {PROFILE.shortName}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => {
            const on = active === n.href;
            return (
              <a
                key={n.href}
                href={n.href}
                aria-current={on ? "location" : undefined}
                className={`relative isolate rounded-full px-3 py-1.5 text-sm transition-colors hover:text-foreground ${on ? "text-foreground" : "text-muted-foreground"}`}
              >
                {on && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-secondary"
                  >
                    <span className="absolute -bottom-[3px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
                  </motion.span>
                )}
                {n.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <MagneticButton href={PROFILE.resume} target="_blank" variant="primary" className="!py-2 !px-5 !text-xs">
            Resume
          </MagneticButton>
        </div>

        <button
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-full glass md:hidden"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-3 top-[68px] z-[69] rounded-2xl glass-strong p-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm hover:bg-secondary"
              >
                {n.label}
              </a>
            ))}
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-xl bg-gradient-aurora px-4 py-3 text-center text-sm font-medium text-white shadow-glow"
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
