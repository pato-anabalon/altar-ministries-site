/**
 * Resources (client's first review, 11 Dec 2026): PDFs now; sermons only as a link to the YouTube
 * channel once its URL is confirmed (pending until then); audio and audiobooks are not published
 * for now. More kinds can be added here later. A file is { language, label, url } (a path in
 * public/ for small files, a Vercel Blob URL for heavy ones), paired EN/ES where possible; an empty
 * list says "coming soon".
 */
export const resourceCategories = [
  {
    id: "pdfs",
    name: { en: "PDFs", es: "PDFs" },
    description: {
      en: "Devotionals for our 21 days of fasting (2025 and 2026), free to read and share. The guides are in Spanish.",
      es: "Devocionales de nuestros 21 días de ayuno (2025 y 2026), gratuitos para leer y compartir.",
    },
    // The client's Canva exports, compressed; both guides are written in Spanish (the 2026 cover is bilingual).
    files: [
      {
        language: "es",
        label: { en: "21-day fasting guide, Aug–Sept 2026 (PDF, 1.1 MB)", es: "Guía de 21 días de ayuno, ago.–sept. 2026 (PDF, 1,1 MB)" },
        url: "/resources/guia-ayuno-21-dias-2026.pdf",
      },
      {
        language: "es",
        label: { en: "21 days of fasting, Sept–Oct 2025 (PDF, 0.4 MB)", es: "21 días de ayuno, sept.–oct. 2025 (PDF, 0,4 MB)" },
        url: "/resources/ayuno-21-dias-2025.pdf",
      },
    ],
  },
  {
    id: "sermons",
    name: { en: "Sermons", es: "Predicaciones" },
    description: { en: "Messages from our Sunday Experience.", es: "Mensajes de nuestra Experiencia del domingo." },
    files: [],
    // Shown once the client confirms the official YouTube channel (docs/PENDIENTES.md).
    status: "pending",
  },
];

/**
 * Governance framework (client documents AM-WEB-01…08, received 16 Dec 2026). A policy with a
 * `slug` has its own page, its text in src/content/policies/<id>.<locale>.mdx; the annual report is
 * a notice only. All are drafts (v0.1) awaiting trustee approval, so they stay pending: readable on
 * the test site, listed as "coming soon" in production. Both languages are the client's text.
 */
export const policies = [
  {
    id: "annual-report",
    name: { en: "Annual Report 2026–2027", es: "Informe anual 2026–2027" },
    summary: {
      en: "The Altar Ministries Annual Report 2026–2027 will be available on this page in mid-2027.",
      es: "El Informe anual 2026–2027 de Altar Ministries estará disponible en esta página a mediados de 2027.",
    },
    files: [],
  },
  {
    id: "corporate-governance",
    slug: { en: "corporate-governance", es: "gobierno-corporativo" },
    name: { en: "Corporate Governance", es: "Gobierno corporativo" },
    document: { code: "AM-WEB-03", version: "0.1", effective: "2026-12-12" },
    files: [],
    status: "pending",
  },
  {
    id: "child-safety",
    slug: { en: "child-safety", es: "proteccion-infantil" },
    name: { en: "Child Safety Policy", es: "Política de protección infantil" },
    document: { code: "AM-WEB-05", version: "0.1", effective: "2026-12-12" },
    files: [],
    status: "pending",
  },
  {
    id: "cookie-policy",
    slug: { en: "cookie-policy", es: "politica-de-cookies" },
    name: { en: "Cookie Policy", es: "Política de cookies" },
    document: { code: "AM-WEB-01", version: "0.1", effective: "2026-12-12" },
    files: [],
    status: "pending",
  },
  {
    id: "financial-charter",
    slug: { en: "financial-charter", es: "administracion-financiera" },
    name: { en: "Financial Charter", es: "Política de administración financiera" },
    document: { code: "AM-WEB-04", version: "0.1", effective: "2026-12-12" },
    files: [],
    status: "pending",
  },
  {
    id: "privacy-policy",
    slug: { en: "privacy-policy", es: "politica-de-privacidad" },
    name: { en: "Privacy Policy", es: "Política de privacidad" },
    document: { code: "AM-WEB-02", version: "0.1", effective: "2026-12-12" },
    files: [],
    status: "pending",
  },
  {
    id: "reporting-a-concern",
    slug: { en: "reporting-a-concern", es: "comunicar-una-inquietud" },
    name: { en: "Reporting a Concern", es: "Cómo comunicar una inquietud" },
    document: { code: "AM-WEB-06", version: "0.2", effective: null },
    files: [],
    status: "pending",
  },
  {
    id: "wills-and-bequests",
    slug: { en: "wills-and-bequests", es: "testamentos-y-legados" },
    name: { en: "Wills and Bequests", es: "Testamentos y legados" },
    document: { code: "AM-WEB-07", version: "0.1", effective: null },
    files: [],
    status: "pending",
  },
];
