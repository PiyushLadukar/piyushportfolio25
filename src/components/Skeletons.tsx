import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** A shimmering block. */
export function Bone({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`skeleton rounded-xl ${className}`} />;
}

/**
 * Placeholder for a lazily loaded section. It keeps the section's id so nav
 * anchors still land, and roughly matches the real layout so nothing jumps.
 */
export function SectionSkeleton({ id, variant = "grid" }: { id: string; variant?: "grid" | "rows" | "split" }) {
  return (
    <section id={id} aria-busy="true" className="relative px-6 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Bone className="h-3 w-40" />
        <Bone className="mt-5 h-12 w-[min(520px,80%)] rounded-2xl" />
        {variant === "grid" && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="rounded-[26px] border hairline bg-white/60 p-2">
                <Bone className="aspect-[16/10] w-full rounded-[20px]" />
                <div className="space-y-3 p-5">
                  <Bone className="h-3 w-24" />
                  <Bone className="h-5 w-2/3" />
                  <Bone className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        )}
        {variant === "rows" && (
          <div className="mt-12 space-y-10">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="grid gap-6 border-t hairline pt-10 md:grid-cols-[220px_1fr]">
                <Bone className="h-14 w-36 rounded-2xl" />
                <div className="space-y-3">
                  <Bone className="h-7 w-2/3" />
                  <Bone className="h-4 w-1/3" />
                  <Bone className="h-4 w-full" />
                  <Bone className="h-4 w-5/6" />
                </div>
              </div>
            ))}
          </div>
        )}
        {variant === "split" && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Bone className="h-72 rounded-3xl" />
            <Bone className="h-72 rounded-3xl" />
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * An <img> that shows a shimmer until it has loaded, then fades and
 * un-blurs into place.
 */
export function SmartImg({ className = "", wrapperClassName = "", onLoad, ...props }: ImgHTMLAttributes<HTMLImageElement> & { wrapperClassName?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // a cached image may finish before React attaches onLoad
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className={`relative block ${wrapperClassName}`}>
      {!loaded && <span aria-hidden className="skeleton absolute inset-0" />}
      <img
        ref={ref}
        {...props}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`${className} transition-[opacity,filter,transform] duration-700 ease-out ${loaded ? "opacity-100 blur-0" : "opacity-0 blur-md"}`}
      />
    </span>
  );
}
