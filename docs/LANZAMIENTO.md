# Altar Ministries — Guía de lanzamiento

Pasos que hace Pato (cuentas, DNS, deploy); Nodo no despliega ni enlaza el proyecto. El proyecto ya existe en Vercel como **`altar-ministries-site`** y el dominio `altar.org.nz` está registrado en **CrazyDomains** (su DNS se mueve ahí desde WordPress.com, ver §0). El correo es Google Workspace. Los formularios (contacto y boletín) envían por **Resend**.

Actualizada: 18-12-2026.

## Ramas y ambientes

| Rama | Ambiente | Vercel | URL |
|---|---|---|---|
| `main` | Producción | Production | `altar.org.nz` |
| `develop` | Test (revisión del cliente) | Preview | `test.altar.org.nz` (opcional) o la URL fija de rama `…-git-develop-….vercel.app` |

Flujo: el trabajo entra a `develop`, se revisa en test y se lleva a `main` con un PR `develop → main`. Cada push a `main` publica producción.

Diferencias de test respecto a producción (automáticas en previews según `VERCEL_ENV`, o con `SITE_ENV=test`; `src/lib/stage.ts`):
- `robots.txt` bloquea todo: test no aparece en buscadores.
- El contenido `pending` (datos por confirmar) se ve en test para que el cliente lo revise en contexto; en producción se oculta.

## 0. Antes de tocar nada

- [x] Commit y push de lo pendiente (18-12-2026).
- [x] **Inventario del DNS** (18-12-2026, ver abajo).
- [x] Nameservers cambiados a CrazyDomains (18-12-2026); propagación en curso (la delegación de `.nz` vive 24 h en caché).
- [x] Redirecciones del sitio anterior: no hacen falta. El WordPress.com solo tenía las páginas por defecto ("Hello world!", "Sample Page", categoría y autor), revisado en su sitemap el 18-12-2026.

### Dónde está el DNS hoy (y la decisión)

El dominio está **registrado** en CrazyDomains, pero sus nameservers apuntan a **WordPress.com** (`ns1–ns5.openhostingservice.com`, SOA `hostmaster.pressable.com`). Por eso el panel de CrazyDomains dice "Your DNS records aren't active yet" y no muestra registros: los reales viven en WordPress.com, junto al sitio actual.

El correo de `contact@altar.org.nz` es **Google Workspace**.

**Decisión (18-12-2026): opción B, mover el DNS a CrazyDomains**, para que el correo y el dominio no dependan de la cuenta de WordPress.com. Se hace sin corte: primero se recrean los registros en CrazyDomains (no se activan hasta cambiar los nameservers) y recién al final se cambian los nameservers.

**No cambiar los nameservers antes de recrear los registros**, como sugiere el aviso de CrazyDomains: hoy no tiene ninguno y se caerían el correo y el sitio.

Registros actuales (consultados por DNS público el 18-12-2026):

| Tipo | Nombre | Valor | Qué hacer |
|---|---|---|---|
| MX | `@` | `1 aspmx.l.google.com`<br>`5 alt1.aspmx.l.google.com`<br>`5 alt2.aspmx.l.google.com`<br>`10 alt3.aspmx.l.google.com`<br>`10 alt4.aspmx.l.google.com` | **Recrear** (5 registros, con su prioridad) |
| TXT | `@` | `v=spf1 include:_spf.google.com ~all` | **Recrear** sin cambios (el SPF de Resend va en `send`) |
| TXT | `@` | `google-site-verification=XSoEt6ekrMMiEACovyeorXui2bnnTNeIwpckW4QSf8o` | **Recrear** |
| TXT | `google._domainkey` | `v=DKIM1; k=rsa; p=…` | **Recrear**, copiando el valor desde Google Admin → Apps → Gmail → Autenticar correo (es largo; mejor no transcribirlo) |
| TXT | `_dmarc` | `v=DMARC1;p=reject;sp=reject;pct=100;rua=mailto:contact@altar.org.nz;ruf=mailto:contact@altar.org.nz;ri=86400;aspf=r;adkim=r;fo=1;` | **Recrear** sin cambios |
| A | `@`, `www` | `199.16.172.17`, `199.16.173.20` (sitio en WordPress.com) | **No** recrear: se reemplazan por los de Vercel (paso 3) |
| TXT | `@`, `www` | `atomic-domain-…` | **No** recrear: son de WordPress.com |

DMARC está en `p=reject` (lo más estricto). Resend lo cumple porque firma con DKIM de `altar.org.nz` y la política es relajada (`adkim=r`, `aspf=r`). Por eso el formulario solo debe enviar **después** de que Resend verifique el dominio; antes, sus correos serían rechazados.

### Orden de pasos

1. En CrazyDomains → `altar.org.nz` → DNS Settings → **Add Host Record**: recrear los registros marcados "Recrear".
2. Agregar ahí mismo los de Resend (paso 1) y los de Vercel (paso 3).
3. Revisar la lista completa contra la tabla. Después, en **Name Servers**, cambiar a `ns1.crazydomains.com` y `ns2.crazydomains.com`, borrando los 5 de `openhostingservice.com`.
4. Esperar la propagación, que puede tomar varias horas. Comprobar con `dig NS altar.org.nz` y `dig MX altar.org.nz`, o en dnschecker.org. Mientras dura, los dos DNS responden lo mismo para el correo, así que no se pierden mensajes.
5. Enviar y recibir un correo de prueba en `contact@altar.org.nz`.

## 1. Resend (envío del formulario y del boletín)

- [ ] Crear la cuenta y agregar el dominio `altar.org.nz` (Domains → Add domain), en la región más cercana que ofrezca.
- [ ] En CrazyDomains (DNS Settings → Add Host Record), crear los registros que muestra Resend (nombre y valor exactos). Se activan cuando cambien los nameservers (§0):
  - TXT `resend._domainkey` (DKIM).
  - MX y TXT del subdominio `send` (SPF del remitente). Van en `send`, no en la raíz, así que no chocan con el MX del correo actual.
  - **No** agregar otro `_dmarc`: ya existe uno (`p=reject`) y se recrea tal cual.
- [ ] Esperar a que Resend marque el dominio como **Verified** (solo puede verificarlo cuando los nameservers ya apunten a CrazyDomains).
- [ ] Crear una API key con permiso **Sending access**, limitada a `altar.org.nz`.
- [ ] Crear los segmentos del boletín EN y ES y anotar sus IDs.

## 2. Variables de entorno en Vercel

`altar-ministries-site` → Settings → Environment Variables. Cada variable se asigna a un ambiente; las de test van en **Preview** limitadas a la rama `develop`.

| Variable | Production (`main`) | Preview → `develop` |
|---|---|---|
| `RESEND_API_KEY` | La API key del paso 1 | La misma clave (o una de prueba) |
| `CONTACT_FROM_EMAIL` | `Altar Ministries <website@altar.org.nz>` | El mismo remitente |
| `CONTACT_TO_EMAIL` | `contact@altar.org.nz` | Correo del equipo Nodo, para que las pruebas no lleguen a la iglesia |
| `RESEND_NEWSLETTER_SEGMENT_EN` / `_ES` | IDs de los segmentos | Vacías: en test las suscripciones llegan como aviso a `CONTACT_TO_EMAIL` y no ensucian la lista real |

- [ ] **Borrar `SITE_ENV=test` de Production.** Si queda, el sitio publicado muestra el contenido `pending` y su `robots.txt` bloquea a Google.
- [ ] Hacer **Redeploy** de producción: las variables solo se aplican en un deploy nuevo.

Sin `RESEND_API_KEY` los formularios responden 503 en cualquier deploy de Vercel. Los previews de otras ramas no reciben estas variables si quedan limitadas a `develop`.

## 3. Dominio

Vercel → `altar-ministries-site` → Settings → Domains:

- [ ] Agregar `altar.org.nz` y `www.altar.org.nz`, con `www` redirigiendo a `altar.org.nz`.
- [x] Dominios agregados en Vercel (18-12-2026): `altar.org.nz` → Production y `www.altar.org.nz` → redirección 308 a `altar.org.nz`.
- [ ] En CrazyDomains, crear los registros que pide Vercel (en lugar de las IPs de WordPress.com):

  | Tipo | Nombre | Valor |
  |---|---|---|
  | A | `@` (o vacío) | `216.150.1.1` |
  | CNAME | `www` | `db440978dcda3c2e.vercel-dns-016.com` (sin el punto final si el panel no lo acepta) |

- [ ] Esperar **Valid Configuration** en ambos dominios. El certificado HTTPS lo emite Vercel solo.
- [ ] Opcional: `test.altar.org.nz` como CNAME, asignado a la rama `develop` (Git Branch) en Vercel.
- [ ] Deployment Protection: decidir el acceso a test. Con Vercel Authentication activa, el cliente necesita cuenta en Vercel; para que lo vea sin cuenta, usar un **Shareable Link** o protección por contraseña en vez de desactivarla. Producción (`altar.org.nz`) queda pública.

## 4. Verificación en producción

- [ ] `https://altar.org.nz` redirige a `/en` o `/es` según el navegador; `/sitemap.xml` muestra URLs de `altar.org.nz`; `/robots.txt` permite indexar.
- [ ] **Formulario de contacto**: enviar una prueba y comprobar que llega a `contact@altar.org.nz` (y no a spam). En Resend → Emails debe salir como `website@altar.org.nz`.
- [ ] **Boletín**: suscribir un correo de prueba y comprobar que aparece en el segmento correcto.
- [ ] Preloader, hero, galería y video de Messages en un iPhone (Safari) y un Android (Chrome) reales.
- [ ] Compartir un enlace por WhatsApp y ver la imagen de vista previa (OG).
- [ ] Give muestra la cuenta; Our churches da 404 (oculta a propósito hasta que el cliente la pula).
- [ ] **Web Analytics** y **Speed Insights** activos en el panel del proyecto (los componentes ya están en el layout).

## 5. Después del lanzamiento

- [ ] **Google Search Console**: verificar el dominio (TXT en CrazyDomains) y enviar `https://altar.org.nz/sitemap.xml`.
- [ ] Validar el JSON-LD en el Rich Results Test de Google.
- [ ] Revisar los reportes de DMARC que llegan a `contact@altar.org.nz` las primeras semanas: los envíos de Resend y de Google deben aparecer como aprobados.
- [ ] Cuando el sitio nuevo esté estable, cancelar el plan de WordPress.com (el DNS ya no depende de él).
- [ ] Revisar Speed Insights tras unos días de tráfico.

## Ya resuelto en código

- Test y previews fuera de buscadores: `robots.txt` bloquea todo si `VERCEL_ENV` no es `production` o si `SITE_ENV=test`.
- Contenido `pending` visible en test y oculto en producción (`isPublished` en `src/lib/content/localized.ts`).
- Cabeceras de seguridad (`next.config.ts`): `nosniff`, `X-Frame-Options: DENY` (otros sitios no pueden incrustar este; el video de YouTube que incrusta el sitio no se ve afectado), `Referrer-Policy`, `Permissions-Policy`. HSTS lo pone Vercel.
- Video de Messages: no carga nada de YouTube hasta que el visitante presiona play (`youtube-nocookie.com`), como dice la Cookie Policy.
- Política de privacidad y demás políticas publicadas (aprobadas el 12-12-2026); los formularios las enlazan desde `/resources/policies`.
- Eventos: Home y Events se regeneran cada 24 h (`revalidate = 86400`), así los eventos pasados salen solos.
- Páginas de desarrollo (`/dev/styleguide`) dan 404 en producción.
