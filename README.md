# Sitio web corporativo — empresa tecnológica

Sitio de una sola página en **SvelteKit + Svelte 5**, con animaciones de scroll y parallax hechas con **GSAP (ScrollTrigger, SplitText, DrawSVG, ScrambleText)**, un hero 3D con **Three.js** y scroll suave con **Lenis**. Estilo negro y dorado con tipografía serif (*Instrument Serif*) e *Inter*.

## Ejecutar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera la carpeta build/ (sitio estático)
npm run preview    # prueba la versión compilada
```

La carpeta `build/` se puede subir a cualquier hosting estático: Netlify, Vercel, Cloudflare Pages, cPanel o S3.

## Qué editar

| Archivo | Contenido |
|---|---|
| `src/lib/site.ts` | **Nombre, eslogan, contacto, WhatsApp, servicios, catálogo, cifras, marcas y cursos.** Busca `REEMPLAZAR`. |
| `src/app.css` | Paleta negro y dorado (`@theme`, `--grad`) y tipografías |
| `static/robots.txt`, `static/sitemap.xml` | Cambia `tudominio.com.bo` por tu dominio |

## Escenas (`src/lib/components/`)

0. `Loader.svelte`: pantalla de carga con logo, contador 000 → 100 y salida tipo telón.
1. `Hero.svelte` + `HeroScene.svelte`: núcleo de oro 3D (Three.js) con globo de puntos y anillos orbitales. Sigue al mouse y, al hacer scroll, la cámara se acerca hasta atravesarlo.
2. `Manifesto.svelte`: sección fijada; las palabras se iluminan una a una.
3. `Services.svelte`: las 8 líneas de negocio en scroll horizontal fijado (en móvil pasa a vertical).
4. `Cyber.svelte`: radar SOC, ataques bloqueados en el perímetro y contador (simulación ilustrativa).
5. `Exploded.svelte`: una laptop que se desarma en capas 3D y deja paso al catálogo.
6. `DataAI.svelte`: una red neuronal que se dibuja con el scroll, más un panel de ejemplo.
7. `Process.svelte`: línea de tiempo que crece con el scroll.
8. `Stats.svelte`: cifras, marcas en movimiento y bloque de licitaciones.
9. `Testimonials.svelte`: tarjetas que se apilan al hacer scroll.
10. `Courses.svelte`: tarjetas de formación con inclinación 3D.
11. `Faq.svelte`: preguntas frecuentes con acordeón animado.
12. `Contact.svelte`: formulario que arma un mensaje de WhatsApp, más el pie de página.

**Efectos globales** (`src/routes/+page.svelte`):
- `data-mask="circle | diagonal | inset"` en una sección la revela con una máscara ligada al scroll.
- `data-scramble` en un título lo hace aparecer como código que se descifra; las etiquetas `.eyebrow` lo tienen automáticamente.

## Calidad

- `gsap.matchMedia()` en cada escena: versión simplificada en móvil y sin animaciones para quien tiene activado "reducir movimiento".
- Todo GSAP se crea en `onMount` dentro de un contexto y se limpia al desmontar.
- Solo se animan `transform` y `opacity`, y las partículas se pausan cuando no están en pantalla.
- SEO: metadatos, Open Graph, schema.org `Organization`/`LocalBusiness`, `lang="es-BO"`, robots y sitemap.

## Pendiente de datos reales

- Nombre, razón social, eslogan y logo (`Nav.svelte` tiene un logo provisional)
- Correo, teléfono, WhatsApp, dirección y redes sociales
- Cifras de clientes y años de experiencia (`[X]`)
- **Testimonios**: son de ejemplo; usa solo testimonios reales y con permiso del cliente
- Preguntas frecuentes: revisa que las respuestas reflejen tus condiciones reales
- Logos de marcas aliadas (`MARCA 01…`)
- El contador de ciberseguridad y el panel de datos son **ilustrativos** y así están rotulados.

---

## Illapa Tech (versión actual)

- **Marca:** `src/lib/components/Logo.svelte` (chakana + rayo, SVG propio). Favicon en `src/lib/assets/favicon.svg`.
- **Rubros:** `src/lib/rubros.ts`. Cada rubro agregado ahí crea solo su página `/soluciones/<slug>`, su tarjeta y su opción en el formulario.
- **Páginas:** `/` (inicio), `/soluciones` (todos los rubros, con filtros), `/soluciones/<rubro>` (12 páginas).
- **Pendiente de confirmar:**
  - Dirección de la oficina y enlaces a redes en `src/lib/site.ts` (vacíos = no se muestran).
  - Los datos de las pantallas de demostración y los escenarios "antes y después" son ejemplos.

## Publicar en Vercel

El repositorio ya trae `vercel.json`. En https://vercel.com/new importa `abelhubArchi/illapa`, no cambies nada y pulsa **Deploy**. Cada `git push` vuelve a publicar el sitio.
