# project-case-studies Specification

## Purpose

Define el contenido profundo, estructura editorial, privacidad y navegación de las subpáginas individuales de detalle (`/proyectos/[slug]`) para los 11 proyectos del portafolio.

## Requirements

### Requirement: Ruta dedicada por proyecto
The system SHALL generate a dedicated static page at `/proyectos/<slug>` for each of the 11 approved projects, reachable from the project cards on the home page and with a clear link to return to `/`.

#### Scenario: Apertura de un proyecto desde la portada
- **WHEN** el visitante hace clic en cualquiera de los 11 proyectos en `/`
- **THEN** navega a `/proyectos/<slug>` y puede regresar a la portada o avanzar al siguiente proyecto

### Requirement: Prioridad a contexto, arquitectura y diseño
Each project detail page SHALL prioritize engineering depth over a simple technology checklist by presenting structured sections for: (1) purpose and business/user problem, (2) architecture and technical decisions (cloud, offline-first, data model, security, constraints), and (3) UX/UI design decisions.

#### Scenario: Lectura de un caso de estudio
- **WHEN** un visitante o reclutador abre `/proyectos/bodegon-goyo` o cualquier otro proyecto
- **THEN** encuentra explicaciones claras de por qué se construyó, qué arquitectura se eligió y por qué, cómo se diseñó la experiencia de usuario y cuál es el estado actual del proyecto

### Requirement: Metadatos honestos y privacidad de clientes
Each project detail page SHALL display accurate category, role, period, and status labels. Client projects MUST NOT expose private repository links, and all screenshots MUST use demo/sanitized data with zero real personal, medical, minor, or client-confidential data.

#### Scenario: Inspección de un proyecto de cliente
- **WHEN** el visitante abre `/proyectos/bodegon-goyo`, `/proyectos/laboratorio-clinico-vitaly`, `/proyectos/sjb-decoarte` o `/proyectos/comandas-amigos-bar`
- **THEN** no aparece ningún enlace a repositorios privados y las capturas visibles solo muestran datos de prueba o contenido público autorizado

#### Scenario: Inspección de un proyecto universitario o open source
- **WHEN** el visitante abre `/proyectos/licoreria-plataforma-web` o un proyecto open source (Scanly, Sprixel, Minimal TV Launcher, Fósforo, Biper)
- **THEN** la categoría refleja fielmente su origen (ej. "Proyecto universitario" o "Código abierto · MIT") y, cuando el repositorio es público, ofrece el enlace directo a GitHub

### Requirement: Galería visual adaptativa
Each project detail page SHALL render available screenshots with descriptive `alt` text and captions, and MUST gracefully omit the gallery section without broken placeholders for projects that do not yet have screenshots.

#### Scenario: Proyecto con capturas disponibles
- **WHEN** el visitante abre un proyecto con capturas optimizadas (como Bodegón Goyo, Vitaly, SJB Decoarte, Scanly, Sprixel o Fósforo)
- **THEN** las imágenes cargan optimizadas con pie de foto descriptivo y sin desbordar el layout en móvil o escritorio

#### Scenario: Proyecto sin capturas aún
- **WHEN** el visitante abre un proyecto sin capturas cargadas todavía
- **THEN** la página se muestra limpia y completa enfocada en arquitectura y diseño, sin cuadros rotos ni textos de relleno
