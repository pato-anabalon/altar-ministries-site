import Image from "next/image";
import { Button } from "@/components/atoms/Button";
import { Photo } from "@/components/atoms/Photo";
import { Placeholder } from "@/components/atoms/Placeholder";
import { TextLink } from "@/components/atoms/TextLink";
import type { getMinistries } from "@/lib/content";

export type Ministry = ReturnType<typeof getMinistries>[number];
export type MinistryLabels = { pending: string; askCta: string; photo: string };

/**
 * Rendered widths of the detail's pictures. Shared with ministryImages so a preload asks for the
 * exact file the <img> will pick.
 */
const SIZES = {
  main: "(min-width: 768px) 42rem, 100vw",
  gallery: "(min-width: 768px) 13rem, 30vw",
  section: "(min-width: 640px) 9rem, 60vw",
} as const;

/** Every picture a ministry's detail shows, main photo first, with the `sizes` it renders at. */
export function ministryImages(ministry: Ministry) {
  return [
    ...(ministry.photo ? [{ src: ministry.photo.src, sizes: SIZES.main }] : []),
    ...ministry.gallery.map((image) => ({ src: image.src, sizes: SIZES.gallery })),
    ...ministry.sections.flatMap((section) => (section.photo ? [{ src: section.photo.src, sizes: SIZES.section }] : [])),
  ];
}

/**
 * A ministry's content, shared by the modal (grid) and the full page (direct link) so both always
 * show the same thing. Without a supplied description it says so instead of inventing one. An optional
 * gallery of 4:5 pictures follows the main photo. Sections (e.g. the missionaries under Missions &
 * Outreach) may carry a photo and links.
 */
export function MinistryDetail({ ministry, labels }: { ministry: Ministry; labels: MinistryLabels }) {
  return (
    <div data-testid="ministry-detail" className="grid gap-8">
      {ministry.photo ? (
        <div data-testid="ministry-detail-photo" className="relative aspect-video overflow-hidden rounded-photo bg-[color-mix(in_oklab,var(--s-accent)_8%,var(--s-bg))] shadow-photo">
          <Image src={ministry.photo.src} alt={ministry.photo.alt} fill sizes={SIZES.main} loading="eager" className="object-cover" />
        </div>
      ) : (
        <Placeholder label={labels.photo} ratio="16/9" data-testid="ministry-detail-photo" />
      )}
      {ministry.gallery.length > 0 && (
        <ul data-testid="ministry-detail-gallery" className="-mt-4 grid grid-cols-3 gap-3 sm:gap-4">
          {ministry.gallery.map((image) => (
            <li key={image.src}>
              <Photo src={image.src} alt={image.alt} sizes={SIZES.gallery} data-testid="ministry-detail-gallery-item" />
            </li>
          ))}
        </ul>
      )}
      <p data-testid="ministry-detail-summary" className="type-lead measure text-muted">
        {ministry.summary ?? labels.pending}
      </p>
      {ministry.sections.length > 0 && (
        <ul data-testid="ministry-detail-sections" className="grid gap-6">
          {ministry.sections.map((section) => (
            <li
              key={section.title}
              data-testid="ministry-detail-section"
              className={`grid gap-4 border-t border-rule pt-5 ${section.photo ? "sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6" : ""}`}
            >
              {section.photo && <Photo src={section.photo.src} alt={section.photo.alt} sizes={SIZES.section} className="max-w-48" />}
              <div className="grid content-start gap-2">
                <h3 className="type-h3">{section.title}</h3>
                <div className="grid gap-3">
                  <p className="type-body measure text-muted">{section.body}</p>
                  {section.links.length > 0 && (
                    <p className="flex flex-wrap gap-x-5 gap-y-2 type-ui">
                      {section.links.map((link) => (
                        <TextLink key={link.url} externalHref={link.url} data-testid="ministry-detail-section-link">
                          {link.label}
                        </TextLink>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div>
        <Button href={{ pathname: "/contact", query: { about: ministry.name, topic: "team" } }} arrow data-testid="ministry-detail-ask">
          {labels.askCta}
        </Button>
      </div>
    </div>
  );
}
