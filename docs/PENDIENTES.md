# Altar Ministries — Pendientes

Fuente: prototipo del cliente (`/en/review/`) + decisiones de estructura del 2026-11-20.

Todo lo que hoy depende del cliente está consolidado, como preguntas listas para enviar, en [CONSULTAS-CLIENTE.md](./CONSULTAS-CLIENTE.md).

## Decisiones de estructura tomadas

- [x] Nueva arquitectura: Home · Visit Us · About · Ministries · Community · Global · Events · Resources (+ Give / Contact / EN-ES en header)
- [x] "Global" como sección propia (Missions & Church Planting, Our Churches, Global Community, Partners, Supporters)
- [x] "Institutional Profile" deja de ser página → PDF descargable (desde About)
- [x] Review guide y Editor demo fuera del sitio público
- [x] Se respetan las fases de lanzamiento definidas por el cliente
- [x] Ministerios como modal con URL propia (abre como modal desde la grilla; acceso directo renderiza página simple)

## Decisiones técnicas tomadas

- [x] Stack: Next.js + Tailwind + Vercel + GSAP (mismo stack de life-painting-site, nodo-site, etc.)
- [x] Sin CMS: contenido como código (MDX por idioma para Events/noticias/sermones, TS/JSON tipado con zod para datos estructurados)
- [x] Archivos pesados (audio, PDFs, fotos) en Vercel Blob; el contenido solo referencia URLs
- [x] Toda lectura de contenido pasa por `lib/content` para poder migrar a DB + admin propio en el futuro
- [ ] Panel admin solo en local (genera MDX + sube a Blob) — evaluar si publicar a mano se vuelve tedioso
- [x] Events: ISR diario (`revalidate = 86400` en Home y Events) mueve los eventos a "pasados" sin redeploy

## Fase 2 (después del lanzamiento)

Estructura lista con placeholders (hito 11). Para activar una página: cargar su material y quitar `status: "pending"` de su entrada en `src/content/data/pages.ts`.

| Página | Qué falta para activarla |
|---|---|
| Giving / Donations | **Activa** (18-12-2026): cuenta de Nexus Initiative Trust, foto de las bancas de St Stephen’s y la de "Ways to Give" junto a Regalos para niños |
| Opportunities | Avisos aprobados y proceso de postulación |
| Our Churches | Ya tiene a Viento Recio (Numea, 18-12-2026), pero sigue `pending` para el lanzamiento: su único enlace era "More from Global" en /global, oculto (`SHOW_MORE` en `global/page.tsx`) hasta que el cliente pula esa parte. Para activarla: mostrar esa sección y quitar `status: "pending"` |
| Supporters | Nombres, logos y permisos de uso |
| Bookshop | Plan de librería (modelo, catálogo, pagos) |

## Decisiones pendientes del cliente

- [x] Idiomas de cada reunión: domingo y viernes normalmente en español con traducción al inglés; miércoles en español (17-12-2026)
- [x] Enlace de Zoom (Prayer Experience): no se publica; el sitio dice "contact us for the Zoom link" (revisión del 11-12-2026)
- [x] Email público de contacto: contact@altar.org.nz (confirmado 2026-11-22)
- [ ] Revisar la traducción al inglés del perfil institucional 2026 (publicada como "en revisión")
- [ ] Aprobar identidad visual (logo, paleta, tipografías)
- [ ] Dominio (después de la presentación al cliente)
- [ ] Fotos, biografías, políticas, enlaces y archivos en ambos idiomas
- [x] Método de donación: cuenta de Nexus Initiative Trust, publicada en Give (18-12-2026)
- [ ] Formato del newsletter global
- [ ] Relación con Partners in Faith (quiénes aparecen y cómo)
- [ ] Definir qué significa "On Track"

## Integraciones por definir

- [ ] Cuentas de editores / CMS y control de acceso
- [ ] Almacenamiento compartido (audios, PDFs, imágenes)
- [ ] Envío de formularios: Resend ya integrado; falta la cuenta, verificar el dominio altar.org.nz (remitente `CONTACT_FROM_EMAIL`), cargar las variables en Vercel (destino `CONTACT_TO_EMAIL` = contact@altar.org.nz, confirmado). Se hace después de la presentación al cliente
- [ ] Newsletter: crear los segmentos EN/ES en Resend (`RESEND_NEWSLETTER_SEGMENT_EN/_ES`), aprobar el texto de consentimiento y preparar la primera edición
- [ ] Calendario en vivo de eventos
- [ ] Redes sociales (Instagram y otras)
- [ ] Feeds de futuras iglesias plantadas

## Contenido requerido por página (lanzamiento)

| Página | Material que debe entregar el cliente |
|---|---|
| Home | Imagen hero y logo |
| Visit Us | Listo (idiomas confirmados; el Zoom se pide por contacto; sin FAQ) |
| About Us / Our DNA | Perfil institucional 2026 |
| Our History | Hitos de 2024 recibidos (17-12-2026); fotos opcionales |
| Leadership | Listo: bios, retratos de Juan Pablo y Natalie (18-12-2026) y ministers in training |
| Ministries (10) | Listo: descripciones y fotos de todos (Prophetic volvió el 17-12-2026) |
| Community | Acceso a la despensa (Pantry); Christmas Dinner es parte de Todo por Amor |
| Global — Altar Global / Missions | Detalles del equipo y contacto |
| Global — Global Community | Formato del newsletter y primeras noticias |
| Global — Partners in Faith | Nombres y enlaces aprobados |
| Events | Fechas, detalles y calendario |
| Resources | Grabaciones aprobadas y archivos en ambos idiomas |
| Policies | Listo: aprobadas el 12-12-2026 y publicadas (falta el contacto de Child Safety) |
| Newsletters | Cuenta de mailing, texto de consentimiento y primera edición |
| Contact | Email público y destino del formulario |
| Institutional Profile (PDF) | Publicado en About: ES y EN (en revisión) |

## Primera revisión del cliente (11-12-2026)

Aplicada en EN y ES. Los textos en español de los ministerios, el home y Global son traducción de Nodo: **revisar con el cliente**.

- [x] Fotos de St Stephen's en mayor resolución: el documento de correcciones las traía a ~2047 px (mismo encuadre). Hero y fondo de Serve Together actualizados (Every Stage of Life ya no lleva foto, 17-12-2026) (`design-source/st-stephens/hd/`). Siguen sin ser los originales de cámara; pedirlos si se ven suaves en pantallas 4K
- [x] Todo por Amor: afiche recibido (`design-source/events/all-for-love.jpg` → `public/images/events/todo-por-amor.avif`); fecha, hora y lugar tomados del afiche
- [x] Todo por Amor: programa (16:00 recepción, 16:30 musical hasta ~18:00, luego cena y regalos) y enlace a Eventfinda; la Cena de Navidad es parte del evento (17-12-2026)
- [x] PDFs de los 21 días de ayuno 2025 y 2026 en Resources → PDFs (`public/resources/`, comprimidos). Ambos están en español (la portada de 2026 es bilingüe)
- [x] Canal oficial de YouTube (https://www.youtube.com/@AltarMinistriesorg): Sermons activa y "Watch online" apunta ahí (17-12-2026)
- [x] Políticas recibidas (AM-WEB-01…08, 16-12-2026): cada una tiene su página en `/resources/policies/<slug>` con el texto del cliente en EN y ES (`src/content/policies/`). Son borradores v0.1: `pending` hasta que los trustees las aprueben (en producción la lista dice "Documento muy pronto"). El Annual Report es solo un aviso ("disponible a mediados de 2027")
- [x] Políticas completadas (17-12-2026): Reporting a Concern y Privacy con contact@altar.org.nz, "any trustee of Nexus Initiative Trust" y 55 Maple Street, Avondale. Falta preguntar el contacto del Safeguarding Lead y su suplente (Child Safety)
- [x] Políticas: correcciones de Nodo confirmadas (17-12-2026) a palabras dañadas en los .docx. Child Safety EN: "exualized agency" → "authorised agency", "exualized pick-up" → "authorised pick-up", "exualize transport" → "organised transport", "exualized conduct" → "sexualised conduct". Financial Charter EN: "onerize" → "authorised/authorise" (5 veces), "Inland Revenue one approval" → "donee approval", "tax and one obligations" → "tax and donee obligations"
- [x] Políticas: aprobadas y vigentes desde el 12-12-2026, publicadas (Wills and Bequests sin fecha). Los .docx dicen 12-12-2026, pero Gobierno corporativo ES dice "fecha a fijar al aprobarse"; Reporting a Concern y Wills and Bequests no traen fecha. Fijarlas al aprobar
- [x] Cookie Policy: opción A, texto ajustado a lo que el sitio usa (17-12-2026). Antes prometía un aviso de consentimiento y un enlace "Cookie Settings" para cookies opcionales. Hoy el sitio no tiene cookies opcionales ni contenido embebido (solo Vercel Analytics y Speed Insights, sin cookies; preferencia de idioma; sessionStorage del preloader). Decidir con el cliente: ajustar el texto o implementar el aviso (sus notas internas piden aviso bilingüe con Aceptar, Rechazar y Preferencias)
- [x] Fotos de Altar Kids con niños identificables (`design-source/client-2026-12/Kids/`): permiso de los cuidadores confirmado el 17-12-2026 (Child Safety Policy §5). Publicadas en el modal de Altar Kids: foto principal (árbol de Navidad) y galería (St Stephen's, santuario, tarjeta)
- [x] Afiche "Outdoor Experience": enero de 2026, no se crea evento pasado (17-12-2026)
- [ ] Afiche de Prayer Experience (miércoles 20 h, Zoom): uso opcional; muestra caras de adultos en la captura de Zoom, confirmar permiso
- [x] Nombres de los misioneros confirmados; sus fichas ya no son `pending` (17-12-2026). Antes: (Anatole Sobogo, René y Gladis Crivello, David y Denise Firman): sus fichas están `pending` en Missions & Outreach (se ven en el sitio de prueba, no en producción)
- [x] Foto de Anatole Sobogo: tiene permiso (viene de su Instagram); se suma su cumpleaños, 17 de octubre
- [ ] Confirmar que la foto del púlpito corresponde a David y Denise Firman
- [ ] Instagram de LAPET Pacific sin confirmar (David Firman confirmado el 17-12-2026)
- [x] Teaching & Prophetic Ministry (antes Prophetic Ministry, renombrado el 18-12-2026) vuelve, con la descripción del cliente (17-12-2026)

## Material provisional (reemplazar cuando llegue)

- [ ] Fotos originales sin marca de agua, alta resolución, algunas horizontales (hoy: 13 fotos de Instagram 1080×1350 con logo incrustado)
- [x] Retratos de Juan Pablo y Natalie (18-12-2026). Bios aprobadas (17-12-2026)
- [ ] Logo en SVG con la "A" con onda (hoy: PNG 6–9 en header/footer; "ALTAR" grande con TAN Mon Cheri)
- [x] Email de contacto definitivo: contact@altar.org.nz
- [x] Imágenes del hero: la cruz de IA se reemplazó por fotos de St Stephen's (revisión del 11-12-2026): la fachada en escritorio (desde el 16-12-2026; original en `design-source/hero/church.png`), rosetón en teléfonos; Auckland (IA) sigue de fondo
  - Para volver al muro de lancetas en escritorio: `window-desktop.jpg` sigue en `public/images/hero/`. En `HomeHero.tsx`, `cross` vuelve a esa ruta (2046×1475), y en `crossAlign.ts`, `CROSS_IN_IMAGE.landscape` vuelve a `{ width: 2046, height: 1475, x: 0.4885, y: 0.3491, barWidth: 0.0733 }`. El test de `crossAlign.test.ts` esperaba x 782, y 276
  - Para volver a la cruz de IA: las fotos siguen en `public/images/hero/cross-{desktop,mobile}.jpg`. En `HomeHero.tsx`, `cross` vuelve a esas rutas (escritorio 2752×1536, móvil 864×1536). En `src/lib/motion/crossAlign.ts`, `CROSS_IN_IMAGE` vuelve a `landscape: { width: 2752, height: 1536, x: 0.4996, y: 0.5104, barWidth: 0.089 }` y `portrait: { width: 864, height: 1536, x: 0.4988, y: 0.5104, barWidth: 0.2836 }`, y se restauran las expectativas de `crossAlign.test.ts` (ver el commit anterior a 0a6c50e)
- [ ] Opcional: reemplazar Auckland por foto real equivalente (North Shore → CBD + Harbour Bridge, hora azul)
- [x] Transmisión online: "Watch online" apunta al canal de YouTube (`streamUrl` en `src/lib/site.ts`)
- [x] Dirección y horario de la Sunday Experience: St Stephen's Presbyterian Church, 65 Jervois Road, Ponsonby · domingos, café 12 h, Experience 13 h (tomado del prototipo, `src/lib/site.ts`)
- [x] Friday Home Experience: se publica solo la zona (Remuera–Parnell), la dirección se da al consultar (revisión del cliente, 11-12-2026)
- [x] Partners in Faith confirmados en la revisión del 11-12-2026: Nexus, PCANZ (St Stephen's), LAPET Pacific e Iglesia Bautista Agua Viva
- [x] Christmas Dinner: parte de Todo por Amor, después del musical (17-12-2026)
- [x] Ministerios reordenados y descritos por el cliente (11-12-2026); se quitaron Maintenance y Prophetic (no está en la nueva lista)

- [x] Textos redactados por Nodo (intro de Comunidad, intro de Global, aspiración en ES): aprobados (17-12-2026)
- [x] Biografías de Juan Pablo y Natalie: nuevas, del cliente (17-12-2026)
- [x] Archivos de Resources (PDFs del ayuno) y textos de Policies recibidos; predicaciones solo como enlace a YouTube, audio y audiolibros no van por ahora
- [x] Políticas aprobadas (12-12-2026) y publicadas; los formularios de contacto y boletín enlazan a `/resources/policies` (18-12-2026)
- [ ] Descripción larga, lugar e imagen de cada evento (hoy solo título, fecha y resumen)
- [x] Perfil institucional en PDF en About (`public/resources/altar-perfil-institucional-2026-{es,en}.pdf`, fuente en `design-source/docs/perfil-institucional-2026.{es,en}.md`); el EN, en revisión
- [x] Preguntas frecuentes: el cliente no tiene por ahora (17-12-2026)
- [x] Historia: hitos de 2024 (Ahipara, Maple St, Jervois Rd, junta del Trust, registro como entidad benéfica), 17-12-2026

Todo el contenido del prototipo (EN + ES) quedó en `design-source/prototype/contenido-prototipo.md` (privado, no versionado).
- [x] Revisión por el cliente de las traducciones (17-12-2026)

## Datos del proyecto

- Dominio: https://altar.org.nz
- Repo: https://github.com/pato-anabalon/altar-ministries-site
- Instagram: https://www.instagram.com/altar.ministries/
- Fuentes: TAN Mon Cheri (`src/app/fonts`, uso web libre) + Playfair Display + Inter (cuerpo/UI). TAN Tangkiwood se descartó (dic. 2026)

## Siguiente etapa

- [x] Arquitectura técnica, librerías, animaciones y referencias → ver [PLAN-IMPLEMENTACION.md](./PLAN-IMPLEMENTACION.md)
- [x] **Galería del Home** ("Life at Altar", 18-12-2026): en vez de un bento, un anillo 3D de fotos modelado sobre la referencia que eligió Nodo (velocidad, inercia y proporciones medidas de ella): gira solo, sigue el arrastre y vuelve a su ritmo (`HomeGallery` + `PhotoRing`, estilos `.altar-ring`), entre `CommunityBand` y `MessagesSection`. Tiene botón de pausa (WCAG 2.2.2) y queda quieto con movimiento reducido. 9 fotos del cliente de diciembre 2026 en `public/images/gallery/` (datos en `src/content/data/gallery.ts`); cada una aparece dos veces, en lados opuestos. Si más adelante hay muchas fotos, enlazar a una página `/gallery`.
