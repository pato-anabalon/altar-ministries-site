"use client";

import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { ALTAR_MOTION_OK, gsap, registerAltarMotion, useGSAP } from "@/lib/motion/register";

registerAltarMotion();

/**
 * A photograph laid behind a band, veiled in the band's own surface colour so it reads as a soft,
 * translucent texture and the text above keeps its contrast. The parent must be `relative isolate`
 * (and `overflow-hidden`). Decorative: the band's content carries the meaning.
 * - grayscale: drops the photo's colour, so only its forms show through the veil.
 * - parallax: the photo drifts slower than the page while the band crosses the viewport (scrubbed,
 *   transform only); it is oversized by 12% top and bottom so its edges never show. Reduced motion
 *   keeps it still.
 */
export function PhotoBackdrop({
  src,
  grayscale = false,
  parallax = false,
  className,
  "data-testid": testId,
}: {
  src: string;
  grayscale?: boolean;
  parallax?: boolean;
  className?: string;
  "data-testid"?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!parallax || !root.current || !layer.current) return;
      const mm = gsap.matchMedia();
      mm.add(ALTAR_MOTION_OK, () => {
        gsap.fromTo(
          layer.current,
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [parallax] },
  );

  return (
    <div ref={root} aria-hidden data-testid={testId} className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div ref={layer} className={cn("absolute inset-x-0", parallax ? "-inset-y-[12%] will-change-transform" : "inset-y-0")}>
        <Image src={src} alt="" fill sizes="100vw" className={cn("object-cover", grayscale && "grayscale")} />
      </div>
      <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--s-bg)_80%,transparent)]" />
    </div>
  );
}
