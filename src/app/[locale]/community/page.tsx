import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Photo } from "@/components/atoms/Photo";
import { Placeholder } from "@/components/atoms/Placeholder";
import { Section } from "@/components/atoms/Section";
import { Reveal } from "@/components/molecules/Reveal";
import { PageHeader } from "@/components/organisms/PageHeader";
import type { Locale } from "@/i18n/routing";
import { getCommunity, getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/community">) {
  const locale = (await params).locale as Locale;
  const page = getPage("community", locale);
  return pageMetadata({ locale, href: "/community", title: page.title, description: page.intro });
}

/**
 * Tiles of the programmes' photo grid, in programme order: two portraits, one wide (its photo is
 * cropped 16:9 for it), two squares. `sizes` follow the tile widths in the 4-column sticky aside.
 */
const HALF = "(min-width: 1024px) 15vw, (min-width: 448px) 14rem, 50vw";
const FULL = "(min-width: 1024px) 30vw, (min-width: 448px) 28rem, 100vw";
const TILES = [
  { aspect: "aspect-[4/5]", ratio: "4/5", sizes: HALF, wide: false },
  { aspect: "aspect-[4/5]", ratio: "4/5", sizes: HALF, wide: false },
  { aspect: "aspect-video", ratio: "16/9", sizes: FULL, wide: true },
  { aspect: "aspect-square", ratio: "1/1", sizes: HALF, wide: false },
  { aspect: "aspect-square", ratio: "1/1", sizes: HALF, wide: false },
];

/**
 * Community support: every programme the church runs, and how to receive or help. Beside the list,
 * a small grid with a photo of each programme, captioned with its name.
 */
export default async function CommunityPage({ params }: PageProps<"/[locale]/community">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const page = getPage("community", locale);
  const programmes = getCommunity(locale);
  const t = await getTranslations("community");
  const tCommon = await getTranslations("common");

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />

      <Section surface="white" aria-label={page.title} data-testid="community-programmes">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <dl className="border-b border-rule lg:col-span-7">
              {programmes.map((programme) => (
                <Reveal
                  key={programme.id}
                  data-testid={`community-programmes-item--${programme.id}`}
                  className="grid gap-3 border-t border-rule py-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8"
                >
                  <dt className="type-h3">{programme.title}</dt>
                  <dd className="type-body text-muted">{programme.body}</dd>
                </Reveal>
              ))}
            </dl>
            <ul
              data-testid="community-programmes-photos"
              className="grid max-w-md grid-cols-2 gap-3 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:max-w-none lg:self-start"
            >
              {programmes.map((programme, index) => {
                const tile = TILES[index % TILES.length]!;
                return (
                  <li key={programme.id} data-testid={`community-programmes-photo--${programme.id}`} className={tile.wide ? "col-span-2" : undefined}>
                    <Reveal variant="photo" delay={index * 0.08}>
                      {programme.photo ? (
                        <Photo src={programme.photo.src} alt={programme.photo.alt} caption={programme.title} sizes={tile.sizes} className={tile.aspect} />
                      ) : (
                        <Placeholder label={tCommon("photoOf", { name: programme.title })} ratio={tile.ratio} />
                      )}
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </Section>

      <Section surface="green" spacing="compact" aria-labelledby="community-help" data-testid="community-help">
        <Container>
          <Reveal className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-16">
            <div>
              <h2 id="community-help" className="type-h2">
                {t("helpTitle")}
              </h2>
              <p className="mt-4 type-lead measure text-muted">{t("helpText")}</p>
            </div>
            <Button href="/contact" arrow data-testid="community-help-cta">
              {t("helpCta")}
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
