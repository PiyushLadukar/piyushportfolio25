import { lazy, Suspense, useEffect, useRef, useState } from "react";

// three.js (~250 KB gzipped) is only fetched in the browser, once the section is near the viewport
const Web3D = lazy(() => import("./Web3D"));

export function Web3DLazy({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // WebGL is skipped when the user asks for reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!ready) return <div ref={ref} className={className} />;
  return (
    <Suspense fallback={<div className={className} />}>
      <Web3D className={className} />
    </Suspense>
  );
}
