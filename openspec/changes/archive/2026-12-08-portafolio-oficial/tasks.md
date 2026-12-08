# Tasks

## 1. Diseño previo en OpenPencil

- [x] 1.1 Crear el diseño del portafolio en `docs/design/portafolio.op` (portada oscura/clara, detalle de proyecto, paleta `Ctrl + K` y CV imprimible ATS), exportar vistas PNG y obtener aprobación visual de José Javier.

## 2. Assets limpios, datos tipados ES/EN y base de blog futuro

- [x] 2.1 Copiar las capturas limpias (sin datos personales reales) desde `../portafolio/public/captures/` y `~/dev/personal/app/docs/screenshots/` a `public/captures/`, verificar que `src/assets/imagenPorfolio.jpg` exista y preparar `src/blog/.gitkeep` sin rutas ni enlaces visibles.
- [x] 2.2 Crear `src/data/profile.ts` y `src/data/projects.ts` con contenido completo en español e inglés (`es`/`en`), los 11 proyectos aprobados (3 marcados `featuredInCv: true`: Control de Estudios CEN, Scanly y Sprixel), las 12 tecnologías reales y las redes de `@donsistema.dev`; escribir y ejecutar pruebas unitarias (`tests/portfolio.test.mjs`) que validen 11 proyectos, slugs únicos, 3 proyectos en CV, cero repos privados en clientes y paridad ES/EN.

## 3. Layout, temas oscuro/claro, multi-idioma ES/EN, paleta `Ctrl + K` y `@media print`

- [x] 3.1 Actualizar `src/layouts/Layout.astro` con tokens CSS (modo oscuro por defecto `:root` + modo claro `[data-theme="light"]`), script inline sin FOUC en `<head>`, estilos `@media print` para generar el CV imprimible limpio compatible con ATS, y barra superior mínima `src/components/TopControls.astro` (`ES` / `EN` + selector de tema).
- [x] 3.2 Crear la paleta de comandos `src/components/CommandPalette.astro` (`Ctrl + K` / `Cmd + K`) con buscador, grupos `Acciones`, `Proyectos` y `Social`, barra lateral izquierda en el elemento activo, navegación por teclado (`↑`/`↓`/`Enter`/`Esc`) y pie de ayuda; verificar funcionamiento en ES/EN y ambos temas.

## 4. Portada completa y quiz de contacto

- [x] 4.1 Implementar la lógica pura del quiz en `src/lib/contactQuiz.ts` (generación de resumen ES/EN, URL `wa.me/584247389312` y `mailto:`) junto con pruebas unitarias (`tests/portfolio.test.mjs`) y verificar que todas las pruebas pasan.
- [x] 4.2 Construir los componentes de portada (`Intro`, `SobreMi`, `Experiencia`, `Proyectos` con filtros rápidos + efecto foco en hover, `Habilidades`, `Educacion`, `ContactQuiz` cerrado por defecto con botón `Iniciar quiz →` y pie `Pulsa Ctrl K`) e integrarlos en `src/pages/index.astro` (ES) y `src/pages/en/index.astro` (EN).

## 5. Subpáginas de casos de estudio (`/proyectos/[slug]` y `/en/proyectos/[slug]`)

- [x] 5.1 Crear el componente compartido `src/components/ProjectDetailPage.astro` (captura principal a primera instancia con lightbox, `01 · Por qué se construyó`, `02 · Arquitectura` con diagrama SVG conectado con flechas, `03 · Diseño UX/UI`, `04 · Otras pantallas del sistema`, CTA contextual para abrir el quiz prellenado y navegación al siguiente proyecto) y conectarlo en `src/pages/proyectos/[slug].astro` y `src/pages/en/proyectos/[slug].astro`; verificar que `npm run build` genera las 22 páginas de proyectos (11 ES + 11 EN).

## 6. Limpieza y verificación integral

- [x] 6.1 Retirar archivos de plantilla obsoletos (`cv.json`, `AtajoDeTeclado.astro`, `types.d.ts`) y verificar que `npm test` y `npm run build` pasan con 0 errores y 0 warnings.

## Workflow follow-up

- Archivar el cambio con `openspec archive portafolio-oficial` cuando la implementación esté revisada y aprobada.
- Proponer la ficha del proyecto en `~/dev/gema/cerebro/proyectos/` y el tablero `~/dev/gema/tablero/Proyectos.md` si José Javier lo aprueba.
