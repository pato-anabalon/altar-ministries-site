"use client";

import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Flag } from "@/components/atoms/Flag";
import { Link, usePathname } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { translateSlug } from "@/lib/content/slugs";

/** Each language's name, in that language: the accessible name of its flag. */
const NAMES: Record<Locale, string> = { en: "English", es: "Español" };

/** The NZ and Spanish flags. Keeps the visitor on the same page in the other language, translated slug included. */
export function LocaleSwitcher({
  className,
  onNavigate,
  "data-testid": testId = "locale-switcher",
}: {
  className?: string;
  onNavigate?: () => void;
  "data-testid"?: string;
}) {
  const t = useTranslations("header");
  const current = useLocale();
  const pathname = usePathname();
  const params = useParams();
  // A route whose dynamic segments are not all known (e.g. the 404 for an unknown slug) can't be
  // translated: send the visitor to the other language's home instead of failing to render.
  const complete = (pathname.match(/\[(\w+)\]/g) ?? []).every((segment) => typeof params[segment.slice(1, -1)] === "string");
  const hrefFor = (locale: Locale) => {
    if (!complete) return "/" as ComponentProps<typeof Link>["href"];
    const slug = typeof params.slug === "string" ? translateSlug(pathname, params.slug, locale) : undefined;
    return { pathname, params: slug ? { ...params, slug } : params } as ComponentProps<typeof Link>["href"];
  };

  return (
    <nav aria-label={t("language")} data-testid={testId} className={cn("flex items-center gap-1", className)}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={hrefFor(locale)}
          locale={locale}
          hrefLang={locale}
          data-testid={`${testId}-${locale}`}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          onClick={onNavigate}
          className="group grid min-h-11 min-w-9 place-items-center"
        >
          <Flag
            locale={locale}
            className={cn(
              "transition-opacity duration-300",
              locale === current ? "ring-1 ring-fg/25 ring-offset-2 ring-offset-transparent" : "opacity-45 group-hover:opacity-100",
            )}
          />
          <span className="sr-only">{NAMES[locale]}</span>
        </Link>
      ))}
    </nav>
  );
}
