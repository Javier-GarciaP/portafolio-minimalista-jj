# portfolio-home Specification

## Purpose

Define la estructura, jerarquía de contenido, identidad personal y comportamiento visual de la página principal del portafolio oficial minimalista editorial de José Javier García.

## Requirements

### Requirement: Identidad personal y marca Don Sistema
The portfolio home page SHALL display José Javier García's real profile information (name, concise value-oriented headline, location in San Cristóbal, Táchira, Venezuela, and direct links to GitHub, email, and downloadable PDF CV) and MUST display `@donsistema.dev` directly beneath his name as his personal studio/brand identifier.

#### Scenario: Visitante carga la portada
- **WHEN** un visitante accede a `/`
- **THEN** visualiza el nombre "José Javier García", la referencia `@donsistema.dev` justo debajo, su propuesta de valor centrada en arquitectura y resolución de problemas, su ubicación y accesos directos a GitHub, contacto y descarga del CV en PDF

### Requirement: Modo oscuro por defecto con selector claro/oscuro
The site SHALL render in dark mode by default on first visit without flashing light mode, and MUST provide an accessible theme toggle that switches between dark and light themes and persists the user's choice across reloads.

#### Scenario: Primera visita sin preferencia guardada
- **WHEN** un visitante abre el sitio por primera vez sin preferencia en el navegador
- **THEN** el sitio se renderiza en modo oscuro por defecto sin destello inicial en modo claro

#### Scenario: Cambio y persistencia de tema
- **WHEN** el visitante activa el selector de tema para cambiar a modo claro y recarga la página
- **THEN** el sitio conserva el modo claro seleccionado hasta que el visitante vuelva a cambiarlo

### Requirement: Jerarquía de habilidades blandas e ingeniería
The home page SHALL prioritize soft skills and engineering methodology (problem analysis before code, Scrum iterative delivery, architectural thinking, and user-centered design) above raw technology lists.

#### Scenario: Lectura de habilidades y forma de trabajo
- **WHEN** el visitante recorre la portada desde la cabecera hacia abajo
- **THEN** encuentra primero los principios de trabajo y habilidades blandas con jerarquía visual clara antes del listado de herramientas o tecnologías

### Requirement: Catálogo jerarquizado de los 11 proyectos aprobados
The home page SHALL display exactly the 11 approved projects grouped with clear hierarchy by category (Clientes, Impacto social y universitario, y Productos propios / Código abierto), showing each project's real context (e.g., Licorería explicitly labeled as a university project, not a client project) and linking every card to its dedicated case-study page.

#### Scenario: Navegación del catálogo de proyectos
- **WHEN** el visitante visualiza la sección de proyectos en `/`
- **THEN** ve los 11 proyectos aprobados (Bodegón Goyo, Laboratorio Clínico Vitaly, SJB Decoarte, Comandas Amigos Bar, Control de Estudios CEN, Licorería, Scanly, Sprixel, Minimal TV Launcher, Fósforo y Biper) agrupados por categoría, sin proyectos excluidos (como SunBody o plantillas antiguas), y cada tarjeta enlaza a `/proyectos/<slug>`

### Requirement: Experiencia y educación reales
The home page SHALL present only verified experience and education (Ingeniería en Informática en la UNET, experiencia en proyectos reales sin datos ficticios ni fechas invertidas).

#### Scenario: Revisión de trayectoria
- **WHEN** el visitante consulta las secciones de experiencia y educación
- **THEN** solo aparecen registros verificados del historial real de José Javier García

### Requirement: Separación del futuro blog
The site SHALL NOT expose a blog link or public blog pages in the navigation during this release, while keeping the content structure ready to add a separate blog later without mixing it with portfolio projects.

#### Scenario: Verificación de navegación
- **WHEN** el visitante inspecciona la barra de navegación y el pie de página
- **THEN** no existen enlaces rotos ni secciones vacías de blog visibles
