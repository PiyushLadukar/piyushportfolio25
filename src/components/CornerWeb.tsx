/**
 * A quarter orb-web anchored to an element's top-right corner. Its threads are
 * spun in (stroke draw) when the nearest `group` ancestor is hovered.
 */
export function CornerWeb({ className = "", auto = false }: { className?: string; auto?: boolean }) {
  // spokes fan out from the corner (80,0); arcs are concentric around it
  const spokes = [0, 1, 2, 3, 4].map((k) => {
    const a = Math.PI / 2 + (k / 4) * (Math.PI / 2); // 90deg..180deg
    return { x: 80 + Math.cos(a) * 80, y: 0 + Math.sin(a) * 80 };
  });
  const arcs = [18, 32, 47, 63].map((r) => {
    const pts = [0, 1, 2, 3, 4].map((k) => {
      const a = Math.PI / 2 + (k / 4) * (Math.PI / 2);
      return { x: 80 + Math.cos(a) * r, y: Math.sin(a) * r };
    });
    // sag each span slightly toward the corner
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const cx = mx + (80 - mx) * 0.12;
      const cy = my + (0 - my) * 0.12;
      d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    return d;
  });

  return (
    <svg aria-hidden viewBox="0 0 80 80" className={`${auto ? "corner-web-auto" : "corner-web"} pointer-events-none ${className}`} fill="none">
      <g stroke="oklch(0.25 0.03 20 / 0.55)" strokeWidth="0.7">
        {spokes.map((p, i) => (
          <path key={i} d={`M80 0 L${p.x.toFixed(1)} ${p.y.toFixed(1)}`} pathLength={1} style={{ transitionDelay: `${i * 40}ms`, "--d": `${i * 40}ms` } as React.CSSProperties} />
        ))}
      </g>
      <g stroke="oklch(0.55 0.21 25 / 0.8)" strokeWidth="0.8">
        {arcs.map((d, i) => (
          <path key={i} d={d} pathLength={1} style={{ transitionDelay: `${200 + i * 90}ms`, "--d": `${200 + i * 90}ms` } as React.CSSProperties} />
        ))}
      </g>
    </svg>
  );
}
