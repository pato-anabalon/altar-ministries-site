import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Photo } from "@/components/atoms/Photo";
import { Section } from "@/components/atoms/Section";
import { TextLink } from "@/components/atoms/TextLink";
import { Reveal } from "@/components/molecules/Reveal";
import { PageHeader } from "@/components/organisms/PageHeader";
import type { Locale } from "@/i18n/routing";
import { getCommunity, getPage, getPhoto, isPageLive } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/give">) {
  const locale = (await params).locale as Locale;
  const page = getPage("give", locale);
  return pageMetadata({ locale, href: "/give", title: page.title, description: page.intro });
}

/**
 * Give: donations and offerings by bank deposit to Nexus Initiative Trust (site.giving), beside a
 * photo of St Stephen's pews; what a gift can go towards (Kids Presents, with its receipt
 * reference) comes from the community programmes.
 */
export default async function GivePage({ params }: PageProps<"/[locale]/give">) {
  if (!isPageLive("give")) notFound();
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const page = getPage("give", locale);
  const towards = getCommunity(locale).filter((programme) => programme.id === "kids-presents");
  const photo = getPhoto("st-stephens-pews", locale);
  const kidsPhoto = getPhoto("kids-present-girl", locale);
  const t = await getTranslations("give");
  const tCommon = await getTranslations("common");

  return (
    <>
      <PageHeader title={page.title} intro={page.intro}>
        <Button href="/contact" variant="secondary" data-testid="page-header-contact">
          {tCommon("getInTouch")}
        </Button>
      </PageHeader>

      <Section surface="white" spacing="compact" aria-labelledby="give-ways" data-testid="give-ways">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 id="give-ways" className="type-h2">
                  {t("waysTitle")}
                </h2>
              </Reveal>
              <Reveal data-testid="give-ways-bank" className="mt-10 grid gap-6 border-t border-rule pt-8">
                <h3 className="type-h3">{t("offeringsTitle")}</h3>
                <dl className="grid gap-x-10 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-y-4">
                  <dt className="type-small text-muted sm:pt-1">{t("accountName")}</dt>
                  <dd className="mb-4 type-lead sm:mb-0">{site.giving.accountName}</dd>
                  <dt className="type-small text-muted sm:pt-1">{t("accountNumber")}</dt>
                  {/* One tap selects the whole number for copying. */}
                  <dd data-testid="give-ways-account-number" className="type-lead lining-nums tabular-nums select-all">
                    {site.giving.accountNumber}
                  </dd>
                </dl>
              </Reveal>
            </div>
            <Reveal variant="photo" className="max-w-sm lg:col-span-4 lg:col-start-9 lg:max-w-none lg:self-start">
              <Photo data-testid="give-ways-photo" src={photo.src} alt={photo.alt} sizes="(min-width: 1024px) 30vw, (min-width: 384px) 24rem, 100vw" />
            </Reveal>
          </div>
        </Container>
      </Section>

      {towards.length > 0 && (
        <Section spacing="compact" aria-labelledby="give-towards" data-testid="give-towards">
          <Container>
            <Reveal>
              <h2 id="give-towards" className="type-h2">
                {t("towardsTitle")}
              </h2>
            </Reveal>
            <ul className="mt-10 border-b border-rule">
              {towards.map((programme) => (
                <li key={programme.id} data-testid={`give-towards-item--${programme.id}`} className="border-t border-rule">
                  {/* Title · description (the widest) · photo; stacked on phones. */}
                  <Reveal className="grid gap-5 py-8 md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,2fr)] md:gap-10">
                    <h3 className="type-h3">{programme.title}</h3>
                    <div className="grid content-start justify-items-start gap-4">
                      <p className="type-body measure text-muted">{programme.body}</p>
                      <TextLink href="/community" className="type-ui">
                        {t("seeCommunity")}
                      </TextLink>
                    </div>
                    {/* Today the only programme listed here is Kids Presents. */}
                    <Photo
                      data-testid="give-towards-item-photo"
                      src={kidsPhoto.src}
                      alt={kidsPhoto.alt}
                      sizes="(min-width: 768px) 16vw, 10rem"
                      className="w-40 md:w-full md:max-w-56 md:justify-self-end"
                    />
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}
    </>
  );
}
