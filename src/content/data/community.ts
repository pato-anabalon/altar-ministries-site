/**
 * Community support programmes (client prototype). Photos from the client's December 2026 set;
 * programmes without one show a placeholder on the Community page. Migrant support and other
 * charities carry general church photos meanwhile (chosen by Nodo, 18 Dec 2026) until the client
 * sends pictures of those programmes (docs/CONSULTAS-CLIENTE.md).
 */
export const community = [
  {
    id: "pantry",
    title: { en: "Church Pantry", es: "Despensa de la iglesia" },
    body: {
      en: "We receive donated bread every week and share it through community groups and the Church Pantry. Ask us how to receive bread or help distribute it.",
      es: "Recibimos pan donado cada semana y lo compartimos por medio de grupos comunitarios y la despensa de la iglesia. Consúltanos cómo recibir pan o ayudar a repartirlo.",
    },
    photo: {
      src: "/images/church/pantry.avif",
      alt: {
        en: "A volunteer at the Church Pantry cupboard, its shelves stocked with bags of donated bread",
        es: "Una voluntaria junto al mueble de la despensa de la iglesia, con bolsas de pan donado en las repisas",
      },
    },
  },
  {
    id: "christmas-dinner",
    title: { en: "Christmas Dinner", es: "Cena de Navidad" },
    body: {
      en: "Part of Todo por Amor on Saturday, 19 December 2026: after the musical we share dinner with everyone attending and give gifts to the children. All welcome.",
      es: "Parte de Todo por Amor, el sábado 19 de diciembre de 2026: después del musical compartimos una cena con todos los asistentes y entregamos regalos a los niños. Todos son bienvenidos.",
    },
    photo: {
      src: "/images/gallery/christmas-table.avif",
      alt: {
        en: "The Christmas Experience: the church shares a meal at a long table decorated with greenery",
        es: "La Christmas Experience: la iglesia comparte una comida en una mesa larga decorada con ramas verdes",
      },
    },
  },
  {
    id: "kids-presents",
    title: { en: "Kids Presents", es: "Regalos para niños" },
    body: {
      en: "At our end-of-year celebration, we give a gift to each child who attends. You can donate to sponsor a gift for a child. If you need a receipt, include KIDS-EOY as the reference on your donation.",
      es: "En nuestra celebración de fin de año, entregamos un regalo a cada niño que asiste. Puedes hacer una donación para apadrinar el regalo de un niño. Si necesitas un recibo, incluye KIDS-EOY como referencia en tu donación.",
    },
    photo: {
      src: "/images/community/kids-presents.avif",
      alt: {
        en: "A boy holds his Christmas present while the other children watch from the floor",
        es: "Un niño sostiene su regalo de Navidad mientras los demás niños miran sentados en el suelo",
      },
    },
  },
  {
    id: "migrant-support",
    title: { en: "Migrant and practical support", es: "Acompañamiento a migrantes y apoyo práctico" },
    body: {
      en: "We walk alongside people as they settle in New Zealand, offering emotional support and practical help with the challenges of migration and everyday life.",
      es: "Acompañamos a las personas en su integración a la vida en Nueva Zelanda, ofreciendo cuidado emocional y apoyo práctico ante los desafíos de la migración y de la vida cotidiana.",
    },
    // Stand-in until the client sends a photo of this programme.
    photo: {
      src: "/images/community/church-selfie.avif",
      alt: { en: "Friends smiling together for a selfie among the church pews", es: "Un grupo de amigos sonríe para una selfie entre las bancas de la iglesia" },
    },
  },
  {
    id: "other-charities",
    title: { en: "Supporting other charities", es: "Apoyo a otras organizaciones benéficas" },
    body: { en: "We also contribute to several other charities.", es: "También contribuimos con otras organizaciones benéficas." },
    // Stand-in until the client sends a photo of this programme.
    photo: {
      src: "/images/community/christmas-2025.avif",
      alt: {
        en: "Christmas 2025: people serving at a table with a Merry Christmas cake",
        es: "Navidad 2025: personas sirviendo junto a una mesa con una torta de Merry Christmas",
      },
    },
  },
];
