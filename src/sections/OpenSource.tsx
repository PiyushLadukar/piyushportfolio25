import { motion } from "framer-motion";
import { FiGithub, FiArrowUpRight, FiGitPullRequest } from "react-icons/fi";
import { OPEN_SOURCE, PROFILE } from "@/constants/data";
import { getTechIcon } from "@/constants/techIcons";
import { SectionHeading } from "./About";
import { CornerWeb } from "@/components/CornerWeb";

export function OpenSource() {
  const totalMerged = OPEN_SOURCE.reduce((n, c) => n + c.merged, 0);
  return (
    <section id="opensource" className="relative px-6 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index="06" kicker="Open source" title={<>Building <span className="text-gradient">in the open.</span></>} />
          <div className="flex items-baseline gap-3">
            <span className="font-display text-5xl font-bold tracking-tight">{totalMerged}</span>
            <span className="max-w-[10rem] text-sm leading-snug text-muted-foreground">merged pull requests to civic-tech projects</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {OPEN_SOURCE.map((c, i) => (
            <motion.article
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col rounded-[26px] border hairline bg-white p-7 shadow-soft"
            >
              <CornerWeb className="absolute -right-px -top-px h-24 w-24" />
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <FiGitPullRequest className="text-primary" />
                <span className="text-foreground">{c.merged} PRs merged</span>
                <span>· Contributor</span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold tracking-tight">{c.name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{c.description}</p>

              <ul className="mt-6 space-y-2.5 border-t hairline pt-5">
                {c.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-foreground/80">
                    <span className="mt-[9px] inline-block h-[3px] w-3 shrink-0 rounded-full bg-gradient-aurora" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                <div className="flex items-center gap-2.5">
                  {c.tech.map((t) => {
                    const { Icon, color } = getTechIcon(t);
                    return <Icon key={t} title={t} style={{ color }} className="text-[15px]" />;
                  })}
                </div>
                <div className="flex gap-2">
                  {c.live && (
                    <a href={c.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-transform hover:-translate-y-0.5">
                      Live <FiArrowUpRight />
                    </a>
                  )}
                  <a href={c.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border hairline bg-white px-3.5 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5">
                    <FiGithub /> Repo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 rounded-[26px] border hairline bg-white p-7 shadow-soft"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold">Contribution graph</h3>
            <a href={`https://github.com/${PROFILE.username}`} target="_blank" rel="noreferrer" className="text-xs text-muted-foreground hover:text-primary">
              @{PROFILE.username} ↗
            </a>
          </div>
          <img
            src={`https://ghchart.rshah.org/c8222f/${PROFILE.username}`}
            alt={`${PROFILE.username} GitHub contributions`}
            loading="lazy"
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
