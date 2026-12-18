import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * A congregation photo at its 4:5 source ratio (provisional Instagram crops; same ratio as the
 * originals expected, so they replace 1:1). `sizes` should describe the rendered width.
 * The frame carries the shadow (.altar-photo in globals.css) outside the clipped picture, so the
 * shadow is never cut by the rounded corners and an entrance can lift it (Reveal).
 */
export function Photo({
  src,
  alt,
  sizes,
  className,
  "data-testid": testId,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  "data-testid"?: string;
}) {
  return (
    <div data-testid={testId} className={cn("altar-photo relative aspect-[4/5] rounded-photo", className)}>
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-[color-mix(in_oklab,var(--s-accent)_8%,var(--s-bg))]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}
