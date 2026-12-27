import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { EXPERIENCE, type ExperienceEntry } from "@/constants/data";
import { Counter, SectionHeading } from "./About";

function ExperienceMetrics({ metrics }: { metrics: NonNullable<ExperienceEntry["metrics"]> }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-border lg:grid-cols-4">
      {metrics.map((m) => (
        <div key={m.label} className="bg-white p-4">
          <div className="font-display text-3xl font-bold tracking-tight">
            <Counter value={m.value} suffix={m.suffix} />
          </div>
          <div className="mt-0.5 text-xs text-muted-foreground">{m.label}</div>
        </div>
      ))}
    </div>
  );
}

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const spun = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 });
  return (
    <section id="experience" className="relative px-6 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" kicker="The journey" title={<>Where I've <span className="text-gradient">shipped.</span></>} />

        <div ref={listRef} className="relative mt-14 border-t hairline">
          {/* silk thread connecting each chapter of the journey, spun as you scroll */}
          <div aria-hidden className="pointer-events-none absolute bottom-16 left-[27px] top-[68px] w-[2px]">
            <div className="absolute inset-0 rounded-full bg-foreground/[0.07]" />
            <motion.div
              style={{ scaleY: spun }}
              className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-primary via-primary/80 to-foreground/60"
            />
          </div>
          {EXPERIENCE.map((e, i) => {
            const current = /present/i.test(e.period);
            return (
              <motion.article
                key={e.role + e.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 border-b hairline py-10 md:grid-cols-[230px_1fr] md:gap-10"
              >
                {/* Left rail */}
                <div className="flex items-start gap-4 md:flex-col">
                  {e.logo && (
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={e.company}
                      className="relative z-10 flex h-14 min-w-14 max-w-[150px] shrink-0 items-center justify-center rounded-2xl border hairline bg-white px-3 py-2.5 shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <img src={e.logo} alt={`${e.company} logo`} className="h-full w-auto max-w-full object-contain" loading="lazy" />
                    </a>
                  )}
                  <div>
                    <div className="relative z-10 inline-block bg-background py-1 pr-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{e.period}</div>
                    {current && (
                      <span className="relative z-10 mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Current
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[28px]">{e.role}</h3>
                  {e.url ? (
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-1 inline-flex items-center gap-1 text-base text-muted-foreground transition-colors hover:text-primary"
                    >
                      {e.company}
                      <FiArrowUpRight className="text-sm transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <div className="mt-1 text-base text-muted-foreground">{e.company}</div>
                  )}

                  {e.summary && <p className="mt-4 max-w-3xl leading-relaxed text-foreground/80">{e.summary}</p>}
                  {e.metrics && <ExperienceMetrics metrics={e.metrics} />}

                  <ul className="mt-6 space-y-2.5">
                    {e.bullets.map((b, bi) => (
                      <motion.li
                        key={b}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ delay: bi * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="flex gap-3 text-[15px] leading-relaxed text-foreground/80"
                      >
                        <span className="mt-[11px] inline-block h-[3px] w-3 shrink-0 rounded-full bg-gradient-aurora" />
                        {b}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {e.tech.map((t) => (
                      <span key={t} className="rounded-full border hairline bg-white px-2.5 py-0.5 text-[11px] text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
