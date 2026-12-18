/**
 * Our History timeline. `date` is ISO (year, year-month or full date) and drives order;
 * `dateLabel` is what visitors read. Undated milestones go last until the client confirms them.
 * Dates and wording from the client's answers (17 Dec 2026).
 */
export const history = [
  {
    id: "ahipara-camp",
    date: "2024-01",
    dateLabel: { en: "January 2024", es: "Enero 2024" },
    description: {
      en: "Altar Ministries is born in God’s heart during a camp in Ahipara, “Sacred Fire”.",
      es: "Altar Ministries nace en el corazón de Dios durante un campamento en Ahipara, “Fuego Sagrado”.",
    },
  },
  {
    id: "first-gatherings",
    date: "2024-04-01",
    dateLabel: { en: "1 April 2024", es: "1 abril 2024" },
    description: {
      en: "We begin gathering at Juan Pablo and Natalie’s home in Avondale, with regular gatherings on Fridays.",
      es: "Comenzamos a reunirnos en casa de Juan Pablo y Natalie, en Avondale, con encuentros regulares los viernes.",
    },
  },
  {
    id: "first-prayer-meeting",
    date: "2024-07-31",
    dateLabel: { en: "31 July 2024", es: "31 julio 2024" },
    description: {
      en: "Our first prayer meeting at 65 Jervois Road, gathered by candlelight.",
      es: "Nuestra primera reunión de oración en 65 Jervois Road, a la luz de las velas.",
    },
  },
  {
    id: "nexus-initiative",
    date: "2024-10-16",
    dateLabel: { en: "16 October 2024", es: "16 octubre 2024" },
    description: {
      en: "First board meeting of Nexus Initiative Trust. Its first resolution establishes Altar Ministries, recorded in signed minutes with everyone present as witnesses.",
      es: "Primera reunión de la junta de Nexus Initiative Trust. Su primera resolución establece Altar Ministries, registrada en actas firmadas con todos los presentes como testigos.",
    },
  },
  {
    // The client wrote "Charities Commission"; registrations have been approved by Charities Services since 2012.
    id: "charity-registration",
    date: "2024-10-21",
    dateLabel: { en: "21 October 2024", es: "21 octubre 2024" },
    description: {
      en: "Charities Services approves Nexus Initiative Trust’s registration as a charity.",
      es: "Charities Services aprueba el registro de Nexus Initiative Trust como entidad benéfica.",
    },
  },
];
