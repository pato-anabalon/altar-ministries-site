# Altar Ministries — Plan de implementación

Versión 1 · 2026-11-20 · Ver también [PENDIENTES.md](./PENDIENTES.md)

- **Dominio:** https://altar.org.nz
- **Repo:** https://github.com/pato-anabalon/altar-ministries-site
- **Instagram:** https://www.instagram.com/altar.ministries/
- **Correo (temporal):** contact@altar.org.nz

---

## 1. Dirección de diseño

### Conceptos de marca (concept board)
Majestic · Intimate · Peaceful · Minimalist · Dynamic & Alive · **Contracultura** ("lo opuesto a una mega church: familiar, íntimo pero majestuoso").
Motivo visual: el edificio de St Stephen's (arcos ojivales, rosetón, vitrales, madera). El arco ya vive en la "A" del logo.

### Qué tomamos de cada referencia
| Referencia | Tomamos | Evitamos |
|---|---|---|
| **Bridgetown** (principal) | Tipografía enorme, hero con foto de vitrales a sangre, bloques editoriales foto-grilla + texto con horarios/ubicación, frase-manifiesto sobre foto full-bleed, mucho aire | — |
| **New Life Oxnard** | Barra de info bajo el hero (horario · dirección · cómo llegar), horarios gigantes tipográficos sobre fondo oscuro, lista de valores como tipografía, tira de fotos, cards de "lo último" | Exceso de elementos flotantes |
| **Gas Street** | Fondo off-white cálido + casi-negro, frase de creencia + 2 fotos, trío "Connect" (Soy nuevo / Planifica tu visita / Próximos eventos), sección oscura de mensajes con video, CTA dual (Plan a visit / Join online) | Botón flotante permanente |
| **Elevation** | "Find the right experience for you" → patrón para nuestras *Experiences* | Estética dark/carruseles de campaña, tono megaiglesia |
| **Hillsong** | Idea de mapa para la red Global (fase 2) | Look genérico |

**Resumen:** editorial, sobrio y fotográfico. La majestad viene de la escala tipográfica y del espacio, no de efectos.

### Paleta (tokens)
| Token | Hex | Uso |
|---|---|---|
| `green` | #1B3D2D | Marca: hero, secciones destacadas, CTA primario, logo |
| `cream` | #EFEBD2 | Fondo principal |
| `white` | #FFFFFF | Cards, modales, texto sobre verde/foto |
| `ink` | #000000 | Títulos y texto; secciones oscuras (Resources, horarios) |
| `stone` | #4B4943 | Texto secundario, metadatos, bordes |

- Contrastes verificados (AA): ink/cream 17.5 · stone/cream 7.5 · cream/green 10 · white/green 12.
- cream vs white = 1.2 → las cards blancas sobre crema llevan borde `stone/15` o sombra suave.
- Sin color de acento: CTAs en verde/crema. Derivar tintes de `green` (hover, bordes) con `color-mix`.

#### Luz de vitral (solo `page-header`)
Tomados de los vitrales de la iglesia (visita del 29-11-2026). **Uso exclusivo:** el fondo animado del `page-header` de las páginas internas. Hay tres propuestas guardadas, se elige con `GLASS` en `PageHeader.tsx` (activa: **rosetón con su luz**, en prueba):
1. `GlassLight`: luz de colores cayendo sobre la pared crema (muy sutil sobre crema).
2. `RoseWindow`: el rosetón real de la iglesia. Una cruz griega dentro de una retícula de piedra: cuatro paños centrales con flor (capullo ámbar, hojas menta), dos lancetas por brazo, una lanceta en cada diagonal con un trébol a cada lado contra el borde. Las lancetas llevan cuadros emplomados rosa y menta dentro de un borde de vidrio claro. Un sol bajo gira detrás (28 s por vuelta): cada paño se ilumina al pasar la luz y un resplandor de día se mueve por el vidrio claro. En el cuadro fijo la luz viene de arriba a la izquierda. Desde `xl` a plena intensidad, con el borde izquierdo después del ancho del intro (68ch ≈ 63rem) para no quedar detrás del texto; más angosto, un fragmento tenue (40 %) arriba a la derecha. Nunca en texto, botones, bordes, superficies ni otras secciones; el resto del sitio sigue sin color de acento.
3. `RoseWindow withLight` (activa): el rosetón a la derecha y la luz que deja pasar. Cinco haces de colores (ámbar, rosa, menta, azul) salen del centro del vitral y se abren en abanico hacia el centro y la izquierda, inclinados hacia abajo; cada uno se mece un poco y respira desfasado. El color va mezclado con blanco para que se lea como luz sobre la pared y no como pintura, y se desvanece antes de llegar al texto.

| Token | Hex | Vidrio |
|---|---|---|
| `--glass-blue` | #3F6FE0 | Azul cobalto de las lancetas |
| `--glass-amber` | #E8B54A | Luz ámbar/amarilla sobre los muros |
| `--glass-rose` | #C46AA8 | Rosa-púrpura de los paños |
| `--glass-mint` | #74C69D | Verde menta de los cuadros emplomados del rosetón |

- `GlassLight`: haces de luz difuminados con remate ojival, inclinados como el sol bajo; GSAP los desplaza y hace "respirar" su opacidad en ciclos largos (19–37 s) desfasados, así el color cambia donde se cruzan sin animar colores (solo transform/opacity). Se pausa fuera de pantalla; con movimiento reducido queda el cuadro fijo.
- La luz más intensa cae a la derecha y se desvanece hacia abajo, lejos del H1 y del intro, para mantener el contraste AA.
- Definidos en `.altar-glass` (`globals.css`), no en `@theme`: no existen utilidades Tailwind para ellos. `src/lib/glass.test.ts` falla si aparecen fuera de `GlassLight`/`RoseWindow` o si estos se usan fuera de `PageHeader`.

### Tipografía
| Rol | Fuente | Uso |
|---|---|---|
| Display | **TAN Mon Cheri** (`src/app/fonts/tan-mon-cheri-regular.woff2`) | Wordmark "ALTAR" en grande, H1, horarios gigantes. **Siempre en mayúsculas**: su "t" minúscula es una "i" con destello y sin travesaño ("Christ" se lee "Chrisi"); no hay glifo alternativo |
| Secundaria | **Playfair Display** (Google Fonts) | H2, H3, citas, entradillas. Sin eyebrows (etiquetas sobre títulos). TAN Tangkiwood se descartó en diciembre de 2026: se veía demasiado rara en los H3 |
| Cuerpo/UI | **Inter** (Google Fonts, variable; usar peso 300 light para párrafos) | Párrafos, navegación, formularios |

Todas cargadas con `next/font/local` / `next/font/google` (self-hosted, `display: swap`, preload solo de la display). Ambas fuentes TAN cubren tildes, ñ y ¿¡.

### Logo
- **Header y footer:** imagen PNG con transparencia (`public/images/logo/6-9-logo.png`; la variante cambia solo de color).
  - 6 = negro · 7 = blanco · 8 = crema · 9 = verde. Elegir según fondo.
- **Logo en grande** (hero, cierres, piezas especiales): texto "ALTAR" en vivo con TAN Mon Cheri (sin la onda de la A por ahora).
- Pendiente fase 2: vectorizar a SVG.

### Firma Nodo: Preloader → Hero

Secuencia continua (sello de los sitios Nodo: preloader + transición + hero de impacto). Referencia de mecánica: https://image-showcase-pro-by-os.framer.website/

1. **Preloader** (pantalla `green`): "ALTAR" en TAN Mon Cheri aparece letra a letra; "MINISTRIES" debajo (Inter, espaciado que se cierra).
2. **Transición:** detrás de ALTAR se abre una **ventana en forma de cruz latina** (máscara SVG) que crece desde el cruce de sus brazos hasta coincidir con la ventana del hero; el verde se desvanece y las letras del hero quedan en la misma posición exacta.
3. **Hero (pinned, ~150–200vh, scrub):**
   - Fondo: Auckland al atardecer (skyline con Sky Tower) o St Stephen's.
   - Centro: ventana en cruz con la foto de la cruz y el haz de luz, **detrás** de "ALTAR". Tres cruces alineadas: la T de ALTAR, la cruz de la foto y la ventana (mismo palo y mismo travesaño, medidos en vivo con las métricas de la fuente).
   - Al scrollear: "AL" y "AR" se separan, la T baja con la cruz de la foto mientras se desvanece, la ventana se abre hasta pantalla completa (la cruz se convierte en rectángulo) y Auckland se desvanece.
   - La forma es configurable: `HERO_WINDOW_SHAPE = "cross" | "arch"` en `src/lib/motion/windowShape.ts` (tamaño: `CROSS_SCALE`).
   - Al final: "A church in Ponsonby, Auckland" + CTAs *Plan your visit* / *Watch online*.
4. Justo después: InfoBar (horario · dirección · cómo llegar).

**Reglas** (mismo patrón que life-painting `LifePaintingPreloader`):
- Una vez por sesión (`data-*` en `<html>` + sessionStorage), watchdog de arranque y deadline duro.
- `prefers-reduced-motion`: sin preloader, hero estático a pantalla completa.
- LCP: imagen de fondo con `priority`, AVIF comprimido; el preloader no bloquea la carga.
- Mobile: misma secuencia con arco vertical; pin más corto.

**Imágenes del hero (a generar/conseguir)**
- Ventana del hero (revisión del cliente, 11-12-2026): fotos reales de St Stephen's en vez de la cruz de IA. Escritorio (desde el 16-12-2026): la fachada (`church-desktop.jpg`); la cruz es el parteluz central de la ventana de cuatro luces y su fila superior de travesaños, que cae ~11° hacia la derecha porque la fachada se ve en ángulo. Teléfono: el rosetón (la cruz son sus parteluces centrales). Medidas en `src/lib/motion/crossAlign.ts`.
- Fondo Auckland: preferir foto real con licencia (Unsplash) sobre IA.
- No usar IA para el edificio ni la congregación (autenticidad).

### Footer: crédito Nodo
"Built with 💚 by Nodo.co.nz" (ES: "Hecho con 💚 por Nodo.co.nz"), link a https://nodo.co.nz en pestaña nueva, `aria-label` descriptivo y el emoji con label accesible. Mismo formato de datos que life-painting (`credit: { before, heart, heartLabel, after, label, href }`).

### Imágenes
- Usar las 13 fotos actuales (`public/images/church`, 1080×1350 con marca de agua) como provisionales.
- Donde no haya foto: componente `<Placeholder>` con el aspect ratio final y una etiqueta ("Foto: Senior Leaders"), para reemplazar 1 a 1.
- Todas por `next/image` con `sizes` correctos; formatos AVIF/WebP automáticos.

---

## 2. Stack y librerías

Mismo stack que life-painting-site / nodo-site / liberty-security.

| Área | Librería |
|---|---|
| Framework | Next.js 16 (App Router, RSC, TypeScript estricto) |
| Estilos | Tailwind CSS v4 (tokens en `@theme`) + `clsx` |
| i18n | `next-intl` con `pathnames` traducidos, `en` por defecto |
| Animación | `gsap` + `@gsap/react` (ScrollTrigger, SplitText) |
| Scroll suave | `lenis` (sincronizado con ScrollTrigger) |
| Contenido | MDX (`@next/mdx`) + metadata validada con `zod` |
| Formularios | Server Actions + `zod` + `resend` |
| Archivos pesados | `@vercel/blob` (audio, PDFs) — cuando haya material |
| Iconos | `lucide-react` |
| Analítica | `@vercel/analytics`, `@vercel/speed-insights` |
| Tests | `vitest`; `@playwright/test` + `@axe-core/playwright` en el hito de pulido |
| Calidad | ESLint + `npm run verify` (lint, typecheck, test, build), como life-painting |

Sin CMS, sin base de datos en fase 1.

---

## 3. Mapa de rutas (bilingüe)

`/en/...` y `/es/...`, slugs traducidos vía `next-intl` `pathnames`. `/` redirige según `Accept-Language` (por defecto `en`).

| Página | EN | ES | Fase |
|---|---|---|---|
| Home | `/en` | `/es` | 1 |
| Visit Us | `/en/visit` | `/es/visitanos` | 1 |
| About | `/en/about` | `/es/nosotros` | 1 |
| ↳ Our History | `/en/about/history` | `/es/nosotros/historia` | 1 |
| ↳ Our DNA | `/en/about/dna` | `/es/nosotros/adn` | 1 |
| ↳ Leadership | `/en/about/leadership` | `/es/nosotros/liderazgo` | 1 |
| Ministries | `/en/ministries` | `/es/ministerios` | 1 |
| ↳ Ministerio (modal) | `/en/ministries/[slug]` | `/es/ministerios/[slug]` | 1 |
| Community | `/en/community` | `/es/comunidad` | 1 |
| Global | `/en/global` | `/es/global` | 1 |
| ↳ Missions, Global Community, Partners | secciones dentro de `/global` (sin subrutas mientras cada una tenga solo un párrafo) | | 1 |
| ↳ Our Churches | `/en/global/churches` | `/es/global/iglesias` | 2 |
| ↳ Supporters | `/en/global/supporters` | `/es/global/patrocinadores` | 2 |
| Events | `/en/events` | `/es/eventos` | 1 |
| ↳ Evento | `/en/events/[slug]` | `/es/eventos/[slug]` | 1 |
| Resources | `/en/resources` | `/es/recursos` | 1 |
| ↳ Newsletters | `/en/resources/newsletters` | `/es/recursos/boletines` | 1 |
| ↳ Policies | `/en/resources/policies` | `/es/recursos/politicas` | 1 |
| Contact | `/en/contact` | `/es/contacto` | 1 |
| Give | `/en/give` | `/es/donar` | 2 |
| Opportunities | `/en/opportunities` | `/es/oportunidades` | 2 |
| Bookshop | `/en/bookshop` | `/es/libreria` | 2 |

**Ministerios** (10, grilla + modal): kids, youth, women, men, worship, prophetic, media, hospitality, maintenance, special-events.
Modal con URL propia → `history.pushState` (integrado con el router de Next): desde la grilla abre modal y "atrás" lo cierra; acceso directo renderiza la página completa. (Se descartaron *intercepting routes* porque las URLs traducidas de next-intl se reescriben a rutas internas en inglés.)

**Navegación**
- Header: Visit Us · About · Ministries · Community · Global · Events · Resources · [Contact] · EN/ES. CTA "Plan your visit".
- Footer: logo, dirección y horarios, Contact, Newsletter (signup), Policies, Instagram, copyright.
- Las páginas de fase 2 no se enlazan hasta activarse: quedan `pending` en `pages.ts` (visibles en dev y test, 404 en producción) y se enlazan solas al quitar el `status` (`phase2Nav` en `lib/nav.ts`).

---

## 4. Arquitectura del proyecto

```
src/
  app/
    [locale]/
      layout.tsx              # fuentes, header, footer, Lenis provider
      page.tsx                # Home
      visit/ about/ ministries/ community/ global/ events/ resources/ contact/
      ministries/@modal/(.)[slug]/page.tsx
    api/revalidate/route.ts   # cron diario (Events)
    sitemap.ts  robots.ts
  components/            # Atomic Design, igual que los otros proyectos Nodo
    atoms/       # Button, TextLink, Container, Placeholder, Logo, Wordmark
    molecules/   # EventCard, LeaderCard, MinistryCard, LocaleSwitcher, NewsletterForm
    organisms/   # Header, MobileMenu, Footer, AltarPreloader, Hero, InfoBar, ExperiencesGrid,
                 # Statement, ValuesList, MinistryGrid, MinistryModal, Timeline, ContactForm
    templates/   # Composición por página
  lib/motion/            # register, once, preloader, helpers de scroll
  content/
    data/              pages.ts, experiences.ts, beliefs.ts, values.ts, leaders.ts, history.ts,
                       ministries.ts, community.ts, global.ts, events.ts  (cada texto como { en, es })
    events/            <id>.<locale>.mdx  (cuerpo largo opcional de un evento, cuando exista)
  lib/
    content/           # ÚNICA capa de lectura: getEvents(), getMinistry()... + schemas zod
    email/             # Resend
  i18n/
    routing.ts  navigation.ts  request.ts
  messages/  en.json  es.json   # textos de UI (botones, labels, nav)
  proxy.ts                      # next-intl (Next 16: proxy reemplaza a middleware)
```

**Reglas**
- Las páginas nunca leen archivos directamente; siempre vía `lib/content` (permite migrar a DB/admin propio sin tocar páginas).
- Textos de UI en `messages/*.json`; contenido largo en MDX/data por locale.
- Build falla si una entrada no tiene su par EN/ES o no valida su schema.
- Todo estático (SSG). Events con revalidación diaria vía Vercel Cron.

---

## 5. Inventario de secciones por página

**Home**
1. Hero pinned con arco que se expande (ver "Firma Nodo: Preloader → Hero") + "A church in Ponsonby, Auckland" + CTAs *Plan your visit* / *Watch online*
2. InfoBar: Sunday Experience (horario) · St Stephen's Presbyterian Church, Ponsonby (dirección exacta a verificar con el prototipo) · Cómo llegar
3. Statement: frase de creencia + 2 fotos (estilo Gas Street)
4. Experiences: grilla de las 5 Experiences
5. Valores (DNA) como lista tipográfica
6. Trío Connect: Soy nuevo · Ministerios · Próximos eventos
7. Comunidad (Pantry / Christmas Dinner) — banda verde
8. Messages: sección oscura con el último mensaje en video + "Watch online" / "View all" (estilo Gas Street)
9. Próximos eventos (2–3 cards)
10. Newsletter signup

**Visit Us**: Experiences (cuándo/dónde, idioma) · cómo unirse online (link a la transmisión) · qué esperar · mapa · horarios gigantes (estilo New Life) · FAQ · CTA contacto.
**About**: quiénes somos · misión/visión · lo que creemos (8 fundamentos, acordeón) · gobierno espiritual · aspiración · links a History / DNA / Leadership · descarga PDF perfil institucional.
**History**: timeline (desde enero de 2024, Nexus Initiative Trust).
**DNA**: 6 valores con desarrollo.
**Leadership**: Senior Leaders, Elders, Pastors in training (placeholders de foto/bio).
**Ministries**: intro + grilla de 10 → modal.
**Community**: Pantry · Christmas Dinner · Kids Presents · Migrant support · otras organizaciones.
**Global**: intro + Missions · Global Community · Partners (+ fase 2).
**Events**: próximos · calendario anual · pasados. Detalle por evento.
**Resources**: Sermons (videos de transmisiones; embed liviano tipo facade: miniatura + carga del player al hacer clic) · Audio · Audiobooks · PDFs (placeholders hasta tener material) · Newsletters · Policies.
**Contact**: formulario (Resend → contact@altar.org.nz) · dirección · Instagram.

---

## 6. Animación (GSAP + Lenis)

Principio: **peaceful**. Movimiento lento y suave que acompaña; nada que rebote o distraiga.

- Lenis global, ScrollTrigger sincronizado.
- Títulos display: revelado por líneas con SplitText (máscara, `power3.out`, ~0.9s).
- Fotos (`Reveal`, 18-12-2026): esquinas de 16 px y sombra verde suave (`--radius-photo`, `--shadow-photo`). Entrada **"posarse"** en todas: la foto sube y crece a su lugar y luego se abre su sombra (`--photo-lift`, solo opacidad). Entrada **"ventana"** para una foto destacada por página (hoy la grande de HomeStatement): se ve primero por un **arco ojival** angosto (lanceta, como las ventanas de St Stephen’s) que se abre al marco completo, y luego se eleva.
- Secciones: fade/translate sutil en stagger.
- Preloader → hero: secuencia de la sección 1 ("Firma Nodo").
- Hero: pin + scrub, ventana en cruz que se expande a pantalla completa, letras que se separan, T que baja con la cruz.
- Modal de ministerio: entrada con escala/opacidad, foco atrapado.
- Header: siempre visible; transparente mientras el hero oscuro está detrás, luego crema.
- `prefers-reduced-motion`: desactiva Lenis y deja solo fades instantáneos.
- Todo vía `useGSAP` con cleanup; ScrollTrigger solo en client components hoja.

---

## 7. Calidad

- **Performance:** objetivo Lighthouse ≥ 95 móvil; LCP < 2.0s; JS de animación cargado solo donde se usa.
- **Accesibilidad:** WCAG 2.2 AA; tests con axe en Playwright; navegación por teclado; modales con `<dialog>` y foco.
- **SEO:** metadata por página y locale, `hreflang` alternates, sitemap bilingüe, JSON-LD `Church` (dirección, horarios), OG images.
- **Formularios:** honeypot + rate limit simple; validación zod en server.

---

## 8. Fases de trabajo

| # | Hito | Entregable |
|---|---|---|
| 0 | Setup ✅ | Repo local, Next.js + Tailwind v4 + next-intl, fuentes, tokens, lint/tests (revisión solo en local) |
| 1 | Sistema de diseño ✅ | Escala tipográfica, superficies (cream/white/green/ink), Button, TextLink, Container, Section, Placeholder, Logo, Wordmark, Modal; `/[locale]/dev/styleguide` (solo dev) |
| 2 | Layout ✅ | Header (transparente sobre hero oscuro → crema; siempre visible), menú móvil (`<dialog>` verde), Footer con wordmark y crédito Nodo, LocaleSwitcher con slugs traducidos, skip link, Lenis + GSAP (`lib/motion`) |
| 3 | Capa de contenido ✅ | `src/content/data/*.ts` bilingües (`{ en, es }`), schemas zod + `lib/content` (getters por idioma, validación al build), estado `pending` (visible en dev, oculto en prod), slugs traducidos para ministerios/eventos, MDX configurado; textos EN/ES del prototipo + perfil |
| 4 | Preloader + Hero ✅ | `AltarPreloader` (1 vez por sesión, boot script en `<head>`, deadline 5,5 s + failsafe CSS 6 s), ventana en cruz compartida (`lib/motion/windowShape.ts`, arco disponible en `arch.ts`), `HomeHero` pinned 180 % con scrub (ALTAR delante de la ventana; ventana y cruz de la foto alineadas con la T midiendo la fuente en vivo, `lib/motion/glyph.ts` + `crossAlign.ts`), imágenes art-directed (desktop/móvil), `InfoBar`; estado final estático sin JS / reduced motion |
| 4b | Home ✅ | Frase de Experiencias + fotos, lista de Experiences, ADN (verde), ministerios como links, Comunidad, Mensajes (video placeholder), próximos eventos (hora de Auckland), "Sigamos en contacto"; revelado único `Reveal` (rise/photo). Sin trío "Connect" (redundante); formulario de boletín en el hito 8 |
| 5 | Páginas institucionales ✅ | Visit (domingo en grande, Experiences, en línea, teléfonos), About (+ History, DNA, Leadership), Community, Global en una sola página (sin subrutas: cada área tenía un párrafo). `PageHeader`, metadatos con canonical + hreflang (`lib/seo.ts`), títulos Mon Cheri que nunca desbordan en móvil (`lib/fitText.ts`), fechas en `en-NZ` |
| 6 | Ministries ✅ | Grilla por grupos (etapas de vida / servir) + modal con URL propia vía History API (`pushState`; el modal está abierto mientras la URL es la de un ministerio); página completa prerenderizada por idioma con slug traducido y hreflang; 404 para slugs desconocidos. Intercepting routes descartadas: frágiles con las URLs traducidas de next-intl |
| 7 | Events + Resources ✅ | Eventos: listado (próximos / anteriores) y detalle por idioma con slug traducido; fechas según precisión (`lib/events.ts`); revalidación diaria por ISR (`revalidate = 86400`, también en la Home) en vez de cron; registro de cuerpos MDX (`src/content/events/index.ts`). Resources (4 categorías), Policies (8 documentos) y Newsletter sin archivos aún ("muy pronto"); el formulario del boletín llega en el hito 8 |
| 8 | Contact + forms ✅ | `/api/contact` (Resend, `replyTo` del visitante, tema + contexto + idioma) y `/api/newsletter` (contacto en el segmento de Resend del idioma elegido, o aviso por correo si no hay segmentos). Schemas zod compartidos con el navegador (`lib/forms.ts`), errores en línea accesibles, honeypot y límite por IP. Sin claves: simulado en desarrollo, 503 en producción. Botones "Consulta por este equipo/evento" pasan `?about=&topic=` al formulario. Variables en `.env.example` |
| 9 | Pulido ✅ | SEO: `sitemap.xml` bilingüe con hreflang (incluye ministerios y eventos), `robots.txt`, JSON-LD `Church` con dirección y Experiencia del domingo (`lib/jsonld.ts`), imagen para compartir por idioma (`[locale]/opengraph-image.tsx`, cruz + ALTAR en Mon Cheri) y tarjeta grande en X. Playwright + axe (`npm run test:e2e`): WCAG 2.2 AA en todas las páginas del sitemap, sin desborde en 375–1440 px, formularios, modal, idioma, skip link, 404. Arreglos: `<dl>` inválido en eventos, avisos de GSAP con placeholders, alineación de campos con error, chevron del select. Lighthouse local: páginas internas ~91–92 en rendimiento; en la Home el LCP llega con el preloader (~3.4 s, solo la primera visita de la sesión). Textos EN/ES revisados |
| 10 | Lanzamiento (código listo) | Preparado: cabeceras de seguridad (`next.config.ts`), previews de Vercel fuera de buscadores (`robots.ts` según `VERCEL_ENV`), Vercel Analytics + Speed Insights en el layout, guía paso a paso en [LANZAMIENTO.md](./LANZAMIENTO.md). Falta (Pato): conectar Vercel, dominio altar.org.nz, variables de entorno, Resend, Search Console |
| 11 | Fase 2: estructura | Give, Opportunities, Bookshop, Our churches y Supporters con rutas traducidas, schemas (`opportunities`, `global.churches`, `global.supporters`) y `<Placeholder>` donde falta material. Páginas `pending` (`isPageLive`): se ven en dev y en test, en producción dan 404 y no están en el sitemap ni enlazadas. Al activarse se enlazan solas: Give, Opportunities y Bookshop en el footer; Our churches y Supporters desde Global. Give ya muestra Kids Presents (referencia KIDS-EOY). Bookshop sin schema hasta definir el modelo |

---

## 9. Decisiones abiertas

- [x] Fuente de cuerpo/UI: Inter (light 300 para párrafos)
- [x] Hay transmisión online → CTA "Watch online" en header/hero + sección Messages en Home + Sermons en Resources
- [ ] Plataforma y URL de la transmisión (YouTube, Facebook, Instagram Live…) y si es en vivo cada domingo o solo grabada
- [x] Plataforma de newsletter: Resend (contactos + segmentos por idioma)
- [ ] Revisión por el cliente de la traducción EN
