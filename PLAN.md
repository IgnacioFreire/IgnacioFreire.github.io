# Portfolio: plan

Web personal minimalista para contar quién soy, mi carrera y escribir sobre lo que me interesa.
Referencia principal: benji.org. Diseño (canvas): https://claude.ai/artifact/F7PA8FuTZ86fCzMg9G2kt5

---

## 1. Qué tomar de las referencias

Revisé el HTML y el CSS de las 17 webs. Todas, salvo jhey.dev (Astro), están hechas con Next.js, pero su estética no depende del framework: es tipografía, espacio y contención.

| Referencia | Qué tomar |
|---|---|
| **benji.org** | Una columna estrecha y listas con fechas (Trabajo, Software, Escritos, En otros sitios). Inter + Newsreader. Fondo `#fdfdfc` y texto `#111`. Tamaños 13–15 px con tracking ligeramente negativo. Transiciones de 0,2–0,4 s y `prefers-reduced-motion`. |
| **paco.me** | Inter + Söhne + Newsreader. Escala de grises tipo Radix (`mono1…12`). `next-themes` para el modo oscuro, `cmdk` y una sección «Now» con personalidad. |
| **leerob.com** | Una portada que gira en torno a la escritura. «Notes» por tema como base de conocimiento personal y una bio corta/larga. |
| **rauchg.com** | Lista de posts con año. Código fuente público en GitHub. |
| **haydenbleasel.com** | Tailwind v4, View Transitions, *skip link* y una newsletter bien resuelta. |
| **sarahdayan.dev** | Arquitectura clara: cada tipo de contenido muestra 2–3 elementos y un enlace «Todos los…». Avisa en los enlaces externos. |
| **nelson.co / alasdairmonk.com** | Trabajo agrupado por año. Filas de empresa · rol · fechas. |
| **tobi.sh** | La brevedad como diseño: Currently / Previously / Focus. |
| **olivierifrah.com / dimillian.app** | Voz personal. Proyectos como objetos visuales, con iconos o stickers. |
| **jhey.dev** | Widgets «vivos» y build hash en el footer. Astro con View Transitions. |
| **shadcn.com / me.gonzalopozzo.com** | Métricas como prueba social, si algún día hay números que contar. |

## 2. Dirección de diseño

Calcada de la estructura de benji.org (medidas sacadas de su CSS):

- **Cabecera:** solo el nombre a la izquierda; a la derecha `EN / ES` y un icono sol/luna. Debajo, una línea de 1 px que se dibuja al cargar. Sin foto.
- **Intro:** un párrafo corto (qué haces y dónde) y una segunda línea en tenue sobre los temas de los que escribes.
- **Una columna** de 582 px como máximo. Cada sección lleva la etiqueta encima y las filas debajo, a todo el ancho.
- **Filas:**
  - Trabajo y Escritos: «Nombre, nota … fecha».
  - Proyectos: dos líneas, nombre y descripción.
  - Toda la fila es clicable.
- **Palabras con dibujo:** algunas palabras esconden un pequeño SVG dibujado a mano que aparece detrás al pasar el ratón o al llegar con el teclado. **Desactivado por ahora** (`DRAWINGS = false` en `Peek.astro`).
  - Por ejemplo, un hotel sobre la empresa y un avión de papel sobre «Substack».
  - Las líneas se dibujan con `stroke-dashoffset` y las ventanas se encienden escalonadas.
  - Son transiciones CSS, así que se pueden interrumpir a mitad. No usan JavaScript.
  - En Astro sería un componente `<Peek drawing="hotel">palabra</Peek>`.
- **Hover sin fondo:** el texto de la fila cambia a un color aleatorio de una paleta de 7, con una versión para cada tema y contraste ≥ 4,5:1. Sale un color nuevo cada vez que entras en la fila.
- **Una fuente y una talla:** Inter 14/20 con peso 490. La jerarquía es solo texto / tenue. Geist Mono únicamente para código.
- **Tema oscuro por defecto** (`#111110` / `#ededeb` / tenue `#8f8f8a`) y claro opcional (`#fdfdfc` / `#111` / `#737373`). Todos los contrastes ≥ 4,5:1.
- **Idioma:** inglés por defecto y español con el toggle.
- **Enlaces solo como iconos:** GitHub, LinkedIn, Substack y email.
- **Movimiento** según las skills de Emil Kowalski ([aiforui.dev/skills](https://aiforui.dev/skills)):
  - al cargar, la línea se dibuja y luego las filas aparecen con un fundido escalonado de 38 ms, como benji.org;
  - cambio de color en hover de 140 ms y `scale(.94)` al pulsar;
  - el cambio de tema y de idioma es **instantáneo**, sin animar;
  - todo se desactiva con `prefers-reduced-motion`.
- **Secciones de la home:** Work / Trabajo (enlaza a la web de cada empresa) → Problems solved / Problemas resueltos (enlaza al repo de GitHub de cada proyecto) → Reflections / Reflexiones → iconos de enlaces, sin título.
- **Móvil:**
  - al tocar una fila, su texto toma el color aleatorio mientras el dedo está apoyado;

## 3. Stack

**Recomendación: Astro**, porque es un sitio de contenido y Astro envía 0 KB de JS por defecto. Trae colecciones de contenido tipadas, MDX y Shiki integrados, y se despliega gratis en GitHub Pages o Vercel. Next.js también serviría (es lo que usan las referencias), pero añade complejidad que aquí no aporta. Solo tendría sentido si más adelante hace falta mucha interactividad o lógica de servidor.

| Pieza | Elección |
|---|---|
| Framework | Astro (última versión), TypeScript `strict` |
| Estilos | Tailwind CSS v4 (`@tailwindcss/vite`), con los tokens en `@theme` y variables CSS para claro y oscuro |
| Contenido | Content Collections + MDX (`@astrojs/mdx`), con frontmatter validado con Zod |
| Código | Shiki (integrado), con temas claro y oscuro |
| Fuentes | Inter y Geist Mono **autoalojadas** (Fontsource o la API de fuentes de Astro). No uso el CDN de Google Fonts por el RGPD. |
| Tema | `data-theme` en `<html>`, oscuro por defecto. Un script inline en `<head>` lee `localStorage` antes de pintar para que no parpadee. |
| Idiomas | i18n de Astro: inglés en `/` y español en `/es/`. El toggle enlaza a la misma página en el otro idioma. Los textos de la interfaz van en un diccionario y los posts tienen un campo `lang`. |
| Skills de IA | Las de Emil Kowalski para pulir la UI: `npx skills@latest add emilkowalski/skills` |
| Transiciones | View Transitions nativas entre documentos (`@view-transition { navigation: auto }`) como mejora progresiva |
| Interactividad | Islas de React solo si un post la necesita (p. ej. un gráfico con Observable Plot) |
| SEO | `@astrojs/sitemap`, `@astrojs/rss`, OG images generadas en build (satori / astro-og-canvas), meta + JSON-LD |
| Analítica | Sin cookies: Vercel Web Analytics, Plausible o Umami |
| Calidad | Prettier (+ plugin de Astro), `astro check` en CI, Lighthouse ≥ 95 en todo |
| Deploy | Vercel conectado al repo (preview por PR) **o** GitHub Pages con la action oficial |

## 4. Arquitectura de información

```
/                   Home (EN)            /es/                  Home (ES)
/reflections        Todos los posts      /es/reflexiones
/reflections/[slug] Post (MDX)           /es/reflexiones/[slug]
/projects/[slug]    Caso de estudio (solo si el proyecto tiene uno)
/rss.xml            Feed
/404
```
Más adelante, si apetece: `/now`, `/notas` (tipo leerob), búsqueda ⌘K y newsletter.

## 5. Estructura del repo

```
src/
  content/
    escritos/*.mdx
    proyectos/*.mdx
  content.config.ts      esquemas Zod
  data/trabajo.ts        historial profesional
  components/            Row, Section, Prose, ThemeScript…
  layouts/               Base.astro, Post.astro
  pages/                 index, reflections/, es/reflexiones/, rss.xml.ts, 404
  styles/global.css      tokens + Tailwind
public/                  favicon.svg, og por defecto
```

Frontmatter de un post: `title`, `description`, `date`, `updated?`, `tags[]`, `draft`.

## 6. GitHub (cuenta personal)

`gh` tiene dos cuentas logueadas: **ifreire-ehc** (activa, de trabajo) e **IgnacioFreire** (personal). Además, el git global usa el email de trabajo. Antes de crear el repo:

```bash
gh auth switch -u IgnacioFreire
git init
git config user.name  "Ignacio Freire"
git config user.email "<email personal o el noreply de GitHub>"
```

## 7. Fases

- [ ] **F0 · Contenido (tú):** empleos (empresa, rol, años), proyectos (nombre, una línea, año), 1–2 posts iniciales con subtítulo y URLs de GitHub, LinkedIn, Substack y email. Todo en EN y ES.
- [ ] **F1 · Base:** scaffold de Astro, TS, Tailwind, MDX, Prettier. Git con identidad personal y repo en GitHub.
- [ ] **F2 · Sistema y home:** tokens, fuentes, layout base, componentes Row/Section y home con datos reales.
- [ ] **F3 · Escritos:** colección, listado por año, plantilla de post, Shiki, RSS y OG images.
- [ ] **F4 · Pulido:** modo oscuro sin parpadeo, animación de entrada, View Transitions, accesibilidad (skip link, foco visible, contraste) y SEO.
- [ ] **F5 · Publicación:** deploy, dominio propio, analítica y CI (`astro check` y build en cada PR).

## 8. Decisiones abiertas

Decidido: bilingüe (EN por defecto, ES opcional), oscuro por defecto con toggle, sin imagen y enlaces como iconos (GitHub, LinkedIn, Substack, email).

Pendiente:
1. **Hosting:** Vercel o GitHub Pages.
2. **Dominio.**
3. **Traducción de los posts:** ¿cada post en los dos idiomas, o cada uno en su idioma original?
