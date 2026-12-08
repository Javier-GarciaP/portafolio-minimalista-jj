# Proposal

## Why

El repositorio `portafolio-minimalista-jj` conserva una plantilla antigua con datos de ejemplo, mientras que la información real y reciente está dispersa entre `../portafolio`, el CV y proyectos nuevos de 2025–2026. Actualizarlo permite publicarlo como portafolio oficial manteniendo su estructura minimalista de columna única (`700px`) con título arriba, modo oscuro predilecto + selector claro/oscuro, soporte bilingüe (ES/EN), CV imprimible compatible con ATS y subpáginas enfocadas en arquitectura, diseño y propósito.

## What Changes

- **Identidad y redes:** Perfil real de José Javier García con `@donsistema.dev` debajo del nombre (sin badge de disponibilidad), foto redondeada a la derecha y botones compactos para Correo, Teléfono, GitHub, Instagram (`@donsistema.dev`), TikTok (`@donsistema.dev`) e Imprimir CV.
- **Barra mínima superior (`ES` / `EN` + tema):** Selector de idioma Español (por defecto en `/`) e Inglés (`/en/`) más selector de tema oscuro (predilecto) y claro persistido en `localStorage`.
- **Orden de impacto (columna única `700px` con título arriba):** `Intro` → `Sobre mí` → `Experiencia Laboral` (Bodegón Goyo, Laboratorio Clínico Vitaly, SJB Decoarte) → `Proyectos` → `Habilidades blandas` (pastillas) → `Tecnologías` (12 tecnologías reales en pastillas con logo SVG) → `Educación` → `Contacto` → pie `Pulsa Ctrl K`.
- **Catálogo de 11 proyectos con filtros rápidos:** Pastillas de filtro (`Todos`, `Clientes`, `Social / Uni`, `Open Source`) y efecto foco en hover sobre los 11 proyectos aprobados: Bodegón Goyo, Laboratorio Clínico Vitaly, SJB Decoarte, Comandas Amigos Bar, Control de Estudios CEN, Licorería · Plataforma Web, Scanly, Sprixel, Minimal TV Launcher, Fósforo y Biper.
- **Subpáginas de detalle (`/proyectos/[slug]` y `/en/proyectos/[slug]`):** Captura principal a primera instancia con lightbox al hacer clic, `01 · Por qué se construyó`, `02 · Arquitectura y decisiones técnicas` (con mini diagrama SVG conectado con flechas), `03 · Diseño y experiencia de uso`, `04 · Otras pantallas del sistema` y CTA contextual para abrir el quiz prellenado.
- **Contacto tipo quiz (cerrado por defecto):** Bloque compacto con botón `Iniciar quiz →` que despliega un quiz en 4 pasos sin backend y genera resumen listo para WhatsApp (`wa.me/584247389312`) o correo directo (`mailto:`).
- **Paleta rápida (`Ctrl + K`):** Modal de comandos estilo minimalista oscuro con grupos (`Acciones`, `Proyectos`, `Social`), indicador lateral izquierdo en el elemento seleccionado, atajos de teclado y pie de ayuda (`↵`, `↑↓`, `Esc`).
- **CV imprimible (`@media print`):** Al imprimir desde la portada, oculta controles web/filtros/quiz/redes, muestra contacto en texto plano, deja únicamente las 3 experiencias reales y los 3 proyectos destacados (**Control de Estudios CEN**, **Scanly**, **Sprixel**), incluye descripciones en Habilidades y mantiene Tecnologías en pastillas con icono seleccionables (ATS).
- **Preparación para blog futuro:** Carpeta `src/content/blog/.gitkeep` sin enlaces ni rutas activas.

## Capabilities

### New Capabilities

- `portfolio-home`: Portada minimalista de columna única (`700px`) bilingüe (ES/EN), modo oscuro predilecto + claro, redes de `@donsistema.dev`, filtros de 11 proyectos, paleta `Ctrl + K` y vista de impresión CV compatible con ATS.
- `project-case-studies`: Subpáginas bilingües `/proyectos/[slug]` y `/en/proyectos/[slug]` con captura principal + lightbox, diagrama SVG de arquitectura, diseño UX/UI, capturas adicionales y privacidad de clientes.
- `contact-quiz`: Quiz interactivo cerrado por defecto (activable desde Contacto, `Ctrl + K` o CTA de proyecto) que arma un resumen para WhatsApp y correo directo sin backend.

### Modified Capabilities

<!-- Ninguna: no existen specs previas en openspec/specs/. -->

## Impact

- **Diseño aprobado:** `docs/design/portafolio.op` y vistas PNG revisadas por José Javier.
- **Código afectado:** `src/data/` (datos tipados ES/EN), `src/lib/` (lógica pura testeable del quiz y filtros), `src/layouts/Layout.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/proyectos/[slug].astro`, `src/pages/en/proyectos/[slug].astro`, componentes en `src/components/`, iconos SVG en `src/icons/` y capturas limpias en `public/captures/`.
- **Privacidad:** Repo público; cero datos reales de personas, clientes o menores en capturas o textos.
