"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { ALTAR_MOTION_OK, gsap, registerAltarMotion, ScrollTrigger, useGSAP } from "@/lib/motion/register";

registerAltarMotion();

type Glass = "blue" | "amber" | "rose";

/**
 * One shaft of coloured light. left/width in % of the band (width has a floor for phones); `opacity` is its resting strength.
 * Overlapping shafts of different glass breathe out of phase, so the colour where they meet drifts
 * (blue → violet → rose) without ever animating a colour.
 */
type Shaft = { glass: Glass; left: number; width: number; opacity: number; drift: number; duration: number; phase: number };

// The strongest light falls to the right, away from the title and intro, so their contrast holds.
const SHAFTS: Shaft[] = [
  { glass: "rose", left: 4, width: 10, opacity: 0.14, drift: 30, duration: 31, phase: 0.6 },
  { glass: "blue", left: 56, width: 16, opacity: 0.3, drift: 40, duration: 23, phase: 0 },
  { glass: "rose", left: 64, width: 13, opacity: 0.26, drift: -35, duration: 29, phase: 0.5 },
  { glass: "amber", left: 76, width: 18, opacity: 0.3, drift: 30, duration: 37, phase: 0.25 },
  { glass: "blue", left: 88, width: 11, opacity: 0.22, drift: -40, duration: 19, phase: 0.75 },
];

/**
 * Light through the church's stained glass falling on the cream wall, behind PageHeader only (the
 * glass colours are reserved for it; see .altar-glass in globals.css). Shafts drift and breathe on
 * long, unsynchronised cycles, like the sun moving through a morning. Transform/opacity only;
 * paused while off screen; reduced motion keeps the static frame.
 */
export function GlassLight({ className, "data-testid": testId }: { className?: string; "data-testid"?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(ALTAR_MOTION_OK, () => {
        const shafts = gsap.utils.toArray<HTMLElement>("[data-shaft]", el);
        gsap.from(el, { opacity: 0, duration: 2.4, ease: "power2.out" });
        const tweens = shafts.map((shaft, index) => {
          const { drift, duration, opacity, phase } = SHAFTS[index]!;
          const tween = gsap.fromTo(
            shaft,
            { xPercent: -drift / 2, yPercent: -3, scaleY: 0.96, opacity: opacity * 0.4 },
            { xPercent: drift / 2, yPercent: 3, scaleY: 1.04, opacity, duration, ease: "sine.inOut", repeat: -1, yoyo: true },
          );
          // Start each shaft part-way through its cycle so they never move in step.
          return tween.progress(phase);
        });
        const toggle = ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => tweens.forEach((tween) => tween.paused(!isActive)),
        });
        return () => toggle.kill();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden data-testid={testId} className={cn("altar-glass pointer-events-none absolute overflow-hidden", className)}>
      {SHAFTS.map((shaft, index) => (
        <div
          key={index}
          data-shaft
          className="altar-glass-shaft"
          style={{ left: `${shaft.left}%`, width: `max(${shaft.width}%, ${shaft.width * 7}px)`, opacity: shaft.opacity }}
        >
          <span style={{ background: `linear-gradient(to bottom, var(--glass-${shaft.glass}), transparent 92%)` }} />
        </div>
      ))}
    </div>
  );
}
