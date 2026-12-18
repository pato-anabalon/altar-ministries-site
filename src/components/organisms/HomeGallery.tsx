import { getTranslations } from "next-intl/server";
import { Section } from "@/components/atoms/Section";
import { PhotoRing } from "@/components/molecules/PhotoRing";
import { Reveal } from "@/components/molecules/Reveal";
import type { Locale } from "@/i18n/routing";
import { getGallery } from "@/lib/content";

/** Life at Altar: a compact band of church life between Community and Messages. */
export async function HomeGallery({ locale }: { locale: Locale }) {
  const t = await getTranslations("home");

  return (
    <Section surface="cream" spacing="compact" aria-labelledby="gallery-title" data-testid="home-gallery" className="overflow-x-clip">
      <PhotoRing photos={getGallery(locale)} labels={{ pause: t("galleryPause"), play: t("galleryPlay") }} data-testid="home-gallery-ring">
        <Reveal>
          <h2 id="gallery-title" data-testid="home-gallery-title" className="type-h2">
            {t("galleryTitle")}
          </h2>
        </Reveal>
      </PhotoRing>
    </Section>
  );
}
