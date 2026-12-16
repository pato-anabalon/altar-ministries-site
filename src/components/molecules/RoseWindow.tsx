"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { ALTAR_MOTION_OK, gsap, registerAltarMotion, ScrollTrigger, useGSAP } from "@/lib/motion/register";

registerAltarMotion();

/*
 * Drawn on a 200×200 box centred on 0,0 after the church's rose window: a Greek cross inside a stone
 * grid. Four flower panes at the centre; each arm holds two lancets; a shorter lancet on each
 * diagonal with a small trefoil either side of it against the rim. Lancets are glazed in leaded
 * quarries (pale rose and mint checks) within a clear border.
 */
const GLASS_R = 86; // Glass edge; the moulded frame sits outside it.
const GRID = 28; // The stone grid's outer bars (x/y = ±28); the centre panes fill the square inside.
const ARM = { start: 31, body: 30, half: 10.5 };
const DIAGONAL = { start: 51, body: 15, half: 9 };
const DIAGONAL_BAR = 11.5; // Bars bounding each diagonal lancet, either side of its axis.

/** Where the low sun rests in the static frame (degrees clockwise from the top): upper left. */
const REST_SUN = 315;

/** A lancet pointing up, its base `start` from the centre: straight sides, then a pointed head. */
function lancet(start: number, body: number, half: number) {
  const shoulder = -(start + body);
  const radius = half * 1.6;
  const apex = shoulder - Math.sqrt(radius ** 2 - (radius - half) ** 2);
  return {
    d: `M ${-half} ${-start} V ${shoulder} A ${radius} ${radius} 0 0 1 0 ${apex} A ${radius} ${radius} 0 0 1 ${half} ${shoulder} V ${-start} Z`,
    apex,
  };
}

/** Screen angle (clockwise from the top) of a point drawn at x,y inside a group rotated by `rotate`. */
function angleOf(x: number, y: number, rotate: number) {
  return ((((Math.atan2(x, -y) * 180) / Math.PI + rotate) % 360) + 360) % 360;
}

/** Each pane brightens as the sun passes behind it: a narrow highlight over a steady glow. */
function paneOpacity(angle: number, sun: number) {
  const facing = 0.5 + 0.5 * Math.cos(((angle - sun) * Math.PI) / 180);
  return 0.5 + 0.5 * facing ** 3;
}

const ARMS = [0, 90, 180, 270].flatMap((rotate) => [-14, 14].map((x) => ({ rotate, x, angle: angleOf(x, -55, rotate) })));
const DIAGONALS = [-45, 45, 135, 225];
const CENTRE = [-14, 14].flatMap((y) => [-14, 14].map((x) => ({ x, y, angle: angleOf(x, y, 0) })));
const armGlass = lancet(ARM.start, ARM.body, ARM.half - 2);
const diagonalGlass = lancet(DIAGONAL.start, DIAGONAL.body, DIAGONAL.half - 2);
// Trefoils sit in the curved triangles between a diagonal lancet, an arm and the rim.
const TREFOIL = { t: 71, u: 20.5 };

/**
 * With `withLight`, the light the window lets through: coloured beams fanning from its centre down
 * to the left, across the band (GlassLight's shafts, now cast by the window). `angle` is the beam's
 * resting tilt (negative = falling); each sways a little and breathes out of phase with the others.
 * The glass is cut with white so the beams read as light on the wall, not as paint.
 */
const BEAMS = [
  { glass: "amber", angle: -4, opacity: 0.46, duration: 23, phase: 0 },
  { glass: "rose", angle: -10, opacity: 0.36, duration: 29, phase: 0.4 },
  { glass: "mint", angle: -17, opacity: 0.38, duration: 19, phase: 0.75 },
  { glass: "blue", angle: -24, opacity: 0.3, duration: 31, phase: 0.2 },
  { glass: "rose", angle: 3, opacity: 0.24, duration: 37, phase: 0.55 },
] as const;

const leading = { stroke: "var(--color-stone)", strokeOpacity: 0.45, strokeWidth: 0.6 } as const;
const lead = { fill: "none", ...leading } as const;

/**
 * The church's rose window behind PageHeader (proposal 2; GlassLight is the quieter proposal 1;
 * `withLight` joins them: the window casts its coloured light across the band).
 * Tracery in stone, glass in the stained-glass colours (reserved for the page header, .altar-glass
 * in globals.css). A low sun circles behind it: each pane brightens as the light passes, while a
 * daylight glow drifts through the clear glass. Opacity/transform only; paused off screen; reduced
 * motion keeps the static frame, lit from the upper left.
 */
export function RoseWindow({ withLight = false, className, "data-testid": testId }: { withLight?: boolean; className?: string; "data-testid"?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(ALTAR_MOTION_OK, () => {
        gsap.from("[data-rose]", { opacity: 0, scale: 0.94, rotation: -6, svgOrigin: "0 0", duration: 2.6, ease: "expo.out" });
        const panes = gsap.utils.toArray<SVGElement>("[data-pane]", el);
        const angles = panes.map((pane) => Number(pane.dataset.angle));
        const setters = panes.map((pane) => gsap.quickSetter(pane, "opacity"));
        const sun = { angle: REST_SUN };
        const light = gsap.to(sun, {
          angle: REST_SUN + 360,
          duration: 28,
          ease: "none",
          repeat: -1,
          onUpdate: () => setters.forEach((set, index) => set(paneOpacity(angles[index]!, sun.angle))),
        });
        const glow = gsap.fromTo(
          "[data-glow]",
          { xPercent: -10, yPercent: 6 },
          { xPercent: 10, yPercent: -6, duration: 26, ease: "sine.inOut", repeat: -1, yoyo: true },
        );
        const beams = gsap.utils.toArray<HTMLElement>("[data-beam]", el).map((beam, index) => {
          const { opacity, duration, phase } = BEAMS[index]!;
          return gsap
            .fromTo(
              beam,
              { rotation: -1.5, scaleY: 0.92, opacity: opacity * 0.45 },
              { rotation: 1.5, scaleY: 1.08, opacity, duration, ease: "sine.inOut", repeat: -1, yoyo: true },
            )
            .progress(phase);
        });
        const toggle = ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => [light, glow, ...beams].forEach((tween) => tween.paused(!isActive)),
        });
        return () => {
          toggle.kill();
          // quickSetter writes outside the context: hand the panes back to the static frame.
          panes.forEach((pane) => pane.style.removeProperty("opacity"));
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const rest = (angle: number) => paneOpacity(angle, REST_SUN);

  return (
    <div ref={root} aria-hidden data-testid={testId} className={cn("altar-glass pointer-events-none absolute", className)}>
      {withLight &&
        BEAMS.map((beam, index) => (
          <div key={index} data-beam className="altar-glass-beam" style={{ rotate: `${beam.angle}deg`, opacity: beam.opacity }}>
            <span
              style={{ background: `linear-gradient(to left, color-mix(in oklab, var(--glass-${beam.glass}) 78%, var(--color-white)), transparent 80%)` }}
            />
          </div>
        ))}
      {/* Positioned, so it paints over the beams it casts. */}
      <svg viewBox="-100 -100 200 200" className="relative size-full">
        <defs>
          <clipPath id="altar-rose-glass">
            <circle r={GLASS_R} />
          </clipPath>
          {/* Leaded quarries: 4-unit squares checked rose and mint. Drawn in each lancet's own (rotated) space. */}
          <pattern id="altar-rose-quarries" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="var(--glass-mint)" fillOpacity="0.55" />
            <rect width="4" height="4" fill="var(--glass-rose)" fillOpacity="0.6" />
            <rect x="4" y="4" width="4" height="4" fill="var(--glass-rose)" fillOpacity="0.6" />
            <path d="M 0 0 H 8 M 0 4 H 8 M 0 0 V 8 M 4 0 V 8" stroke="var(--color-stone)" strokeOpacity="0.4" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="altar-rose-daylight">
            <stop offset="0" stopColor="var(--color-white)" stopOpacity="1" />
            <stop offset="0.6" stopColor="var(--color-white)" stopOpacity="0.5" />
            <stop offset="1" stopColor="var(--glass-blue)" stopOpacity="0.12" />
          </radialGradient>
        </defs>

        <g data-rose>
          <g clipPath="url(#altar-rose-glass)">
            {/* Clear glass, lit from behind by the drifting daylight. */}
            <circle r={GLASS_R} fill="var(--color-white)" fillOpacity="0.45" />
            <circle data-glow r={GLASS_R} fill="url(#altar-rose-daylight)" />

            {ARMS.map(({ rotate, x, angle }) => (
              <g key={`arm-${rotate}-${x}`} data-pane data-angle={angle} opacity={rest(angle)} transform={`rotate(${rotate}) translate(${x} 0)`}>
                <path d={armGlass.d} fill="url(#altar-rose-quarries)" />
                <path d={armGlass.d} {...lead} />
                <circle cy={armGlass.apex - 2.6} r="2.6" fill="var(--glass-rose)" fillOpacity="0.55" {...leading} />
              </g>
            ))}

            {DIAGONALS.map((rotate) => (
              <g key={`diagonal-${rotate}`} transform={`rotate(${rotate})`}>
                <g data-pane data-angle={angleOf(0, -60, rotate)} opacity={rest(angleOf(0, -60, rotate))}>
                  <path d={diagonalGlass.d} fill="url(#altar-rose-quarries)" />
                  <path d={diagonalGlass.d} {...lead} />
                  <circle cy={diagonalGlass.apex - 2.3} r="2.3" fill="var(--glass-rose)" fillOpacity="0.55" {...leading} />
                </g>
                {[-1, 1].map((side) => {
                  const x = side * TREFOIL.u;
                  const y = -TREFOIL.t;
                  const angle = angleOf(x, y, rotate);
                  return (
                    <g key={side} data-pane data-angle={angle} opacity={rest(angle)} transform={`translate(${x} ${y}) rotate(${side * 22})`}>
                      {[0, 120, 240].map((lobe) => (
                        <circle key={lobe} transform={`rotate(${lobe}) translate(0 -2.9)`} r="2.7" fill="var(--glass-mint)" fillOpacity="0.6" {...leading} />
                      ))}
                      <circle r="1.4" fill="var(--glass-rose)" />
                    </g>
                  );
                })}
              </g>
            ))}

            {CENTRE.map(({ x, y, angle }) => (
              <g key={`centre-${x}-${y}`} data-pane data-angle={angle} opacity={rest(angle)} transform={`translate(${x} ${y})`}>
                <rect x="-10.5" y="-10.5" width="21" height="21" {...lead} />
                {/* Cusped quatrefoil frame, two leaves and the amber bud, as in the window's heart. */}
                {[0, 90, 180, 270].map((lobe) => (
                  <circle key={lobe} transform={`rotate(${lobe}) translate(0 -4.6)`} r="4.6" fill="var(--glass-rose)" fillOpacity="0.4" {...leading} />
                ))}
                <ellipse cx="-3.6" cy="3.4" rx="4.6" ry="2.1" transform="rotate(-35 -3.6 3.4)" fill="var(--glass-mint)" fillOpacity="0.85" />
                <ellipse cx="3.6" cy="3.4" rx="4.6" ry="2.1" transform="rotate(35 3.6 3.4)" fill="var(--glass-mint)" fillOpacity="0.85" />
                <path d="M 0 -6.5 C 2.8 -3 3.8 -0.5 0 2.6 C -3.8 -0.5 -2.8 -3 0 -6.5 Z" fill="var(--glass-amber)" />
              </g>
            ))}

            {/* Stone tracery: the cross grid, then the bars framing each diagonal lancet. */}
            <g stroke="var(--color-stone)" strokeOpacity="0.5" strokeLinecap="square">
              <path d={[-GRID, 0, GRID].map((at) => `M ${at} ${-GLASS_R} V ${GLASS_R} M ${-GLASS_R} ${at} H ${GLASS_R}`).join(" ")} strokeWidth="3" />
              {DIAGONALS.map((rotate) => (
                <path
                  key={rotate}
                  transform={`rotate(${rotate})`}
                  d={`M ${-DIAGONAL_BAR} ${-(GRID * Math.SQRT2 + DIAGONAL_BAR)} V ${-GLASS_R} M ${DIAGONAL_BAR} ${-(GRID * Math.SQRT2 + DIAGONAL_BAR)} V ${-GLASS_R}`}
                  strokeWidth="2.2"
                />
              ))}
            </g>
          </g>

          {/* The moulded frame round the glass. */}
          <g fill="none" stroke="var(--color-stone)">
            <circle r="91.5" strokeWidth="10" strokeOpacity="0.16" />
            <circle r={GLASS_R + 0.5} strokeWidth="1.4" strokeOpacity="0.45" />
            <circle r="96.5" strokeWidth="0.8" strokeOpacity="0.35" />
          </g>
        </g>
      </svg>
    </div>
  );
}
