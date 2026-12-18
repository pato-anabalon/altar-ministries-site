import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/atoms/Container";
import { Photo } from "@/components/atoms/Photo";
import { Placeholder } from "@/components/atoms/Placeholder";
import { Section } from "@/components/atoms/Section";
import { Reveal } from "@/components/molecules/Reveal";
import { PageHeader } from "@/components/organisms/PageHeader";
import type { Locale } from "@/i18n/routing";
import { getLeaders, getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about/leadership">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata({ locale, href: "/about/leadership", title: t("leadership"), description: getPage("about", locale).governance });
}

/**
 * Senior Leaders under the presbytery model: how decisions are made, the senior team (photo
 * placeholders until supplied; bios only once approved) and ministers in training.
 */
export default async function LeadershipPage({ params }: PageProps<"/[locale]/about/leadership">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const page = getPage("leadership", locale);
  const about = getPage("about", locale);
  const leaders = getLeaders(locale);
  const t = await getTranslations("leadership");
  const tAbout = await getTranslations("about");
  const tCommon = await getTranslations("common");

  return (
    <>
      <PageHeader title={page.title} intro={about.governance} parent={{ href: "/about", label: tAbout("parent") }} />

      <Section surface="white" aria-labelledby="leaders-senior" data-testid="leadership-senior">
        <Container>
          <Reveal>
            <h2 id="leaders-senior" className="type-h2">
              {t("senior")}
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-14 md:grid-cols-2 md:gap-10">
            {leaders.senior.map((leader, index) => (
              <li key={leader.id} data-testid={`leadership-senior-item--${leader.id}`}>
                <Reveal variant="photo" delay={index * 0.12}>
                  {leader.photo ? (
                    <Photo src={leader.photo} alt={leader.name} sizes="(min-width: 768px) 44vw, 100vw" />
                  ) : (
                    <Placeholder label={tCommon("photoOf", { name: leader.name })} ratio="4/5" />
                  )}
                </Reveal>
                <Reveal delay={0.2 + index * 0.12} className="mt-6 grid gap-3">
                  <h3 className="font-serif text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-tight">{leader.name}</h3>
                  <p className="type-ui">{leader.roles}</p>
                  {leader.bio && <p className="type-body measure text-muted">{leader.bio}</p>}
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="compact" aria-labelledby="leaders-in-training" data-testid="leadership-teams">
        <Container>
          <Reveal data-testid="leadership-teams-item--ministers-in-training" className="border-t border-rule pt-6 md:max-w-[50%]">
            <h2 id="leaders-in-training" className="type-h3">
              {t("ministersInTraining")}
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-6 font-serif text-[clamp(1.375rem,1.2rem+0.8vw,1.875rem)] leading-snug">
              {leaders.ministersInTraining.map((minister, index) => (
                <li key={minister.name} data-testid="leadership-teams-item-minister" className="grid content-start gap-4">
                  {minister.photo && (
                    <Reveal variant="photo" delay={0.15 + index * 0.12}>
                      <Photo src={minister.photo} alt={minister.name} sizes="(min-width: 768px) 22vw, 45vw" />
                    </Reveal>
                  )}
                  {minister.name}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
