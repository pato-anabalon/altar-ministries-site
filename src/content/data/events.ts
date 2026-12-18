/**
 * Events. `start` is ISO 8601 with the Auckland offset; `precision` says how much of it is known
 * ("month" for past events with only a month). Upcoming vs past is decided at build time, and the
 * daily revalidation moves events across. An optional long description lives in
 * src/content/events/<id>.<locale>.mdx.
 */
export const events = [
  {
    // Poster from the client (design-source/events/all-for-love.jpg); programme and Eventfinda listing
    // from the client's answers (17 Dec 2026). The Christmas dinner is part of this event.
    id: "todo-por-amor-2026",
    slug: { en: "todo-por-amor-2026", es: "todo-por-amor-2026" },
    title: { en: "Todo por Amor", es: "Todo por Amor" },
    start: "2026-12-19T16:00:00+13:00",
    precision: "datetime",
    location: {
      en: "St Stephen’s Presbyterian Church, 65 Jervois Road, Ponsonby",
      es: "St Stephen’s Presbyterian Church, 65 Jervois Road, Ponsonby",
    },
    summary: {
      en: "All for Love: the story that changed the world. A Christmas musical in Spanish and English.",
      es: "La historia que cambió el mundo. Un musical navideño en español e inglés.",
    },
    image: {
      src: "/images/events/todo-por-amor.avif",
      alt: {
        en: "Poster for “Todo por Amor – All for Love: the story that changed the world”, a red velvet bow around a line drawing of Mary holding the baby Jesus; Saturday 19 December 2026, 4 pm, St Stephen’s Presbyterian Church",
        es: "Afiche de “Todo por Amor – La historia que cambió el mundo”: un lazo de terciopelo rojo alrededor de un dibujo de línea de María con el niño Jesús; sábado 19 de diciembre de 2026, 16 h, St Stephen’s Presbyterian Church",
      },
      width: 1350,
      height: 1687,
    },
    links: [
      {
        label: { en: "Event listing on Eventfinda", es: "Ficha del evento en Eventfinda" },
        url: "https://www.eventfinda.co.nz/2026/todo-por-amor-the-story-that-changed-the-world/auckland/ponsonby",
      },
    ],
  },
  {
    // Client's first review (11 Dec 2026) and the invitation flyer.
    id: "church-opening-2026",
    slug: { en: "church-opening-2026", es: "inauguracion-iglesia-2026" },
    title: { en: "Church Inaugural Service “Brazos Abiertos”", es: "Servicio inaugural “Brazos Abiertos”" },
    start: "2026-06-06T14:30:00+12:00",
    precision: "datetime",
    location: {
      en: "St Stephen’s, 65 Jervois Road, Ponsonby",
      es: "St Stephen’s, 65 Jervois Road, Ponsonby",
    },
    summary: {
      en: "God is good! We had an amazing harvest from this event, and now we are enjoying the fruits of it.",
      es: "¡Dios es bueno! Este evento trajo una cosecha maravillosa y hoy estamos disfrutando de sus frutos.",
    },
    image: {
      src: "/images/events/brazos-abiertos.avif",
      alt: {
        en: "Invitation to “Brazos Abiertos”, Altar Ministries’ inaugural service at St Stephen’s, Ponsonby, on Saturday 6 June 2026 at 2.30 pm",
        es: "Invitación a “Brazos Abiertos”, el servicio inaugural de Altar Ministries en St Stephen’s, Ponsonby, el sábado 6 de junio de 2026 a las 14.30 h",
      },
      width: 1071,
      height: 756,
    },
  },
];
