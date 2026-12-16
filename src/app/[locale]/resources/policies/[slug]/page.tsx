import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/atoms/Container";
import { Section } from "@/components/atoms/Section";
import { Reveal } from "@/components/molecules/Reveal";
import { PageHeader } from "@/components/organisms/PageHeader";
import { policyBodies } from "@/content/policies";
import { formatLocales, locales, type Locale } from "@/i18n/routing";
import { getPage, getPolicy, getStaticSlugs } from "@/lib/content";
import { translateSlug } from "@/lib/content/slugs";
import { pageMetadata } from "@/lib/seo";

/** Every published policy in every language is prerendered; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = locales.includes(params.locale as Locale) ? (params.locale as Locale) : "en";
  return getStaticSlugs("policies", locale).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/resources/policies/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const policy = getPolicy(slug, locale);
  if (!policy) return {};
  return pageMetadata({
    locale,
    href: (target) => ({ pathname: "/resources/policies/[slug]", params: { slug: translateSlug("/resources/policies/[slug]", slug, target) } }),
    title: policy.name,
    description: `${policy.name} · Altar Ministries, Nexus Initiative Trust`,
  });
}

/** One governance document: its reference (code, version, effective date) and the full text. */
export default async function PolicyPage({ params }: PageProps<"/[locale]/resources/policies/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const policy = getPolicy(slug, locale);
  const body = policy && policyBodies[policy.id];
  if (!policy || !body) notFound();
  const Body = (await body[locale]()).default;
  const format = await getFormatter({ locale: formatLocales[locale] });
  const t = await getTranslations("policies");
  const { document } = policy;

  return (
    <>
      <PageHeader title={policy.name} parent={{ href: "/resources/policies", label: getPage("policies", locale).title }} />
      <Section surface="white" spacing="compact" data-testid="policy-detail">
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {document && (
              <dl data-testid="policy-detail-facts" className="grid content-start gap-6 lg:col-span-3">
                <div className="grid gap-1 border-t border-rule pt-5">
                  <dt className="type-small text-muted">{t("document")}</dt>
                  <dd className="type-ui">{document.code}</dd>
                </div>
                <div className="grid gap-1 border-t border-rule pt-5">
                  <dt className="type-small text-muted">{t("version")}</dt>
                  <dd className="type-ui">{document.version}</dd>
                </div>
                <div className="grid gap-1 border-t border-rule pt-5">
                  <dt className="type-small text-muted">{t("effective")}</dt>
                  <dd className="type-ui">
                    {document.effective ? <time dateTime={document.effective}>{format.dateTime(new Date(`${document.effective}T12:00:00+12:00`), { day: "numeric", month: "long", year: "numeric" })}</time> : t("effectivePending")}
                  </dd>
                </div>
              </dl>
            )}
            <div data-testid="policy-detail-body" className="lg:col-span-8 lg:col-start-5">
              {/* Long legal text: sections read at the H3 size so ten of them don't shout. */}
              <Body components={{ h2: (props) => <h2 className="mt-12 type-h3 first:mt-0" {...props} /> }} />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
