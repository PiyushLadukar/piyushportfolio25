import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { FiArrowUpRight, FiAward, FiFileText, FiUsers, FiZap, FiBookOpen, FiGitCommit } from "react-icons/fi";
import { ABOUT, PROJECTS } from "@/constants/data";
import { DecryptText } from "@/components/DecryptText";

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  const display = Number.isInteger(value) ? Math.round(n).toString() : n.toFixed(1);
  return <span ref={ref}>{display}{suffix}</span>;
}

const paper = PROJECTS.find((p) => p.id === "anomax")?.extra;

export function About() {
  return (
    <section id="about" className="relative px-6 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          kicker="Origin"
          title={<>Engineer who <span className="text-gradient">ships</span>, not just studies.</>}
        />

        <div className="mt-12 grid auto-rows-[minmax(150px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Intro */}
          <Tile className="md:col-span-2 lg:row-span-2" delay={0}>
            <div className="flex h-full flex-col">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">The short version</span>
              <p className="mt-4 font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">
                I build at the intersection of <span className="text-primary">backend engineering</span>,{" "}
                <span className="text-primary">AI systems</span> and civic-tech, and I care about getting things into
                people's hands.
              </p>
              <ul className="mt-6 space-y-2.5">
                {ABOUT.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-aurora" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6" />
              <div className="flex items-center gap-3 border-t hairline pt-5 text-sm">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary text-primary"><FiBookOpen /></span>
                <div>
                  <div className="font-medium">B.Tech, Computer Science</div>
                  <div className="text-xs text-muted-foreground">Jhulelal Institute of Technology · CGPA 8.4</div>
                </div>
              </div>
            </div>
          </Tile>

          <Stat delay={0.05} icon={<FiGitCommit />} value={110} suffix="+" label="Production code changes" note="across 3 repos at Ivyhuts" />
          <Stat delay={0.1} icon={<FiZap />} value={7} suffix="+" label="AI & full-stack products" note="shipped and deployed" />
          <Stat delay={0.15} icon={<FiUsers />} value={12} suffix="+" label="Hackathons" note="2 as Event Head" />
          <Stat delay={0.2} icon={<FiAward />} value={2} suffix="" label="National gold medals" note="Karate, discipline beyond code" />

          {/* Research */}
          <Tile className="md:col-span-2" delay={0.1} dark>
            <div className="flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">Published research</span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
                  Anomax: AI anomaly detection for electricity consumption
                </h3>
                <p className="mt-2 text-sm text-white/65">International Journal of Visionary Research &amp; Analytics (IJVRA)</p>
              </div>
              {paper && (
                <a
                  href={paper.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-foreground transition-transform hover:-translate-y-0.5"
                >
                  <FiFileText /> Read paper <FiArrowUpRight />
                </a>
              )}
            </div>
          </Tile>

          {/* Leadership */}
          <Tile className="md:col-span-2" delay={0.15}>
            <div className="flex h-full flex-col justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Leadership</span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">President &amp; Chapter Lead</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Hack With India JIT · plus Secretary at Encypherist and 2 years leading at Rotaract
                </p>
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

function Tile({
  children,
  className = "",
  delay = 0,
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  dark?: boolean;
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`spotlight overflow-hidden rounded-3xl p-6 sm:p-7 ${
        dark
          ? "bg-[oklch(0.16_0.012_20)] text-white shadow-[0_20px_50px_-20px_oklch(0.2_0.05_20/0.55)] [background-image:radial-gradient(600px_circle_at_100%_0%,oklch(0.55_0.21_25/0.45),transparent_60%)]"
          : "glass"
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Stat({
  icon,
  value,
  suffix,
  label,
  note,
  delay,
}: {
  icon: ReactNode;
  value: number;
  suffix: string;
  label: string;
  note: string;
  delay: number;
}) {
  return (
    <Tile delay={delay}>
      <div className="flex h-full flex-col justify-between gap-5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary text-primary">{icon}</span>
        <div>
          <div className="font-display text-4xl font-bold tracking-tight">
            <Counter value={value} suffix={suffix} />
          </div>
          <div className="mt-1 text-sm font-medium">{label}</div>
          <div className="text-xs text-muted-foreground">{note}</div>
        </div>
      </div>
    </Tile>
  );
}

export function SectionHeading({
  kicker,
  title,
  index,
  align = "left",
}: {
  kicker: string;
  title: React.ReactNode;
  index?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        {index && <DecryptText text={`Chapter ${index}`} className="text-primary" />}
        <span aria-hidden className="relative flex h-px w-10 items-center">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
            className="h-px w-full origin-left bg-foreground/25"
          />
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, type: "spring", stiffness: 300 }}
            className="absolute -right-0.5 h-1.5 w-1.5 rounded-full bg-primary"
          />
        </span>
        <DecryptText text={kicker} duration={1100} />
      </motion.div>
      <motion.h2
        // the title wipes up from behind a mask, like a line of type being set
        initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 -25% 0)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="section-title font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl"
      >
        {title}
      </motion.h2>
    </div>
  );
}
