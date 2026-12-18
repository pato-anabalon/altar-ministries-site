"use client";

import { useRef, type ReactNode } from "react";
import { ALTAR_MOTION_OK, gsap, registerAltarMotion, useGSAP } from "@/lib/motion/register";

registerAltarMotion();

type Variant = "rise" | "photo" | "window";

/** Points per side of the arch: enough for a smooth curve at any photo size. */
const ARCH_STEPS = 12;
/** Arc radius as a multiple of the window's width: 1 is an equilateral Gothic arch, more is sharper. */
const ARCH_SHARPNESS = 1.25;

/**
 * The window entrance's clip: a narrow lancet (two arcs meeting in a point, like St Stephen's
 * windows) centred in the photo, opening to the full frame. Returns the clip at a given progress
 * (0 = the arch, 1 = the frame): each point of the arch slides out to its place on the frame's top
 * edge. Blended here because GSAP does not interpolate a polygon of this many points.
 */
function lancet({ width, height }: { width: number; height: number }) {
  const left = width * 0.32;
  const span = width - left * 2;
  const radius = span * ARCH_SHARPNESS;
  const rise = Math.sqrt(radius ** 2 - (radius - span / 2) ** 2);
  const apex = height * 0.16;
  const springing = apex + rise;
  const bottom = height * 0.9;
  const sweep = Math.acos((radius - span / 2) / radius);

  // Left arc from the springing up to the apex; its centre lies on the springing line, `radius` to the right.
  const arc = Array.from({ length: ARCH_STEPS + 1 }, (_, step) => {
    const angle = (sweep * step) / ARCH_STEPS;
    return { x: left + radius - radius * Math.cos(angle), y: springing - radius * Math.sin(angle) };
  });
  const opening = [{ x: left, y: bottom }, ...arc, ...arc.slice(0, -1).reverse().map(({ x, y }) => ({ x: width - x, y })), { x: width - left, y: bottom }];
  const frame = opening.map(({ x, y }) => ({ x: ((x - left) / span) * width, y: y === bottom ? height : 0 }));
  return (progress: number) =>
    `polygon(${opening
      .map(({ x, y }, index) => {
        const to = frame[index]!;
        return `${(x + (to.x - x) * progress).toFixed(1)}px ${(y + (to.y - y) * progress).toFixed(1)}px`;
      })
      .join(", ")})`;
}

/**
 * The one entrance used below the hero, kept quiet on purpose (the hero is the authored moment).
 * - rise: content lifts 28px into place while fading in.
 * - photo: the picture settles like a print laid down: it rises and grows into place, then its
 *   shadow opens to full lift (`--photo-lift`, .altar-photo in globals.css).
 * - window: for one featured photo per page. The picture is first seen through a narrow pointed
 *   arch (the motif of the preloader and hero) that opens to the full frame; then it lifts.
 * Plays once when 15% into view; reduced motion leaves everything in place.
 */
export function Reveal({
  children,
  variant = "rise",
  delay = 0,
  className,
  "data-testid": testId,
}: {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  "data-testid"?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(ALTAR_MOTION_OK, () => {
        const scrollTrigger = { trigger: el, start: "top 85%", once: true };
        // Placeholders (photos still to come) have no <img> to settle.
        const img = el.querySelector("img");
        const lift = (at: number) =>
          gsap.fromTo(el, { "--photo-lift": 0 }, { "--photo-lift": 1, duration: 1.1, delay: at, ease: "power2.out", scrollTrigger });

        if (variant === "photo") {
          gsap.fromTo(
            el,
            { y: 24, scale: 0.96, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 1.2, delay, ease: "expo.out", transformOrigin: "50% 100%", scrollTrigger },
          );
          lift(delay + 0.25);
          if (img) gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.6, delay, ease: "expo.out", scrollTrigger });
        } else if (variant === "window") {
          const clip = lancet(el.getBoundingClientRect());
          const shape = { progress: 0 };
          el.style.clipPath = clip(0);
          gsap.to(shape, {
            progress: 1,
            duration: 1.8,
            delay,
            ease: "power3.inOut",
            scrollTrigger,
            onUpdate: () => {
              el.style.clipPath = clip(shape.progress);
            },
            onComplete: () => el.style.removeProperty("clip-path"),
          });
          lift(delay + 1.4);
          if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 2.4, delay, ease: "expo.out", scrollTrigger });
        } else {
          gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, delay, ease: "expo.out", scrollTrigger });
        }
        // The window's clip is written by hand, outside GSAP's record: hand the photo back whole.
        return () => el.style.removeProperty("clip-path");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} data-testid={testId} className={className}>
      {children}
    </div>
  );
}
