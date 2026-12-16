import type { ComponentProps, ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { Section } from "@/components/atoms/Section";
import { GlassLight } from "@/components/molecules/GlassLight";
import { Reveal } from "@/components/molecules/Reveal";
import { RoseWindow } from "@/components/molecules/RoseWindow";
import { Link } from "@/i18n/navigation";
import { capToLongestWord } from "@/lib/fitText";

/**
 * Opening band of every inner page: the H1 in Mon Cheri capitals and the page's intro. Sub-pages
 * get a quiet way back to their parent (navigation, not a label). Behind it, the church's stained
 * glass, the one place the glass colours appear.
 */
/**
 * The stained-glass proposals, all kept: `light` = coloured light on the wall (GlassLight), `rose` =
 * the rose window (RoseWindow), `roseWithLight` = the window casting its light across the band.
 * Switch by changing the key below.
 */
// Below xl: a faint fragment top right, behind the text. From xl: full strength, its left edge kept
// past the intro's measure (68ch ≈ 63rem) so the glass never sits behind words.
const roseWindowPlacement =
  "-top-[18%] -right-[42%] aspect-square w-[92vw] opacity-40 sm:-right-[24%] sm:w-[62vw] xl:top-1/2 xl:right-auto xl:left-[max(63rem,calc(100%-34rem))] xl:h-[125%] xl:w-auto xl:-translate-y-1/2 xl:opacity-100";

const glass = {
  light: <GlassLight data-testid="page-header-glass" className="inset-0" />,
  rose: <RoseWindow data-testid="page-header-glass" className={roseWindowPlacement} />,
  roseWithLight: <RoseWindow withLight data-testid="page-header-glass" className={roseWindowPlacement} />,
};
const GLASS = glass.roseWithLight;

export function PageHeader({
  title,
  intro,
  parent,
  children,
}: {
  title: string;
  intro?: string;
  parent?: { href: ComponentProps<typeof Link>["href"]; label: string };
  children?: ReactNode;
}) {
  return (
    <Section spacing="none" data-testid="page-header" className="relative isolate overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
      {GLASS}
      <Container className="relative">
        <Reveal>
          {parent && (
            <Link
              href={parent.href}
              data-testid="page-header-parent"
              className="group mb-8 inline-flex min-h-11 items-center gap-2 type-small text-muted transition-colors hover:text-fg"
            >
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              {parent.label}
            </Link>
          )}
          <h1
            data-testid="page-header-title"
            className="max-w-5xl type-display"
            style={{ fontSize: capToLongestWord("clamp(2.25rem, 1rem + 6.5vw, 6rem)", [title]) }}
          >
            {title}
          </h1>
          {intro && (
            <p data-testid="page-header-intro" className="mt-8 type-lead measure text-muted">
              {intro}
            </p>
          )}
          {children && (
            <div data-testid="page-header-actions" className="mt-10">
              {children}
            </div>
          )}
        </Reveal>
      </Container>
    </Section>
  );
}
