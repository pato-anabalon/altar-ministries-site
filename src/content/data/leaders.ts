/**
 * Leadership (institutional profile 2026 + prototype). Photos are not supplied yet (placeholder).
 * Bios are marked pending: the client still has to approve the institutional wording.
 */
export const leaders = {
  senior: [
    {
      id: "juan-pablo-dadah",
      name: "Juan Pablo Dadah",
      roles: {
        en: "Strategy, logistics, sound, teaching and prophetic activation.",
        es: "Estrategia, logística, sonido, enseñanza y activación profética.",
      },
      bio: {
        en: "Juan Pablo holds a Bachelor of Engineering in Electrical Engineering and a Bachelor of Engineering in Electronic Engineering. He previously served on the board of Cristo Viene Ministries in Auckland.",
        es: "Juan Pablo tiene dos títulos de ingeniería, en Ingeniería Eléctrica y en Ingeniería Electrónica. Integró la junta de Cristo Viene Ministries en Auckland.",
      },
      bioStatus: "pending",
      photo: null,
    },
    {
      id: "natalie-molina",
      name: "Natalie Margarita Molina Jaque",
      roles: {
        en: "Strategy, worship, teaching, pastoral care and administration.",
        es: "Estrategia, adoración, enseñanza, cuidado pastoral y administración.",
      },
      bio: {
        en: "Natalie holds a Bachelor of Commerce and a Bachelor of Laws.",
        es: "Natalie tiene un Bachelor of Commerce y un Bachelor of Laws.",
      },
      bioStatus: "pending",
      photo: null,
    },
  ],
  // Client's first review (11 Dec 2026): the elders line was removed; ministers in training only.
  ministersInTraining: ["Ricardo Salas", "Mónica Díaz"],
};
