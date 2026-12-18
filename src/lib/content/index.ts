import { z } from "zod";
import { beliefs } from "@/content/data/beliefs";
import { community } from "@/content/data/community";
import { events } from "@/content/data/events";
import { experiences } from "@/content/data/experiences";
import { gallery } from "@/content/data/gallery";
import { global } from "@/content/data/global";
import { history } from "@/content/data/history";
import { leaders } from "@/content/data/leaders";
import { ministries } from "@/content/data/ministries";
import { opportunities } from "@/content/data/opportunities";
import { pages } from "@/content/data/pages";
import { photos } from "@/content/data/photos";
import { policies, resourceCategories } from "@/content/data/resources";
import { values } from "@/content/data/values";
import type { Locale } from "@/i18n/routing";
import { isPublished, resolve } from "./localized";
import {
  communitySchema,
  eventSchema,
  experienceSchema,
  globalSchema,
  leadersSchema,
  milestoneSchema,
  ministrySchema,
  namedItemSchema,
  opportunitySchema,
  pagesSchema,
  photoSchema,
  policySchema,
  resourceCategorySchema,
} from "./schemas";

/**
 * The only door to site content. Pages call these getters and never read src/content directly,
 * so the source (TS/MDX today, a database tomorrow) can change without touching a page.
 * Everything is validated at import: a missing translation or malformed date fails the build.
 */
function parse<T extends z.ZodType>(name: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`Invalid content in src/content/data/${name}.ts:\n${z.prettifyError(result.error)}`);
  return result.data;
}

const content = {
  experiences: parse("experiences", z.array(experienceSchema), experiences),
  beliefs: parse("beliefs", z.array(namedItemSchema), beliefs),
  values: parse("values", z.array(namedItemSchema), values),
  leaders: parse("leaders", leadersSchema, leaders),
  history: parse("history", z.array(milestoneSchema), history),
  ministries: parse("ministries", z.array(ministrySchema), ministries),
  community: parse("community", z.array(communitySchema), community),
  global: parse("global", globalSchema, global),
  events: parse("events", z.array(eventSchema), events),
  opportunities: parse("opportunities", z.array(opportunitySchema), opportunities),
  pages: parse("pages", pagesSchema, pages),
  photos: parse("photos", z.array(photoSchema), photos),
  gallery: parse("gallery", z.array(photoSchema), gallery),
  resourceCategories: parse("resources", z.array(resourceCategorySchema), resourceCategories),
  policies: parse("resources", z.array(policySchema), policies),
};

export type PageKey = keyof typeof content.pages;

export function getPage<K extends PageKey>(key: K, locale: Locale) {
  return resolve(content.pages[key], locale);
}

/** Whether a page is published: phase 2 pages are pending until their material arrives. */
export function isPageLive(key: PageKey) {
  return isPublished(content.pages[key]);
}

export type PhotoId = (typeof photos)[number]["id"];

/** A congregation photo with its alt text in `locale`. Throws on an unknown id (caught at build). */
export function getPhoto(id: PhotoId, locale: Locale) {
  const photo = content.photos.find((item) => item.id === id);
  if (!photo) throw new Error(`Unknown photo "${id}" (src/content/data/photos.ts)`);
  return resolve(photo, locale);
}

/** The Home gallery photos, in display order, with alt text in `locale`. */
export function getGallery(locale: Locale) {
  return resolve(content.gallery, locale);
}

export function getExperiences(locale: Locale) {
  return resolve(content.experiences.filter(isPublished), locale);
}

export function getBeliefs(locale: Locale) {
  return resolve(content.beliefs, locale);
}

export function getValues(locale: Locale) {
  return resolve(content.values, locale);
}

export function getLeaders(locale: Locale) {
  const { senior, ...rest } = content.leaders;
  return resolve(
    {
      ...rest,
      // Unapproved bios are reviewed in development only.
      senior: senior.map(({ bioStatus, ...leader }) => ({ ...leader, bio: isPublished({ status: bioStatus }) ? leader.bio : null })),
    },
    locale,
  );
}

/** Dated milestones in order, then the ones still waiting for a date. */
export function getHistory(locale: Locale) {
  const sorted = content.history
    .filter(isPublished)
    .toSorted((a, b) => (a.date ?? "9999").localeCompare(b.date ?? "9999"));
  return resolve(sorted, locale);
}

/** A ministry with only its published sections (e.g. missionaries awaiting confirmation). */
function publishedMinistry(ministry: (typeof content.ministries)[number]) {
  return { ...ministry, sections: ministry.sections.filter(isPublished) };
}

export function getMinistries(locale: Locale) {
  return resolve(content.ministries.filter(isPublished).map(publishedMinistry), locale);
}

export function getMinistry(slug: string, locale: Locale) {
  const ministry = content.ministries.find((item) => isPublished(item) && item.slug[locale] === slug);
  return ministry ? resolve(publishedMinistry(ministry), locale) : null;
}

export function getCommunity(locale: Locale) {
  return resolve(content.community.filter(isPublished), locale);
}

export function getGlobal(locale: Locale) {
  const { churches, supporters, partners } = content.global;
  return resolve(
    { ...content.global, churches: churches.filter(isPublished), supporters: supporters.filter(isPublished), partners: partners.filter(isPublished) },
    locale,
  );
}

/** Splits published events at `now`: upcoming soonest first, past most recent first. */
export function getEvents(locale: Locale, now = new Date()) {
  const published = content.events.filter(isPublished);
  const isUpcoming = (event: (typeof published)[number]) => new Date(event.end ?? event.start) >= now;
  return {
    upcoming: resolve(published.filter(isUpcoming).toSorted((a, b) => a.start.localeCompare(b.start)), locale),
    past: resolve(published.filter((event) => !isUpcoming(event)).toSorted((a, b) => b.start.localeCompare(a.start)), locale),
  };
}

export function getEvent(slug: string, locale: Locale) {
  const event = content.events.find((item) => isPublished(item) && item.slug[locale] === slug);
  return event ? resolve(event, locale) : null;
}

export function getOpportunities(locale: Locale) {
  return resolve(content.opportunities.filter(isPublished), locale);
}

export function getResourceCategories(locale: Locale) {
  return resolve(content.resourceCategories.filter(isPublished), locale);
}

/** Every policy, with `live` set when its page is published (drafts are listed as coming soon in production). */
export function getPolicies(locale: Locale) {
  return resolve(
    content.policies.map((policy) => ({ ...policy, live: Boolean(policy.slug) && isPublished(policy) })),
    locale,
  );
}

export function getPolicy(slug: string, locale: Locale) {
  const policy = content.policies.find((item) => isPublished(item) && item.slug?.[locale] === slug);
  return policy ? resolve(policy, locale) : null;
}

/** Slugs to prerender per locale for the dynamic routes. */
export function getStaticSlugs(collection: "ministries" | "events" | "policies", locale: Locale) {
  return content[collection].filter(isPublished).flatMap((item) => (item.slug ? [item.slug[locale]] : []));
}
