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
- **Palabras con dibujo:** algunas palabras esconden un pequeño SVG dibujado a mano que aparece detrás al pasar el ratón o al llegar con el teclado. Activo en `Peek.astro`.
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
- **Secciones de la home:** Work / Trabajo (enlaza a la web de cada empresa) → Problems solved / Problemas resueltos (enlaza al caso de estudio, web o repositorio) → Reflections / Reflexiones → iconos de enlaces, sin título.
- **Móvil:**
  - al tocar una fila, su texto toma el color aleatorio mientras el dedo está apoyado;

## 3. Implementado

- [x] Astro estático, TypeScript, MDX, CSS con variables, Inter y Geist Mono.
- [x] Portadas en / y /es/, selector de idioma, tema persistente y movimiento reducido.
- [x] /reflections/ y /es/reflexiones/ con traducciones opcionales por translationKey, Prism y RSS por idioma.
- [x] Sitemap, JSON-LD, tarjetas sociales con Sharp y GoatCounter opcional.
- [x] 404 compartida y /wip/ en ambos idiomas con retorno cancelable.
- [x] GitHub Pages desde main. Las PR ejecutan las comprobaciones. Los textos provisionales omiten el despliegue.

## 4. Contenido pendiente

- [ ] Completar presentación, experiencia y proyectos en ambos idiomas.
- [ ] Publicar los primeros artículos cuando estén listos.
- [ ] Decidir si se usa dominio propio.

## 5. Mantenimiento

Consultar README.md para desarrollo y AGENTS.md para verificaciones. Revisar las excepciones de css-what y TypeScript al actualizar SVGO o Astro Check.
