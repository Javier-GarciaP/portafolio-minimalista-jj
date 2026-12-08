# contact-quiz Specification

## Purpose

Define el flujo interactivo de contacto tipo quiz que ayuda a clientes o reclutadores a concretar su necesidad y enviar un mensaje estructurado por WhatsApp o correo directo.

## Requirements

### Requirement: Flujo guiado en pasos cortos
The contact section SHALL provide an interactive multi-step quiz (3 to 4 quick steps) allowing visitors to select: (1) what they need (e.g., sistema a medida para negocio, sitio web, app móvil/escritorio, vacante o colaboración), (2) current stage or scope, (3) estimated timeline or priority, and (4) optional name and short note.

#### Scenario: Completar el quiz paso a paso
- **WHEN** el visitante selecciona una opción en cada paso del quiz y llega al paso final
- **THEN** el sistema muestra un resumen claro y editable o revisable de sus respuestas antes de enviar

#### Scenario: Retroceder o reiniciar el quiz
- **WHEN** el visitante pulsa "Atrás" o "Reiniciar" durante el quiz
- **THEN** puede modificar una respuesta previa sin perder el resto del contexto ni recargar la página

### Requirement: Salida estructurada a WhatsApp y correo directo
Upon completing the quiz, the system SHALL generate a formatted Spanish summary message containing the visitor's selections and provide two clear actions: a primary button that opens WhatsApp (`wa.me`) with the message prefilled, and a secondary option that opens a prefilled `mailto:` email link (plus direct access to the email address).

#### Scenario: Envío por WhatsApp
- **WHEN** el visitante completa el quiz y hace clic en "Enviar por WhatsApp"
- **THEN** se abre `https://wa.me/584247389312?text=...` en una nueva pestaña con el resumen codificado correctamente en URL

#### Scenario: Envío por correo directo
- **WHEN** el visitante elige la opción alternativa "Enviar por correo"
- **THEN** se abre un enlace `mailto:josejaviergarciap123@gmail.com?subject=...&body=...` con el asunto y el resumen prellenados

### Requirement: Accesibilidad y operación sin backend
The quiz SHALL work entirely client-side without external API keys or servers, and MUST be navigable via keyboard with clear focus states and readable contrast in both dark and light themes.

#### Scenario: Navegación con teclado
- **WHEN** un visitante recorre las opciones del quiz usando `Tab`, `Enter` o `Space`
- **THEN** todas las opciones y controles de paso son enfocables, operables y anuncian el paso actual
