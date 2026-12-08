# Portafolio Minimalista — José Javier García (`@donsistema.dev`)

Portafolio personal y CV imprimible construido con **Astro 5** y **TypeScript**, diseñado para ser rápido, estático y fácil de mantener sin dependencias innecesarias.

![Vista previa del portafolio](./public/og-image.png)

## Características

- **Bilingüe (`ES` / `EN`):** portada y 11 casos de estudio completos en español (`/`) e inglés (`/en/`).
- **Tema oscuro y claro:** modo oscuro por defecto con transición suave y persistencia en `localStorage` sin parpadeo al cargar.
- **CV imprimible compatible con ATS:** botón de impresión (`@media print`) que adapta el layout a formato A4 limpio.
- **Paleta de comandos (`Ctrl + K` / `Cmd + K`):** búsqueda rápida de proyectos, acciones (imprimir CV, cambiar idioma/tema, abrir quiz) y redes sociales.
- **Quiz de contacto guiado:** 4 preguntas rápidas que arman el mensaje listo para enviar por **WhatsApp** o **correo electrónico**.
- **Casos de estudio detallados:** cada proyecto incluye contexto, arquitectura técnica con diagrama SVG, decisiones UX/UI y galería de pantallas.
- **Datos tipados en TypeScript:** toda la información vive en `src/data/profile.ts` y `src/data/projects.ts` (validada con pruebas unitarias).
- **SEO listo para producción:** URLs canónicas, `hreflang` (`es`/`en`), Open Graph, Twitter Cards, JSON-LD (`Person`), `robots.txt` y `sitemap.xml` generado en compilación.

## Estructura del proyecto

```text
├── docs/design/         # Diseño de referencia en OpenPencil y capturas
├── public/
│   ├── captures/        # Capturas de pantalla de los proyectos
│   ├── icon.svg         # Favicon del sitio
│   ├── og-image.png     # Imagen de vista previa Open Graph
│   └── robots.txt       # Reglas de indexación
├── src/
│   ├── assets/          # Avatar optimizado con astro:assets
│   ├── components/      # Componentes de portada, detalle, paleta y quiz
│   ├── data/            # profile.ts y projects.ts (datos ES/EN)
│   ├── icons/           # Íconos SVG
│   ├── layouts/         # Layout.astro con temas, print y SEO
│   ├── lib/             # Lógica pura del quiz de contacto
│   └── pages/           # Rutas ES, EN y sitemap.xml.ts
└── tests/               # Pruebas unitarias con node:test
```

## Comandos

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor local de desarrollo
npm test           # Ejecutar pruebas unitarias
npm run build      # Generar build estático en dist/
npm run preview    # Previsualizar el build local
```

## Despliegue

El sitio genera salida estática (`dist/`) lista para **Vercel** (detecta Astro automáticamente). La URL base se configura en `astro.config.mjs` usando `SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL` o `https://portafolio-minimalista-jj.vercel.app` por defecto.
