"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { getImageProps } from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { PhotoBackdrop } from "@/components/atoms/PhotoBackdrop";
import { Section } from "@/components/atoms/Section";
import { Modal } from "@/components/molecules/Modal";
import { Reveal } from "@/components/molecules/Reveal";
import { MinistryDetail, ministryImages, type Ministry, type MinistryLabels } from "@/components/organisms/MinistryDetail";
import { keepScrollOnNextRoute } from "@/lib/motion/lenis";

type Entry = { ministry: Ministry; href: string; labels: MinistryLabels };
type Group = { id: string; title: string; entries: Entry[]; /** Photo of the church laid softly behind the group, in greyscale with a slow parallax. */ backdrop?: string };

const warmed = new Set<string>();

/**
 * Fetches pictures into the browser cache before their modal opens, so it shows them at once.
 * Same srcset and sizes as the <img> in MinistryDetail, so the browser picks the same file.
 */
function warm(images: { src: string; sizes: string }[]) {
  for (const { src, sizes } of images) {
    if (warmed.has(src)) continue;
    warmed.add(src);
    const { props } = getImageProps({ src, alt: "", fill: true, sizes });
    const img = new window.Image();
    if (props.sizes) img.sizes = props.sizes;
    if (props.srcSet) img.srcset = props.srcSet;
    img.src = props.src;
  }
}

/**
 * The ministries grid. Each name is a real link to the ministry's page (works without JS, in a new
 * tab, when shared); a plain click instead opens it in a modal and pushes that same URL with the
 * History API, which Next keeps in sync with usePathname. The modal is open exactly while the URL
 * is a ministry's, so Back and the close button (history.back) always agree with it.
 * Pictures load ahead: every main photo once the page is idle, and the rest of a ministry's on
 * hover or focus of its link.
 */
export function MinistryDirectory({ groups, closeLabel }: { groups: Group[]; closeLabel: string }) {
  const pathname = usePathname();
  const entries = groups.flatMap((group) => group.entries);
  const active = entries.find((entry) => entry.href === pathname);
  // Remember the last ministry (React's "previous render" pattern) so the modal leaves with its
  // content instead of emptying mid-animation.
  const [shown, setShown] = useState(active);
  if (active && active.href !== shown?.href) setShown(active);
  const content = active ?? shown;

  useEffect(() => {
    const mains = groups.flatMap((group) => group.entries.flatMap(({ ministry }) => ministryImages(ministry).slice(0, ministry.photo ? 1 : 0)));
    if (!("requestIdleCallback" in window)) {
      const timer = setTimeout(() => warm(mains), 1500);
      return () => clearTimeout(timer);
    }
    const idle = window.requestIdleCallback(() => warm(mains), { timeout: 3000 });
    return () => window.cancelIdleCallback(idle);
  }, [groups]);

  const open = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    // Let the browser handle new-tab / new-window / download clicks.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    keepScrollOnNextRoute();
    window.history.pushState(null, "", href);
  };

  return (
    <>
      {groups.map((group, groupIndex) => (
        <Section
          key={group.id}
          surface={groupIndex % 2 === 0 ? "white" : "cream"}
          aria-labelledby={`ministries-${group.id}`}
          data-testid={`ministry-directory-group--${group.id}`}
          className={group.backdrop ? "relative isolate overflow-hidden" : undefined}
        >
          {group.backdrop && <PhotoBackdrop src={group.backdrop} grayscale parallax data-testid="ministry-directory-group-backdrop" />}
          <Container>
            <Reveal>
              <h2 id={`ministries-${group.id}`} data-testid="ministry-directory-group-title" className="type-h2">
                {group.title}
              </h2>
            </Reveal>
            <ul className="mt-10 grid border-b border-rule md:grid-cols-2 md:gap-x-10">
              {group.entries.map(({ ministry, href, labels }) => (
                <li key={ministry.id} data-testid={`ministry-directory-item--${ministry.id}`} className="border-t border-rule">
                  <Reveal>
                    <a
                      href={href}
                      onClick={(event) => open(event, href)}
                      onPointerEnter={() => warm(ministryImages(ministry))}
                      onFocus={() => warm(ministryImages(ministry))}
                      data-testid="ministry-directory-item-link"
                      className="group relative grid gap-2.5 py-7 pr-12"
                    >
                      <span className="font-serif text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] leading-snug transition-colors duration-300 group-hover:text-accent">
                        {ministry.name}
                      </span>
                      <span className="type-small line-clamp-2 leading-relaxed text-muted">{ministry.summary ?? labels.pending}</span>
                      <ArrowRight
                        aria-hidden
                        strokeWidth={1.25}
                        className="absolute top-8 right-0 size-6 transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5"
                      />
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ))}

      <Modal
        open={Boolean(active)}
        onClose={() => window.history.back()}
        title={content?.ministry.name ?? ""}
        closeLabel={closeLabel}
        data-testid="ministry-modal"
      >
        {/* Keyed so each ministry gets fresh <img> elements: a reused one keeps showing the
            previous picture until the new one has loaded. */}
        {content && <MinistryDetail key={content.ministry.id} ministry={content.ministry} labels={content.labels} />}
      </Modal>
    </>
  );
}
