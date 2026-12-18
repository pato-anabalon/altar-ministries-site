"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * A YouTube video that loads nothing from YouTube until the visitor presses play: a local
 * thumbnail and a button, swapped on click for the youtube-nocookie player (cookie policy §3).
 */
export function YouTubeFacade({
  id,
  title,
  thumbnail,
  playLabel,
  className,
  "data-testid": testId,
}: {
  id: string;
  title: string;
  /** Path under /public, 16:9. */
  thumbnail: string;
  playLabel: string;
  className?: string;
  "data-testid"?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div data-testid={testId} className={cn("altar-photo relative aspect-video rounded-photo", className)}>
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-ink">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="size-full"
          />
        ) : (
          // The thumbnail centres the church's logo: the play control sits in a corner, with the title.
          <button
            type="button"
            onClick={() => setPlaying(true)}
            data-testid={testId && `${testId}-play`}
            className="group absolute inset-0 flex items-end justify-start p-4 text-left sm:p-6"
          >
            <Image src={thumbnail} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <span className="relative flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-cream text-green shadow-photo transition-transform duration-500 ease-out-expo group-hover:scale-110 sm:size-16">
                <Play aria-hidden strokeWidth={1.5} className="ml-0.5 size-6 fill-current" />
              </span>
              <span aria-hidden className="hidden type-ui text-cream sm:inline">
                {title}
              </span>
            </span>
            <span className="sr-only">{playLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
