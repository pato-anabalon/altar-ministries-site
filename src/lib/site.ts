/** Site-wide facts. Temporary values are marked; see docs/PENDIENTES.md. */
export const site = {
  name: "Altar Ministries",
  url: "https://altar.org.nz",
  /** Confirmed by the client (2026-11-22). */
  email: "contact@altar.org.nz",
  instagram: "https://www.instagram.com/altar.ministries/",
  /** Official YouTube channel (client, 17 Dec 2026). Online Experiences run on YouTube or Zoom; the
   * link for each one is shared in the "Altar Experience" WhatsApp group. */
  streamUrl: "https://www.youtube.com/@AltarMinistriesorg",
  /** Sunday Experience venue (from the client's prototype, 2026-11-20). */
  venue: {
    name: "St Stephen's Presbyterian Church",
    streetAddress: "65 Jervois Road",
    suburb: "Ponsonby, Auckland",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=St+Stephen%27s+Presbyterian+Church%2C+65+Jervois+Road%2C+Ponsonby%2C+Auckland",
  },
  /** Sunday Experience in 24 h Auckland time, for structured data (the pages show `pages.visit` times). */
  sunday: { coffee: "12:00", start: "13:00", end: "15:00" },
  /** Phone numbers as the client writes them; `href` is the dialable form. */
  phones: [
    // Client's first review (11 Dec 2026): the freephone only, with its digits.
    { id: "freephone", label: "0800 ALTAR NZ (0800 258 2769)", href: "tel:+648002582769" },
  ],
  /** The message shown on the Home (client, 18 Dec 2026); thumbnail saved locally from YouTube. */
  latestMessage: { youtubeId: "_rLeIIEVhVk", title: "Altar Experience - Fasting closure", thumbnail: "/images/messages/fasting-closure.avif" },
  /** Donations and offerings by bank deposit (client, 18 Dec 2026). */
  giving: { accountName: "Nexus Initiative Trust", accountNumber: "06-0878-0929408-00" },
  /** Footer credit link; the surrounding words ("Built with 💚 by") are translated in messages. */
  credit: { label: "Nodo.co.nz", href: "https://nodo.co.nz" },
} as const;
