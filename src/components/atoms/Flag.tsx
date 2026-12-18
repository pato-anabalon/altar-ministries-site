import { useId } from "react";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** A five-pointed star centred on (cx, cy), point up, `r` to the tips. */
function star(cx: number, cy: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const reach = i % 2 === 0 ? r : r * 0.4;
    return `${(cx + reach * Math.cos(angle)).toFixed(2)},${(cy + reach * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

/** The Southern Cross on the fly: top, left, right (smallest) and bottom (largest). */
const SOUTHERN_CROSS = [
  [44, 13, 4.2],
  [36, 27, 4.6],
  [51, 24, 3.6],
  [44, 46, 5],
] as const;

/**
 * The flag of each site language, cropped to a circle: New Zealand for English (the church's
 * country) and Spain for Spanish. Drawn at icon size, so Spain's coat of arms is left out.
 * Decorative: the link around it carries the language's name.
 */
export function Flag({ locale, className }: { locale: Locale; className?: string }) {
  // Two switchers (header and mobile menu) render at once: clip ids must not collide.
  const id = useId();
  return (
    <svg viewBox="0 0 60 60" aria-hidden className={cn("size-6 rounded-full", className)}>
      <clipPath id={`${id}-circle`}>
        <circle cx="30" cy="30" r="30" />
      </clipPath>
      <g clipPath={`url(#${id}-circle)`}>
        {locale === "es" ? (
          <>
            <rect width="60" height="60" fill="#AA151B" />
            <rect y="15" width="60" height="30" fill="#F1BF00" />
          </>
        ) : (
          <>
            <rect width="60" height="60" fill="#00247D" />
            {/* Union Jack in the canton, the standard 60×30 drawing fitted to the quarter. */}
            <svg width="34" height="30" viewBox="0 0 60 30" preserveAspectRatio="none">
              <clipPath id={`${id}-saltire`}>
                <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
              </clipPath>
              <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
              <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}-saltire)`} stroke="#CC142B" strokeWidth="4" />
              <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
              <path d="M30,0 v30 M0,15 h60" stroke="#CC142B" strokeWidth="6" />
            </svg>
            {SOUTHERN_CROSS.map(([cx, cy, r]) => (
              <g key={`${cx}-${cy}`}>
                <polygon points={star(cx, cy, r + 1.2)} fill="#fff" />
                <polygon points={star(cx, cy, r)} fill="#CC142B" />
              </g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
}
