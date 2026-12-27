// Static layers + CSS transform animations only: these run on the compositor,
// so the page never re-styles or repaints for the background while idle or scrolling.
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* engineering grid, fading out from the top */}
      <div className="absolute inset-0 grid-bg" />

      {/* one restrained aurora glow at the top edge */}
      <div className="absolute left-1/2 top-[-420px] h-[760px] w-[1100px] -translate-x-1/2 rounded-full opacity-70 blur-3xl
        bg-[radial-gradient(closest-side,_oklch(0.75_0.12_20/0.35),_oklch(0.45_0.15_22/0.18)_55%,_transparent)]" />
      <div className="absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,_oklch(0.72_0.15_18/0.16),_transparent_65%)] animate-drift-a" />
      <div className="absolute -right-40 bottom-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,_oklch(0.42_0.16_22/0.12),_transparent_65%)] animate-drift-b" />

      {/* film grain */}
      <div className="absolute inset-0 opacity-[0.03]
        [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22140%22 height=%22140%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
    </div>
  );
}
