import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * A congregation photo at its 4:5 source ratio (provisional Instagram crops; same ratio as the
 * originals expected, so they replace 1:1). `sizes` should describe the rendered width.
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
    <div
      data-testid={testId}
      className={cn("relative aspect-[4/5] overflow-hidden rounded-[2px] bg-[color-mix(in_oklab,var(--s-accent)_8%,var(--s-bg))]", className)}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
