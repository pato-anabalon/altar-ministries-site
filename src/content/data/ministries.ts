/**
 * Ministries shown in the grid (each opens as a modal with its own URL), in the client's order
 * (first review, 11 Dec 2026): Serve Together first, then Every Stage of Life. `slug` is the URL
 * segment per language. `summary: null` would mean the client has not supplied a description yet.
 * English copy is the client's; Spanish is Nodo's translation, pending client review.
 * Altar Global and Missions & Church Planting live under Global, not here.
 */
export const ministries = [
  {
    id: "pastoral-care",
    group: "serve",
    slug: { en: "pastoral-care", es: "cuidado-pastoral" },
    name: { en: "Pastoral Care", es: "Cuidado Pastoral" },
    summary: {
      en: "Pastoral care is core to our vision of reaching out. We visit people in their homes and care for them on a one-to-one basis. One of our senior leaders, ministers in training or church leaders will be available to visit you or meet with you and pray together.",
      es: "El cuidado pastoral es parte central de nuestra visión de alcanzar a otros. Visitamos a las personas en sus hogares y las acompañamos de forma personal. Uno de nuestros líderes principales, ministros en formación o líderes de la iglesia estará disponible para visitarte o reunirse contigo y orar juntos.",
    },
  },
  {
    id: "discipleship",
    group: "serve",
    slug: { en: "discipleship", es: "discipulado" },
    name: { en: "Discipleship", es: "Discipulado" },
    summary: {
      en: "We approach discipleship in a practical and participatory way through our Friday Home Experiences, where everyone has the opportunity to actively participate, share, learn and grow together in their relationship with Christ.",
      es: "Vivimos el discipulado de forma práctica y participativa en nuestras Experiencias en casa de los viernes, donde cada persona tiene la oportunidad de participar activamente, compartir, aprender y crecer junto a otros en su relación con Cristo.",
    },
  },
  {
    id: "worship-media",
    group: "serve",
    slug: { en: "worship-media", es: "adoracion-multimedia" },
    name: { en: "Worship & Media", es: "Adoración y Multimedia" },
    summary: {
      en: "Our worship team is currently growing. We welcome Spirit-filled worshippers with a heart to serve. If you are a musician or a singer, you are welcome. Our media team is also looking for volunteers to assist with video, live streaming, sound and screen presentations.",
      es: "Nuestro equipo de adoración está creciendo. Recibimos con alegría a adoradores llenos del Espíritu con un corazón dispuesto a servir. Si eres músico o cantas, eres bienvenido. Nuestro equipo de multimedia también busca voluntarios para ayudar con video, transmisión en vivo, sonido y presentaciones en pantalla.",
    },
  },
  {
    id: "hospitality-events",
    group: "serve",
    slug: { en: "hospitality-events", es: "hospitalidad-eventos" },
    name: { en: "Hospitality & Special Events", es: "Hospitalidad y Eventos Especiales" },
    summary: {
      en: "You are welcome to join our WhatsApp team and become part of the teams that organise our activities and special events. You can serve in an area that interests you, such as food and hospitality, welcoming people, parking or other areas of service that arise during each event.",
      es: "Te invitamos a sumarte a nuestro grupo de WhatsApp y ser parte de los equipos que organizan nuestras actividades y eventos especiales. Puedes servir en el área que te interese, como comida y hospitalidad, recibir a las personas, estacionamiento u otras áreas de servicio que surjan en cada evento.",
    },
  },
  {
    id: "missions-outreach",
    group: "serve",
    slug: { en: "missions-outreach", es: "misiones-evangelismo" },
    name: { en: "Missions & Outreach", es: "Misiones y Evangelismo" },
    summary: {
      en: "We have a heart for missions. Our current outreach as Altar is focused on one-to-one personal evangelism, and we are open to sharing the Gospel with everyone through every possible means.",
      es: "Tenemos un corazón por las misiones. Hoy, como Altar, nuestro evangelismo se centra en el trato personal, uno a uno, y estamos abiertos a compartir el Evangelio con todos por todos los medios posibles.",
    },
    // The missionaries we support. Pending until the client confirms how their names are written.
    sections: [
      {
        title: { en: "Anatole Sobogo", es: "Anatole Sobogo" },
        body: {
          en: "We are currently supporting Anatole Sobogo, senior pastor of Iglesia Bautista Agua Viva in Eldorado, Misiones, Argentina.",
          es: "Actualmente apoyamos a Anatole Sobogo, pastor principal de la Iglesia Bautista Agua Viva en Eldorado, Misiones, Argentina.",
        },
        photo: {
          src: "/images/missions/anatole-sobogo.avif",
          alt: { en: "Pastor Anatole Sobogo preaching", es: "El pastor Anatole Sobogo predicando" },
        },
        links: [{ label: { en: "Instagram", es: "Instagram" }, url: "https://www.instagram.com/anatolesobogo/" }],
        status: "pending",
      },
      {
        title: { en: "René and Gladis Crivello", es: "René y Gladis Crivello" },
        body: {
          en: "Our friends René and Gladis Crivello, from LAPET Pacific, whom we support through prayer in their calling to Fiji. Their next trips are in April and October 2027. They are pastors of “Casa de Edificadores” (CTHTN – UNGE Internacional), Rosario 2470, Villa Carlos Paz, Córdoba, Argentina.",
          es: "Nuestros amigos René y Gladis Crivello, de LAPET Pacific, a quienes apoyamos en oración en su llamado a Fiyi. Sus próximos viajes son en abril y octubre de 2027. Son pastores de “Casa de Edificadores” (CTHTN – UNGE Internacional), Rosario 2470, Villa Carlos Paz, Córdoba, Argentina.",
        },
        photo: {
          src: "/images/missions/rene-gladis-crivello.avif",
          alt: { en: "René and Gladis Crivello in front of a world map", es: "René y Gladis Crivello frente a un mapa del mundo" },
        },
        links: [{ label: { en: "Facebook", es: "Facebook" }, url: "https://www.facebook.com/rene.crivello.2025/" }],
        status: "pending",
      },
      {
        title: { en: "David and Denise Firman", es: "David y Denise Firman" },
        body: {
          en: "We also support David and Denise Firman in their calling to Australia.",
          es: "También apoyamos a David y Denise Firman en su llamado a Australia.",
        },
        photo: {
          src: "/images/missions/david-denise-firman.avif",
          alt: { en: "David and Denise Firman speaking at a church", es: "David y Denise Firman hablando en una iglesia" },
        },
        links: [
          { label: { en: "davidfirmanoficial.com", es: "davidfirmanoficial.com" }, url: "https://davidfirmanoficial.com" },
          { label: { en: "Instagram", es: "Instagram" }, url: "https://www.instagram.com/todonuevoencristorosario/" },
          { label: { en: "+54 9 341 275-1921", es: "+54 9 341 275-1921" }, url: "tel:+5493412751921" },
        ],
        status: "pending",
      },
    ],
  },
  {
    id: "kids",
    group: "people",
    slug: { en: "kids", es: "ninos" },
    name: { en: "Altar Kids", es: "Altar Kids" },
    summary: {
      en: "We have a lovely group of children who are eager to learn the Word of God. We are currently looking for more teachers and working towards establishing a dedicated children’s church. If you have a heart for children and a desire to serve in this ministry, we would love to welcome you to our team.",
      es: "Tenemos un hermoso grupo de niños con muchas ganas de aprender la Palabra de Dios. Estamos buscando más maestros y trabajando para formar una iglesia infantil propia. Si tienes un corazón por los niños y deseas servir en este ministerio, nos encantará recibirte en el equipo.",
    },
    // Client material, Dec 2026. Altar confirmed on 17 Dec 2026 that it holds the caregivers' permission
    // to publish these photos of the children (Child Safety Policy, section 5).
    photo: {
      src: "/images/ministries/kids-christmas-tree.avif",
      alt: {
        en: "Seven smiling children sitting on the floor in front of a Christmas tree",
        es: "Siete niños sonrientes sentados en el suelo frente a un árbol de Navidad",
      },
    },
    gallery: [
      {
        src: "/images/ministries/kids-st-stephens.avif",
        alt: {
          en: "Two girls in party dresses standing outside St Stephen’s",
          es: "Dos niñas con vestidos de fiesta frente a St Stephen’s",
        },
      },
      {
        src: "/images/ministries/kids-sanctuary.avif",
        alt: {
          en: "Children gathered with a leader at the front of the church",
          es: "Niños reunidos con una líder al frente de la iglesia",
        },
      },
      {
        src: "/images/ministries/kids-thank-you-card-4x5.avif",
        alt: {
          en: "A child’s hand-drawn card: “Thank you for telling me about God”, with flowers and a star sticker saying “You are a star”",
          es: "Una tarjeta dibujada por un niño: “Thank you for telling me about God” (Gracias por hablarme de Dios), con flores y una estrella que dice “You are a star”",
        },
      },
    ],
  },
  {
    id: "youth",
    group: "people",
    slug: { en: "youth", es: "jovenes" },
    name: { en: "Youth Ministry", es: "Ministerio de Jóvenes" },
    summary: {
      en: "Youth Ministry was born in our hearts many years ago, and we are actively praying for a couple to take on this beautiful task. We are currently looking for a youth minister with a heart and a calling to work with teenagers and young adults, helping them grow in their faith and relationship with Christ.",
      es: "El ministerio de jóvenes nació en nuestro corazón hace muchos años, y estamos orando activamente por un matrimonio que asuma esta hermosa tarea. Buscamos un ministro de jóvenes con corazón y llamado para trabajar con adolescentes y jóvenes adultos, ayudándolos a crecer en su fe y en su relación con Cristo.",
    },
  },
  {
    id: "women",
    group: "people",
    slug: { en: "women", es: "mujeres" },
    name: { en: "Women’s Ministry", es: "Ministerio de Mujeres" },
    summary: {
      en: "The women of our church gather throughout the week for different activities, usually on Tuesdays, Wednesdays or Thursdays, meeting in homes and cafés across the city. These gatherings provide opportunities to connect, share life, encourage one another and grow together in faith.",
      es: "Las mujeres de nuestra iglesia se reúnen durante la semana para distintas actividades, por lo general los martes, miércoles o jueves, en casas y cafés de la ciudad. Estos encuentros son una oportunidad para conectarse, compartir la vida, animarse unas a otras y crecer juntas en la fe.",
    },
  },
  {
    id: "men",
    group: "people",
    slug: { en: "men", es: "hombres" },
    name: { en: "Men’s Ministry", es: "Ministerio de Hombres" },
    summary: {
      en: "Our Men’s Ministry is still in its early stages. We have gathered on a few occasions, and we are praying and believing that God will raise up a man with a calling to lead and develop this ministry.",
      es: "Nuestro ministerio de hombres todavía está en sus comienzos. Nos hemos reunido en algunas ocasiones, y estamos orando y creyendo que Dios levantará a un hombre con el llamado a liderar y desarrollar este ministerio.",
    },
  },
];
