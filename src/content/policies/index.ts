import type { MDXContent } from "mdx/types";

/**
 * The text of each policy page, as MDX per language next to this file, registered by policy id.
 * The client's own text in both languages (AM-WEB-01…07); the trustees' internal review notes are
 * not published. Kept as an explicit map so a missing translation is a type error.
 */
type Body = () => Promise<{ default: MDXContent }>;

export const policyBodies: Record<string, { en: Body; es: Body }> = {
  "child-safety": { en: () => import("./child-safety.en.mdx"), es: () => import("./child-safety.es.mdx") },
  "cookie-policy": { en: () => import("./cookie-policy.en.mdx"), es: () => import("./cookie-policy.es.mdx") },
  "corporate-governance": { en: () => import("./corporate-governance.en.mdx"), es: () => import("./corporate-governance.es.mdx") },
  "financial-charter": { en: () => import("./financial-charter.en.mdx"), es: () => import("./financial-charter.es.mdx") },
  "privacy-policy": { en: () => import("./privacy-policy.en.mdx"), es: () => import("./privacy-policy.es.mdx") },
  "reporting-a-concern": { en: () => import("./reporting-a-concern.en.mdx"), es: () => import("./reporting-a-concern.es.mdx") },
  "wills-and-bequests": { en: () => import("./wills-and-bequests.en.mdx"), es: () => import("./wills-and-bequests.es.mdx") },
};
