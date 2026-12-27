import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type MouseEvent } from "react";
import { TypeAnimation } from "react-type-animation";
import { FiArrowDown, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import { PROFILE, EXPERIENCE } from "@/constants/data";
import { MagneticButton } from "@/components/MagneticButton";
import { SpiderWeb } from "@/components/SpiderWeb";
import { Spider } from "@/components/SpiderDescent";
import { CornerWeb } from "@/components/CornerWeb";
import { Counter } from "./About";
import portrait from "@/assets/profile/piyush-portrait.webp";

const PROOF = [
  { value: 110, suffix: "+", label: "Production code changes" },
  { value: 7, suffix: "+", label: "Products shipped" },
  { value: 12, suffix: "+", label: "Hackathons" },
  { value: 25, suffix: "", label: "Open-source PRs merged" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // The typewriter re-renders text on a timer; only run it while the hero is on screen
  const inView = useInView(ref);
  const current = EXPERIENCE[0];
  // as the hero scrolls away, its content drifts up and fades: a parallax exit
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const exitOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section ref={ref} id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-6 pb-6 pt-28">
      {/* the web's hub sits above the portrait, which hangs from it */}
      <SpiderWeb
        cx={0.74}
        cy={0.04}
        className="absolute inset-0 -z-10 h-full w-full"
        style={{
          maskImage: "linear-gradient(to right, rgba(0,0,0,0.3), black 60%), linear-gradient(to bottom, black 70%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,0.3), black 60%), linear-gradient(to bottom, black 70%, transparent)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />

      <CornerWeb auto className="pointer-events-none absolute left-0 top-0 -z-10 h-28 w-28 -scale-x-100 opacity-60 sm:h-40 sm:w-40" />

      <motion.div style={{ y: exitY, opacity: exitOpacity, scale: exitScale }} className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 lg:grid-cols-[1.25fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border hairline bg-white/80 px-3 py-1.5 text-xs text-foreground/80 shadow-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to roles &amp; founding-team builds
            </span>
            {current.logo && (
              <a
                href={current.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border hairline bg-white/80 py-1 pl-1 pr-3 text-xs text-muted-foreground shadow-soft transition-colors hover:text-foreground"
              >
                <span className="flex h-6 items-center rounded-full border hairline bg-white px-2">
                  <img src={current.logo} alt="" className="h-3.5 w-auto" />
                </span>
                Now: FDE Intern at {current.company}
                <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </motion.div>

          <h1 className="mt-7 font-display text-[44px] font-bold leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-[80px]">
            <Line delay={0.2}>I build AI</Line>
            <Line delay={0.28}>products that</Line>
            <Line delay={0.36}>
              actually{" "}
              <span className="relative inline-block">
                <span className="serif-accent text-gradient pr-2 text-[1.1em]">ship.</span>
                <Scribble />
              </span>
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I'm <span className="font-medium text-foreground">Piyush Ladukar</span>, a Forward Deployed Engineer (FDE) &amp; AI engineer in India. I take
            products from idea to production: LLM agents, backend APIs and civic-tech platforms used by real people.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects" variant="primary">
              See selected work <FiArrowDown />
            </MagneticButton>
            <MagneticButton href={PROFILE.resume} target="_blank" variant="outline">
              <FiDownload /> Resume
            </MagneticButton>
            <div className="ml-1 flex items-center gap-1 text-muted-foreground">
              <IconLink href={PROFILE.socials.github} label="GitHub"><FiGithub /></IconLink>
              <IconLink href={PROFILE.socials.linkedin} label="LinkedIn"><FiLinkedin /></IconLink>
              <IconLink href={PROFILE.socials.email} label="Email"><FiMail /></IconLink>
            </div>
          </motion.div>
        </div>

        <HangingPortrait inView={inView} />
      </motion.div>

      {/* Proof + worked-with strip, all inside the first screen */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95, duration: 0.7, ease }}
        className="mx-auto mt-12 grid w-full max-w-6xl items-end gap-8 border-t hairline pt-7 lg:grid-cols-[0.8fr_1.4fr] lg:gap-12"
      >
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Worked with</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {EXPERIENCE.filter((e) => e.logo).map((e) => (
              <a
                key={e.company}
                href={e.url}
                target="_blank"
                rel="noreferrer"
                title={`${e.role} · ${e.company}`}
                className="flex h-11 min-w-11 max-w-[120px] items-center justify-center rounded-xl border hairline bg-white px-2.5 py-2 shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <img src={e.logo} alt={`${e.company} logo`} className="h-full w-auto max-w-full object-contain" />
              </a>
            ))}
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-y-5 sm:grid-cols-4">
          {PROOF.map((p, i) => (
            <div key={p.label} className={`pr-4 ${i > 0 ? "hairline sm:border-l sm:pl-5" : ""}`}>
              <dt className="font-display text-3xl font-bold tracking-tight">
                <Counter value={p.value} suffix={p.suffix} />
              </dt>
              <dd className="mt-1 text-xs leading-snug text-muted-foreground">{p.label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <ScrollCue />
    </section>
  );
}

/** Hand-drawn crimson underline that spins itself under "ship." */
function Scribble() {
  return (
    <svg aria-hidden viewBox="0 0 200 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-2 left-0 h-[0.28em] w-[92%] overflow-visible">
      <motion.path
        d="M3 15 C 45 4, 95 4, 140 10 S 190 16, 197 7"
        fill="none"
        stroke="oklch(0.55 0.21 25)"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.05, duration: 0.7, ease: "easeInOut" }}
      />
    </svg>
  );
}

/** The portrait hangs from the web on a silk thread and sways gently. */
function HangingPortrait({ inView }: { inView: boolean }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 140, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      // drops in on its thread
      initial={{ y: -140, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.25, type: "spring", stiffness: 70, damping: 11, mass: 1.1 }}
      className="group relative mx-auto w-full max-w-[330px] [perspective:1200px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="hero-sway relative">
        {/* silk thread up to the web's hub */}
        <div aria-hidden className="absolute bottom-full left-1/2 hidden h-[100vh] w-px -translate-x-1/2 lg:block bg-gradient-to-t from-foreground/45 via-foreground/25 to-transparent" />
        <div aria-hidden className="absolute -top-1.5 left-1/2 z-10 hidden h-3 w-3 lg:block -translate-x-1/2 rounded-full border-2 border-white bg-primary shadow-glow" />
        {/* a resident spider climbing up and down the card's thread */}
        <div aria-hidden className="absolute -top-[42px] left-1/2 z-20 hidden -translate-x-1/2 lg:block">
          <div className="animate-yoyo">
            <div className="scale-[0.8]"><Spider /></div>
          </div>
        </div>
        <SenseLines />

        {/* glow behind */}
        <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,_oklch(0.68_0.17_22/0.32),_transparent)] blur-2xl" />

        <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative overflow-hidden rounded-[30px] bg-primary/25 p-[2px] shadow-glow">
          {/* border beam: a bright arc of light circling the card's edge */}
          <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[180%] animate-beam bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,oklch(0.7_0.2_28)_300deg,white_330deg,oklch(0.55_0.21_25)_345deg,transparent_360deg)]" />
          <div className="relative overflow-hidden rounded-[28px] bg-card">
            <img src={portrait} alt="Piyush Ladukar, Forward Deployed Engineer (FDE) and AI engineer in India" fetchPriority="high" decoding="async" width={800} height={1000} className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-white/20 bg-black/35 p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-display text-base font-semibold text-white">{PROFILE.shortName}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/75">
                    <FiMapPin className="text-[10px]" /> India · Remote friendly
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-200">
                  Available
                </span>
              </div>
              <div className="mt-2.5 border-t border-white/15 pt-2.5 font-mono text-[11px] text-white/85">
                <span className="text-white/50">$ role --is </span>
                {inView ? (
                  <TypeAnimation
                    sequence={PROFILE.roles as (string | number)[]}
                    wrapper="span"
                    speed={45}
                    className="font-medium text-rose-200"
                    repeat={Infinity}
                    cursor={false}
                  />
                ) : (
                  <span className="font-medium text-rose-200">{PROFILE.roles[0]}</span>
                )}
                <span className="ml-0.5 inline-block h-3 w-[2px] translate-y-0.5 animate-pulse bg-rose-200" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/** Comic "sense" dashes that flare around the portrait on hover. */
function SenseLines() {
  const lines = [
    { left: "-9%", top: "16%", rot: -55 },
    { left: "-12%", top: "28%", rot: -75 },
    { left: "-10%", top: "40%", rot: -95 },
    { left: "105%", top: "16%", rot: 55 },
    { left: "108%", top: "28%", rot: 75 },
    { left: "106%", top: "40%", rot: 95 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
      {lines.map((l, i) => (
        <span key={i} className="absolute" style={{ left: l.left, top: l.top, transform: `rotate(${l.rot}deg)` }}>
          <span className="sense-line block h-5 w-[3px] rounded-full bg-primary" style={{ animationDelay: `${(i % 3) * 0.12}s` }} />
        </span>
      ))}
    </div>
  );
}

function ScrollCue() {
  return (
    <motion.a
      href="#about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="group mx-auto mt-6 hidden flex-col items-center gap-2 text-muted-foreground md:flex"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] transition-colors group-hover:text-primary">Begin the story</span>
      <span className="relative h-9 w-px overflow-hidden bg-foreground/10">
        <span className="absolute inset-x-0 top-0 h-1/2 animate-thread-drop bg-primary" />
      </span>
    </motion.a>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white hover:text-foreground hover:shadow-soft"
    >
      {children}
    </a>
  );
}

function Line({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ delay, duration: 0.9, ease }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}
