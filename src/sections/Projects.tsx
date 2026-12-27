import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, type MouseEvent } from "react";
import { FiExternalLink, FiGithub, FiX, FiFileText, FiArrowUpRight } from "react-icons/fi";
import { PROJECTS, type Project } from "@/constants/data";
import { SectionHeading } from "./About";
import { getTechIcon } from "@/constants/techIcons";
import { Spider } from "@/components/SpiderDescent";
import { SmartImg } from "@/components/Skeletons";
import { CornerWeb } from "@/components/CornerWeb";

// strongest work first, the rest in their original order
const ORDERED = [...PROJECTS.filter((p) => p.highlight), ...PROJECTS.filter((p) => !p.highlight)];

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative px-6 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="02"
            kicker="The work"
            title={<>Products, not <span className="text-gradient">tutorials.</span></>}
          />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Civic-tech platforms, AI systems and full-stack products. Shipped, deployed, and used by real people.
          </p>
        </div>

        <div className="mt-12 grid gap-5 [perspective:1400px] sm:grid-cols-2 lg:grid-cols-3">
          {ORDERED.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} onOpen={() => setOpen(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && <ProjectModal p={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 160, damping: 18 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (i % 3) * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="spotlight group relative flex flex-col rounded-[26px] border hairline bg-white p-2 shadow-soft transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_oklch(0.45_0.15_25/0.45)]"
    >
      <CornerWeb className="absolute -right-px -top-px z-20 h-20 w-20" />
      {/* a spider rappels down from the corner web on hover */}
      <div aria-hidden className="hover-drop pointer-events-none absolute right-7 top-0 z-30 hidden flex-col items-center sm:flex">
        <div className="hover-drop-thread w-px bg-foreground/70 shadow-[0_0_0_1px_rgb(255_255_255/0.6)]" />
        <div className="hover-drop-spider scale-75 [filter:drop-shadow(0_0_2px_white)_drop-shadow(0_0_6px_rgb(255_255_255/0.9))]">
          <Spider />
        </div>
      </div>

      <button
        onClick={onOpen}
        aria-label={`Open ${p.name} case study`}
        className="relative block overflow-hidden rounded-[20px] bg-secondary text-left"
        style={{ transform: "translateZ(30px)" }}
      >
        <SmartImg
          src={p.image}
          alt={`${p.name}: ${p.tagline}`}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top group-hover:scale-[1.05]"
        />
        <span className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-foreground text-background opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <FiArrowUpRight />
        </span>
      </button>

      <div className="flex flex-1 flex-col px-4 pb-3 pt-5" style={{ transform: "translateZ(20px)" }}>
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Issue #{String(i + 1).padStart(2, "0")}</span>
          {p.live ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
            </span>
          ) : p.status ? (
            <span className="text-primary">{p.status}</span>
          ) : (
            <span>Open source</span>
          )}
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{p.tagline}</p>

        <div className="h-5" />
        <div className="mt-auto flex items-center justify-between gap-3 border-t hairline pt-4">
          <div className="flex min-w-0 items-center gap-2.5">
            {p.tech.slice(0, 4).map((t) => {
              const { Icon, color } = getTechIcon(t);
              return <Icon key={t} title={t} style={{ color }} className="shrink-0 text-[15px]" />;
            })}
            {p.tech.length > 4 && <span className="text-[11px] text-muted-foreground">+{p.tech.length - 4}</span>}
          </div>
          <div className="flex shrink-0 gap-1">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.name} live site`}
                className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <FiExternalLink className="text-sm" />
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} on GitHub`}
                className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <FiGithub className="text-sm" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: "spring", damping: 22, stiffness: 220 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl glass-strong shadow-glow"
      >
        <button onClick={onClose} aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-background/80 backdrop-blur">
          <FiX />
        </button>
        <div className="aspect-[16/9] overflow-hidden">
          <img src={p.image} alt={p.name} className="h-full w-full object-cover object-top" />
        </div>
        <div className="p-7">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">{p.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
          <p className="mt-5 leading-relaxed text-foreground/90">{p.long}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.tech.map((t) => {
              const { Icon, color } = getTechIcon(t);
              return (
                <span key={t} className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-background/60 px-2.5 py-1 text-[11px] text-foreground/80">
                  <Icon style={{ color }} /> {t}
                </span>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-aurora px-4 py-2 text-xs font-medium text-white shadow-glow">
                <FiExternalLink /> Live Preview
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-xs font-medium">
                <FiGithub /> GitHub
              </a>
            )}
            {p.extra && (
              <a href={p.extra.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-xs font-medium">
                <FiFileText /> {p.extra.label}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
