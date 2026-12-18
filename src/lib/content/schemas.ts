import { z } from "zod";
import { localized, localizedText, status, text } from "./localized";

/** URL segment: lowercase ASCII words joined by hyphens (no accents, so URLs stay clean). */
const slugText = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase ASCII words joined by hyphens");
const id = slugText;

const titledText = z.object({ title: localizedText, body: localizedText }).strict();

/** An image under /public with its alt text in both languages. */
const imageSchema = z
  .object({ src: z.string().regex(/^\/images\/[\w/.-]+\.(avif|webp|jpe?g|png)$/), alt: localizedText })
  .strict();

/** An outbound link: a web URL, or tel:/mailto:. */
const linkSchema = z
  .object({ label: localizedText, url: z.string().regex(/^(https:\/\/|tel:\+?\d|mailto:)\S+$/, "url must be https://, tel: or mailto:") })
  .strict();

export const experienceSchema = z
  .object({
    id,
    name: localizedText,
    summary: localizedText,
    schedule: localizedText.optional(),
    location: localizedText.optional(),
    /** The language the gathering is held in. */
    language: localizedText.optional(),
    details: localizedText.optional(),
    status,
  })
  .strict();

export const namedItemSchema = z.object({ id, name: localizedText, description: localizedText }).strict();

export const leadersSchema = z
  .object({
    senior: z.array(
      z
        .object({
          id,
          name: text,
          roles: localizedText,
          bio: localizedText.nullable(),
          bioStatus: status,
          /** Path under /public once supplied; null renders a placeholder. */
          photo: text.nullable(),
        })
        .strict(),
    ),
    ministersInTraining: z.array(z.object({ name: text, /** Path under /public; null shows the name alone. */ photo: text.nullable() }).strict()),
  })
  .strict();

export const milestoneSchema = z
  .object({
    id,
    date: z
      .string()
      .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, "date must be YYYY, YYYY-MM or YYYY-MM-DD")
      .nullable(),
    dateLabel: localizedText,
    description: localizedText,
    status,
  })
  .strict();

export const ministrySchema = z
  .object({
    id,
    group: z.enum(["people", "serve"]),
    slug: localized(slugText),
    name: localizedText,
    /** null = description not supplied yet (shown as "coming soon", never invented). */
    summary: localizedText.nullable(),
    /** A 16:9 picture for the ministry's modal and page; without one it shows a placeholder. */
    photo: imageSchema.optional(),
    /** More pictures at 4:5, shown as a strip below the main photo. */
    gallery: z.array(imageSchema).default([]),
    /** Further blocks (e.g. the missionaries under Missions & Outreach), each optionally with a photo and links. */
    sections: z
      .array(
        z
          .object({ title: localizedText, body: localizedText, photo: imageSchema.optional(), links: z.array(linkSchema).default([]), status })
          .strict(),
      )
      .default([]),
    status,
  })
  .strict();

export const communitySchema = z
  .object({ id, title: localizedText, body: localizedText, /** Shown in the Community page's photo grid; none = a placeholder. */ photo: imageSchema.optional(), status })
  .strict();

export const globalSchema = z
  .object({
    community: titledText,
    altarGlobal: titledText,
    missions: titledText,
    /** Our Churches (phase 2): formally established churches, once their details are approved. */
    churches: z.array(
      z.object({ id, name: text, location: localizedText, summary: localizedText.optional(), url: z.url().optional(), status }).strict(),
    ),
    /** Supporters (phase 2): names and logos the client has permission to show. */
    supporters: z.array(
      z
        .object({
          id,
          name: text,
          /** Path under /public; null shows the name alone. */
          logo: text.nullable(),
          url: z.url().optional(),
          status,
        })
        .strict(),
    ),
    partners: z.array(
      z
        .object({ id, name: text, description: localizedText.optional(), url: z.url().optional(), status })
        .strict(),
    ),
  })
  .strict();

/** An approved opening (phase 2): what it is and how to apply. */
export const opportunitySchema = z
  .object({ id, title: localizedText, summary: localizedText, applyUrl: z.url().optional(), status })
  .strict();

export const eventSchema = z
  .object({
    id,
    slug: localized(slugText),
    title: localizedText,
    /** ISO 8601 with offset, e.g. 2026-12-19T16:00:00+13:00 (Auckland). */
    start: z.iso.datetime({ offset: true }),
    end: z.iso.datetime({ offset: true }).optional(),
    /** How much of `start` is known: past events sometimes only have a month. */
    precision: z.enum(["datetime", "day", "month"]),
    summary: localizedText.optional(),
    location: localizedText.optional(),
    /** Poster or photo at its own ratio (posters are never cropped), shown in lists and on the event's page. */
    image: imageSchema.extend({ width: z.number().int().positive(), height: z.number().int().positive() }).optional(),
    /** Outside pages for the event, e.g. its Eventfinda listing. */
    links: z.array(linkSchema).default([]),
    status,
  })
  .strict();

/** A downloadable or playable file in one language: served from public/ (a site path) or Vercel Blob (a URL). */
const fileSchema = z.object({ language: z.enum(["en", "es"]), label: localizedText, url: z.union([z.url(), z.string().regex(/^\/[\w./-]+$/)]) }).strict();

export const resourceCategorySchema = z
  .object({
    id,
    name: localizedText,
    description: localizedText,
    files: z.array(fileSchema),
    /** An external home for the category (e.g. the YouTube channel for sermons). */
    link: linkSchema.optional(),
    status,
  })
  .strict();

export const policySchema = z
  .object({
    id,
    /** Set when the policy has its own page (text in src/content/policies/<id>.<locale>.mdx). */
    slug: localized(slugText).optional(),
    name: localizedText,
    /** A short notice shown in the list instead of a page (e.g. the annual report's due date). */
    summary: localizedText.optional(),
    /** The client's document reference; `effective` is null while no date is set. */
    document: z.object({ code: z.string().regex(/^AM-WEB-\d{2}$/), version: z.string(), effective: z.iso.date().nullable() }).strict().optional(),
    files: z.array(fileSchema),
    status,
  })
  .strict();

export const photoSchema = imageSchema.extend({ id });

const pageCopy = z.object({ title: localizedText, intro: localizedText.optional(), status }).catchall(localizedText);

export const pagesSchema = z
  .object({
    home: pageCopy,
    visit: pageCopy,
    about: pageCopy,
    history: pageCopy,
    dna: pageCopy,
    leadership: pageCopy,
    ministries: pageCopy,
    community: pageCopy,
    global: pageCopy,
    events: pageCopy,
    resources: pageCopy,
    newsletters: pageCopy,
    policies: pageCopy,
    contact: pageCopy,
    give: pageCopy,
    opportunities: pageCopy,
    bookshop: pageCopy,
    churches: pageCopy,
    supporters: pageCopy,
  })
  .strict();
