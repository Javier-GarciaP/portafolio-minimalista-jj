# Design

## Context

Ver `proposal.md` para la motivación y el alcance. El repositorio actual usa **Astro 5** (`^5.1.7`) estático, sin framework CSS ni backend, con un `cv.json` de plantilla. El portafolio hermano (`../portafolio`) ya cuenta con capturas limpias en `.webp` y el CV en PDF. Este diseño evoluciona `portafolio-minimalista-jj` manteniendo su ligereza estática (cero backend, cero dependencias innecesarias) y preparándolo para pasar primero por prototipado visual en **OpenPencil** (`docs/design/`) antes de implementar.

## Goals / Non-Goals

**Goals:**
- Mantener generación 100% estática en Astro 5 (carga rápida, cero dependencias de servidor para el contacto).
- Centralizar perfil, habilidades blandas, experiencia y los 11 proyectos en módulos TypeScript tipados en `src/data/`.
- Soportar modo oscuro predilecto y selector claro/oscuro mediante CSS custom properties y un script inline mínimo en `<head>` para evitar FOUC (destello blanco al cargar).
- Estructurar subpáginas `/proyectos/[slug]` con profundidad de arquitectura, decisiones de diseño y contexto de negocio.
- Construir el quiz de contacto con TypeScript puro (sin añadir React ni hidratación pesada) con funciones puras testeables para formatear el mensaje de WhatsApp y `mailto:`.
- Dejar preparada la carpeta `src/content/blog/` (con `.gitkeep` o esquema futuro comentado) sin rutas ni enlaces visibles.

**Non-Goals:**
- No integrar Tailwind ni frameworks UI externos si CSS nativo con variables de tema resuelve el sistema de diseño de forma más simple y ligera.
- No implementar envío de correos por servidor (Resend/SMTP) ni CMS.
- No incluir `hotkeypad` ni `ninja-keys` si no aportan valor al nuevo diseño (evaluar limpieza al implementar).

## Decisions

### 1. Datos tipados en `src/data/` en lugar de `cv.json` monolítico
- **Decisión:** Crear `src/data/profile.ts` (identidad, `@donsistema.dev`, habilidades blandas, experiencia, educación) y `src/data/projects.ts` (los 11 proyectos con `slug`, `category`, `context`, `architecture`, `design`, `captures`, `status`, `links`).
- **Motivo:** Permite tipado estricto en TypeScript para las subpáginas `/proyectos/[slug]`, evita campos de plantilla obsoletos y mantiene un único punto de verdad fácil de validar con tests.
- **Alternativa descartada:** Seguir usando `cv.json` con formato JSON Resume, que no modela arquitectura, decisiones de diseño ni galerías de capturas.

### 2. Sistema de temas con CSS Custom Properties + script inline en `<head>`
- **Decisión:** Definir tokens semánticos (`--bg`, `--surface`, `--border`, `--ink`, `--muted`, `--accent`) en `:root` (oscuro por defecto) y `[data-theme="light"]` (claro). Un script pequeño inline en `Layout.astro` lee `localStorage.getItem("theme")` antes del primer pintado y aplica `data-theme="light"` solo si el usuario lo eligió explícitamente.
- **Motivo:** Garantiza modo oscuro predilecto sin destellos, cero dependencias y contraste consistente en ambos modos.

### 3. Jerarquía editorial y agrupación de los 11 proyectos
- **Decisión:** Dividir el catálogo en 3 bloques con peso visual claro:
  1. **Clientes y negocios reales** (Bodegón Goyo, Laboratorio Clínico Vitaly, SJB Decoarte, Comandas Amigos Bar — con Bodegón y Vitaly como casos principales).
  2. **Impacto social y universitario** (Control de Estudios CEN — Servicio Comunitario UNET; Licorería · Plataforma Web — Proyecto universitario).
  3. **Productos propios y código abierto** (Scanly, Sprixel, Minimal TV Launcher, Fósforo, Biper).
- **Motivo:** Respeta la realidad de cada proyecto (evita presentar Licorería como cliente), da protagonismo a los sistemas más profundos en arquitectura y mantiene escaneable una lista de 11 proyectos.

### 4. Quiz de contacto en cliente sin framework JS
- **Decisión:** Implementar el quiz como componente Astro (`ContactQuiz.astro`) con estado ligero en `<script>` y lógica pura de construcción de mensaje/URLs en `src/lib/contactQuiz.ts` (testeable con `node:test` o Vitest).
- **Flujo del quiz (4 pasos breves):**
  1. ¿Qué necesitas? (Sistema a medida para negocio / Sitio web / App móvil o escritorio / Oportunidad laboral o colaboración)
  2. ¿En qué punto estás? (Tengo una idea / Quiero digitalizar un proceso actual / Ya tengo algo y necesito mejorarlo / Busco un perfil técnico)
  3. Prioridad o plazo (Urgente / Este mes / Sin prisa, explorando)
  4. Tu nombre y una nota breve opcional → Resumen + botones **Enviar por WhatsApp** (`wa.me/584247389312`) y **Enviar por correo** (`mailto:josejaviergarciap123@gmail.com`).
- **Motivo:** Cero costo de hosting/API, conversión inmediata hacia WhatsApp (canal principal de José Javier y Don Sistema) y alternativa formal por correo.

### 5. Flujo de diseño previo en OpenPencil
- **Decisión:** Antes de modificar `src/`, generar la propuesta visual en `docs/design/portafolio.op` (vistas escritorio oscuro/claro, móvil y subpágina de proyecto + estados del quiz) para revisión y aprobación de José Javier.
- **Motivo:** Cumple la regla de diseño previo y evita rehacer estilos después de programar.

## Risks / Trade-offs

- **Capturas faltantes en algunos proyectos (CEN, Licorería, Comandas Amigos Bar, Minimal TV Launcher, Biper)** → La UI de `/proyectos/[slug]` omitirá la galería sin huecos rotos y priorizará bloques visuales de arquitectura/contexto hasta que José Javier agregue capturas limpias.
- **Privacidad en repo público** → Revisar cada imagen copiada desde `../portafolio/public/captures/` o `~/dev/personal/app/docs/screenshots/` para garantizar cero datos personales reales; mantener `docs/design/` revisado antes de cualquier push.
- **Mantenimiento de 11 casos de estudio** → Centralizar todos los textos en `src/data/projects.ts` con un esquema único y verificable para evitar desajustes entre la portada y las subpáginas.
