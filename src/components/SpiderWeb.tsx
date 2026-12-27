import { useEffect, useRef, type CSSProperties } from "react";

type Props = {
  /** web centre, as a fraction of the canvas size */
  cx?: number;
  cy?: number;
  spokes?: number;
  rings?: number;
  className?: string;
  style?: CSSProperties;
};

type Node = { rx: number; ry: number; x: number; y: number; vx: number; vy: number };

/**
 * An orb-weaver style web drawn on a canvas. Threads near the cursor are pulled
 * toward it and spring back when it leaves. Pauses when off screen; static
 * when the user prefers reduced motion.
 */
export function SpiderWeb({ cx = 0.75, cy = 0.45, spokes = 18, rings = 13, className = "", style }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let centre = { x: 0, y: 0 };
    let grid: Node[][] = []; // grid[ring][spoke]
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = true;
    let intro = 0; // 0..1, the web "spins" in on load

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      centre = { x: w * cx, y: h * cy };
      const maxR = Math.hypot(Math.max(centre.x, w - centre.x), Math.max(centre.y, h - centre.y)) * 1.05;
      grid = [];
      for (let r = 1; r <= rings; r++) {
        // rings get progressively wider apart, like a real orb web
        const t = r / rings;
        const radius = maxR * (0.04 + 0.96 * Math.pow(t, 1.25));
        const row: Node[] = [];
        for (let s = 0; s < spokes; s++) {
          // slight irregularity so it reads as hand-spun, not a polar grid
          const a = (s / spokes) * Math.PI * 2 + Math.sin(s * 12.9898 + r) * 0.035;
          const rr = radius * (1 + Math.sin(s * 78.233 + r * 3.1) * 0.035);
          const x = centre.x + Math.cos(a) * rr;
          const y = centre.y + Math.sin(a) * rr;
          row.push({ rx: x, ry: y, x, y, vx: 0, vy: 0 });
        }
        grid.push(row);
      }
    };

    const step = () => {
      const pullR = 190;
      for (const row of grid) {
        for (const n of row) {
          let tx = n.rx;
          let ty = n.ry;
          if (mouse.active) {
            const dx = mouse.x - n.rx;
            const dy = mouse.y - n.ry;
            const d = Math.hypot(dx, dy);
            if (d < pullR) {
              const k = Math.pow(1 - d / pullR, 2) * 0.55;
              tx += dx * k;
              ty += dy * k;
            }
          }
          // spring toward target
          n.vx = (n.vx + (tx - n.x) * 0.09) * 0.8;
          n.vy = (n.vy + (ty - n.y) * 0.09) * 0.8;
          n.x += n.vx;
          n.y += n.vy;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const shown = Math.max(1, Math.round(grid.length * intro));

      // radial spokes
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(30, 20, 20, 0.16)";
      ctx.beginPath();
      for (let s = 0; s < spokes; s++) {
        ctx.moveTo(centre.x, centre.y);
        for (let r = 0; r < shown; r++) ctx.lineTo(grid[r][s].x, grid[r][s].y);
      }
      ctx.stroke();

      // capture spiral: each segment sags slightly toward the centre
      for (let r = 0; r < shown; r++) {
        const row = grid[r];
        const near = mouse.active
          ? Math.min(...row.map((n) => Math.hypot(n.x - mouse.x, n.y - mouse.y)))
          : Infinity;
        const glow = near < 220 ? 1 - near / 220 : 0;
        ctx.strokeStyle = glow
          ? `rgba(200, 30, 45, ${0.16 + glow * 0.45})`
          : "rgba(30, 20, 20, 0.13)";
        ctx.lineWidth = glow ? 1 + glow * 0.6 : 1;
        ctx.beginPath();
        for (let s = 0; s <= spokes; s++) {
          const a = row[s % spokes];
          const b = row[(s + 1) % spokes];
          if (s === 0) ctx.moveTo(a.x, a.y);
          if (s === spokes) break;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const sag = 0.06;
          ctx.quadraticCurveTo(mx + (centre.x - mx) * sag, my + (centre.y - my) * sag, b.x, b.y);
        }
        ctx.stroke();
      }

      // dew drops on a few junctions
      const now = performance.now() / 1000;
      for (let r = 2; r < shown; r += 3) {
        for (let s = (r * 5) % spokes; s < spokes; s += 7) {
          const n = grid[r][s];
          // each drop catches the light on its own rhythm
          const glint = reduce ? 0 : Math.max(0, Math.sin(now * 1.3 + r * 1.7 + s * 2.3)) ** 8;
          ctx.fillStyle = `rgba(200, 30, 45, ${0.5 + glint * 0.5})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.6 + glint * 1.4, 0, Math.PI * 2);
          ctx.fill();
          if (glint > 0.3) {
            ctx.fillStyle = `rgba(255, 255, 255, ${glint * 0.9})`;
            ctx.beginPath();
            ctx.arc(n.x - 0.5, n.y - 0.6, 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const loop = () => {
      if (intro < 1) intro = Math.min(1, intro + 0.018);
      step();
      draw();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    build();
    if (reduce) {
      intro = 1;
      draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.y > -50 && mouse.y < h + 50;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [cx, cy, spokes, rings]);

  return <canvas ref={ref} aria-hidden style={style} className={`pointer-events-none ${className}`} />;
}
