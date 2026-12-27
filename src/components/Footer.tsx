import { PROFILE } from "@/constants/data";
import { FiGithub, FiLinkedin, FiMail, FiGlobe, FiArrowUp } from "react-icons/fi";
import { Spider } from "./SpiderDescent";
import { CornerWeb } from "./CornerWeb";

export function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="relative z-10 mt-10 border-t border-border/60">
      {/* a spider patrols the footer's top thread */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[18px] h-[36px] overflow-hidden">
        <div className="footer-crawl absolute top-0 grid h-[36px] w-[40px] place-items-center">
          <div className="rotate-90 scale-[0.75]">
            <Spider />
          </div>
        </div>
      </div>

      <div className="group relative mx-auto max-w-6xl overflow-hidden px-6 py-10">
        <CornerWeb className="absolute right-0 top-0 h-28 w-28 opacity-70" />
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 overflow-hidden rounded-full bg-gradient-aurora p-[2px] shadow-glow">
              <img src={PROFILE.avatar} alt="" aria-hidden className="h-full w-full rounded-full object-cover object-top" />
            </span>
            <p className="text-sm text-muted-foreground">
              Designed &amp; built by{" "}
              <span className="font-medium text-foreground">{PROFILE.name}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-full glass transition-colors hover:text-primary"><FiGithub /></a>
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full glass transition-colors hover:text-primary"><FiLinkedin /></a>
            <a href={PROFILE.socials.portfolio} target="_blank" rel="noreferrer" aria-label="Portfolio" className="grid h-9 w-9 place-items-center rounded-full glass transition-colors hover:text-primary"><FiGlobe /></a>
            <a href={PROFILE.socials.email} aria-label="Email" className="grid h-9 w-9 place-items-center rounded-full glass transition-colors hover:text-primary"><FiMail /></a>
            <button
              type="button"
              onClick={toTop}
              className="group/top relative ml-2 inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-4 text-xs font-semibold text-background transition-colors hover:bg-primary"
            >
              <FiArrowUp className="transition-transform duration-300 group-hover/top:-translate-y-0.5" />
              Climb back up
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <span className="text-foreground/80">With great power comes great responsibility</span>
        <span className="mx-2 text-primary">·</span>© {new Date().getFullYear()} {PROFILE.name}
      </div>
    </footer>
  );
}
