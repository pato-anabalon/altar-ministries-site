import Image from "next/image";
import { Button } from "@/components/atoms/Button";
import { Photo } from "@/components/atoms/Photo";
import { Placeholder } from "@/components/atoms/Placeholder";
import { TextLink } from "@/components/atoms/TextLink";
import type { getMinistries } from "@/lib/content";

export type Ministry = ReturnType<typeof getMinistries>[number];
export type MinistryLabels = { pending: string; askCta: string; photo: string };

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
        <div data-testid="ministry-detail-photo" className="relative aspect-video overflow-hidden rounded-[2px]">
          <Image src={ministry.photo.src} alt={ministry.photo.alt} fill sizes="(min-width: 768px) 42rem, 100vw" className="object-cover" />
        </div>
      ) : (
        <Placeholder label={labels.photo} ratio="16/9" data-testid="ministry-detail-photo" />
      )}
      {ministry.gallery.length > 0 && (
        <ul data-testid="ministry-detail-gallery" className="-mt-4 grid grid-cols-3 gap-3 sm:gap-4">
          {ministry.gallery.map((image) => (
            <li key={image.src}>
              <Photo src={image.src} alt={image.alt} sizes="(min-width: 768px) 13rem, 30vw" data-testid="ministry-detail-gallery-item" />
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
              {section.photo && <Photo src={section.photo.src} alt={section.photo.alt} sizes="(min-width: 640px) 9rem, 60vw" className="max-w-48" />}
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
