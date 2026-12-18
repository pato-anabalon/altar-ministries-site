"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { ALTAR_MOTION_OK, gsap, registerAltarMotion } from "@/lib/motion/register";

registerAltarMotion();

type RingPhoto = { id: string; src: string; alt: string };

/** Turning speed at rest, in degrees per second (one turn every ~34 s). */
const AUTO_SPEED = -10.5;
/** Share of a flick's extra speed left after each 60 fps frame: it blends back into AUTO_SPEED in ~1.5 s. */
const SETTLE = 0.93;
/** The fastest a release can throw the ring, in degrees per second. */
const MAX_THROW = 480;
/** A pointer held still this long before release drops the throw. */
const HOLD_MS = 80;
/** Opacity of the card at the back; the front card is fully opaque. */
const BACK_OPACITY = 0.85;
/** Radius and perspective as multiples of the card width (.altar-ring in globals.css). */
const RADIUS = 3.175;
const PERSPECTIVE = 18.75;

/** Angle folded into (-180, 180], so 0 is the card facing the visitor. */
const fold = (angle: number) => ((((angle + 180) % 360) + 360) % 360) - 180;

const cardStyle = (angle: number) => ({
  transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(var(--ring-radius))`,
  opacity: String(BACK_OPACITY + (1 - BACK_OPACITY) * (1 - Math.abs(angle) / 180)),
});

/**
 * Photo cards on a ring that turns on its own and follows a drag, then glides back to its own pace
 * (modelled on a reference the client liked: speed, inertia and proportions measured from it).
 * Each photo appears twice, on opposite sides, so the visible half is always full. The motion runs
 * longer than five seconds, so it comes with a pause button (WCAG 2.2.2); reduced motion keeps the
 * ring still but draggable. Screen readers get the photos once, in order. `children` (the band's
 * heading) shares a row with the button.
 */
export function PhotoRing({
  photos,
  labels,
  children,
  "data-testid": testId,
}: {
  photos: RingPhoto[];
  labels: { pause: string; play: string };
  children: ReactNode;
  "data-testid"?: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  const cards = [...photos, ...photos];
  const step = 360 / cards.length;

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-ring-card]"));
    const motion = window.matchMedia(ALTAR_MOTION_OK);
    let angle = 0;
    let velocity = motion.matches ? AUTO_SPEED : 0;
    let visible = false;
    let pointer: { id: number; x: number; time: number } | null = null;

    const render = () => {
      items.forEach((item, index) => Object.assign(item.style, cardStyle(fold(angle + index * step))));
    };

    // A drag moves the front card with the pointer: degrees per pixel at the ring's front, where
    // the perspective enlarges it by PERSPECTIVE / (PERSPECTIVE - RADIUS).
    const degreesPerPixel = () => {
      const card = items[0]?.offsetWidth || 160;
      return (180 / Math.PI) / (card * RADIUS * (PERSPECTIVE / (PERSPECTIVE - RADIUS)));
    };

    const tick = (_time: number, deltaMs: number) => {
      if (!visible || pointer) return;
      const target = pausedRef.current || !motion.matches ? 0 : AUTO_SPEED;
      velocity = target + (velocity - target) * Math.pow(SETTLE, deltaMs / (1000 / 60));
      // Below this the drift is invisible: settle exactly, so a paused ring stands still.
      if (Math.abs(velocity - target) < 0.05) velocity = target;
      if (velocity === 0) return;
      angle += (velocity * deltaMs) / 1000;
      render();
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      pointer = { id: event.pointerId, x: event.clientX, time: event.timeStamp };
      velocity = 0;
      el.setPointerCapture(event.pointerId);
      el.dataset.dragging = "";
    };
    const onMove = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const delta = (event.clientX - pointer.x) * degreesPerPixel();
      const elapsed = event.timeStamp - pointer.time;
      angle += delta;
      if (elapsed > 0) velocity = 0.2 * velocity + 0.8 * ((delta * 1000) / elapsed);
      pointer = { ...pointer, x: event.clientX, time: event.timeStamp };
      render();
    };
    const onUp = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const held = event.timeStamp - pointer.time > HOLD_MS;
      velocity = held || !motion.matches ? 0 : gsap.utils.clamp(-MAX_THROW, MAX_THROW, velocity);
      pointer = null;
      delete el.dataset.dragging;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
    });
    observer.observe(el);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      observer.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [step]);

  return (
    <div className="grid gap-6">
      <Container className="flex items-end justify-between gap-6">
        {children}
        <button
          type="button"
          aria-pressed={paused}
          data-testid={`${testId}-pause`}
          onClick={() => setPaused((value) => !value)}
          className="-mr-2 inline-flex min-h-11 shrink-0 items-center gap-2 px-2 type-ui text-muted transition-colors hover:text-fg motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden strokeWidth={1.5} className="size-4" /> : <Pause aria-hidden strokeWidth={1.5} className="size-4" />}
          {paused ? labels.play : labels.pause}
        </button>
      </Container>
      <div ref={stage} data-testid={testId} className="altar-ring">
        <ul className="altar-ring-track">
          {cards.map((photo, index) => {
            // The second lap repeats the first for the eye only.
            const repeat = index >= photos.length;
            return (
              <li
                key={`${photo.id}-${index}`}
                data-ring-card
                data-testid={repeat ? undefined : `${testId}-item--${photo.id}`}
                aria-hidden={repeat || undefined}
                className="altar-ring-card bg-[color-mix(in_oklab,var(--s-accent)_8%,var(--s-bg))]"
                style={cardStyle(fold(index * step))}
              >
                <Image src={photo.src} alt={repeat ? "" : photo.alt} fill sizes="14rem" draggable={false} className="pointer-events-none object-cover" />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
