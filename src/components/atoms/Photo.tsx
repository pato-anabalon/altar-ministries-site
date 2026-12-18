import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * A congregation photo at its 4:5 source ratio (provisional Instagram crops; same ratio as the
 * originals expected, so they replace 1:1). `sizes` should describe the rendered width; another
 * ratio comes in through `className` (e.g. `aspect-video`).
 * The frame carries the shadow (.altar-photo in globals.css) outside the clipped picture, so the
 * shadow is never cut by the rounded corners and an entrance can lift it (Reveal).
 * `caption` is a short visual label over the foot of the photo, hidden from assistive tech: use it
 * only where the same words are already on the page (the alt text describes the picture).
 */
export function Photo({
  src,
  alt,
  sizes,
  caption,
  className,
  "data-testid": testId,
}: {
  src: string;
  alt: string;
  sizes: string;
  caption?: string;
  className?: string;
  "data-testid"?: string;
}) {
  return (
    <div data-testid={testId} className={cn("altar-photo relative aspect-[4/5] rounded-photo", className)}>
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-[color-mix(in_oklab,var(--s-accent)_8%,var(--s-bg))]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        {caption && (
          <span aria-hidden className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/75 to-transparent px-3 pt-10 pb-3 type-small text-white">
            {caption}
          </span>
        )}
      </div>
    </div>
  );
}
