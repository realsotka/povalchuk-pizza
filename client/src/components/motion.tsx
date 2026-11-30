import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { FISH_PATH, D_PATH } from "./logo-paths";

/** Плавна поява блоку, коли він потрапляє в зону видимості. */
export function Reveal({
  children, delay = 0, as: Tag = "div", className = "", ...rest
}: { children: ReactNode; delay?: number; as?: ElementType; className?: string; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ["--d" as string]: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/** Патерн з фірмового знаку (риба + D) — контурний, дуже світлий. */
export function FishPattern({ className = "", opacity = 0.22, size = 132 }: { className?: string; opacity?: number; size?: number }) {
  const h = Math.round(size * 0.62);
  const s = (size * 0.42) / 311; // масштаб знаку всередині плитки
  const mark = (x: number, y: number) => (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-1293 -405)`}>
      <path d={FISH_PATH} />
      <path d={D_PATH} />
    </g>
  );
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id="pv-fish-pattern" width={size} height={h * 2} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#76BCF3" strokeWidth={1.3 / s} strokeLinejoin="round" opacity={opacity}>
            {mark(size * 0.08, h * 0.2)}
            {mark(size * 0.58, h * 1.2)}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pv-fish-pattern)" />
    </svg>
  );
}
