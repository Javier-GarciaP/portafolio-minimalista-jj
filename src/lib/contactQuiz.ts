import { PROFILE, type Lang } from "../data/profile.ts";
import type { QuizNeedId } from "../data/projects.ts";

export type QuizStageId = "idea" | "digitize" | "improve" | "hiring";
export type QuizTimelineId = "urgent" | "this-month" | "exploring";

export type QuizState = {
  need: QuizNeedId;
  stage: QuizStageId;
  timeline: QuizTimelineId;
  name?: string;
  note?: string;
};

export const QUIZ_COPY = {
  es: {
    steps: [
      { id: "need", title: "Paso 1 de 4 · ¿Qué necesitas?" },
      { id: "stage", title: "Paso 2 de 4 · ¿En qué punto estás?" },
      { id: "timeline", title: "Paso 3 de 4 · Prioridad o plazo" },
      { id: "summary", title: "Paso 4 de 4 · Resumen listo" },
    ],
    needs: [
      { id: "business-system", label: "Sistema a medida para negocio (POS, inventario, gestión)" },
      { id: "website", label: "Sitio web profesional o catálogo de alto rendimiento" },
      { id: "desktop-mobile", label: "Aplicación móvil o de escritorio (offline-first / nativa)" },
      { id: "role-collab", label: "Oportunidad laboral, consultoría o colaboración" },
    ] as const,
    stages: [
      { id: "idea", label: "Tengo una idea y quiero definirla bien" },
      { id: "digitize", label: "Quiero digitalizar un proceso actual (papel / Excel)" },
      { id: "improve", label: "Ya tengo un sistema y necesito mejorarlo o migrarlo" },
      { id: "hiring", label: "Busco perfil técnico para un equipo o proyecto" },
    ] as const,
    timelines: [
      { id: "urgent", label: "Prioridad alta (cuanto antes)" },
      { id: "this-month", label: "Para arrancar este mes" },
      { id: "exploring", label: "Sin prisa, explorando opciones" },
    ] as const,
    nameLabel: "Tu nombre (opcional)",
    namePlaceholder: "Ej. María Pérez",
    noteLabel: "Nota breve (opcional)",
    notePlaceholder: "Cuéntame en una línea de qué trata...",
    back: "Atrás",
    next: "Siguiente",
    reset: "Reiniciar",
    close: "Cerrar",
    sendWhatsapp: "Enviar por WhatsApp",
    sendEmail: "Enviar por correo",
    emailSubject: "Contacto desde portafolio",
  },
  en: {
    steps: [
      { id: "need", title: "Step 1 of 4 · What do you need?" },
      { id: "stage", title: "Step 2 of 4 · Where are you right now?" },
      { id: "timeline", title: "Step 3 of 4 · Priority or timeline" },
      { id: "summary", title: "Step 4 of 4 · Summary ready" },
    ],
    needs: [
      { id: "business-system", label: "Custom business system (POS, inventory, management)" },
      { id: "website", label: "High-performance website or showcase" },
      { id: "desktop-mobile", label: "Mobile or desktop app (offline-first / native)" },
      { id: "role-collab", label: "Job opportunity, consulting, or collaboration" },
    ] as const,
    stages: [
      { id: "idea", label: "I have an idea and want to scope it properly" },
      { id: "digitize", label: "I want to digitize an existing manual process" },
      { id: "improve", label: "I already have a system and need to improve it" },
      { id: "hiring", label: "Looking for a technical profile for a team" },
    ] as const,
    timelines: [
      { id: "urgent", label: "High priority (as soon as possible)" },
      { id: "this-month", label: "Starting this month" },
      { id: "exploring", label: "No rush, exploring options" },
    ] as const,
    nameLabel: "Your name (optional)",
    namePlaceholder: "e.g. Alex Smith",
    noteLabel: "Short note (optional)",
    notePlaceholder: "Briefly describe what you have in mind...",
    back: "Back",
    next: "Next",
    reset: "Reset",
    close: "Close",
    sendWhatsapp: "Send via WhatsApp",
    sendEmail: "Send via email",
    emailSubject: "Portfolio inquiry",
  },
} as const;

export function buildQuizSummary(state: QuizState, lang: Lang = "es"): string {
  const copy = QUIZ_COPY[lang];
  const needLabel = copy.needs.find((n) => n.id === state.need)?.label ?? state.need;
  const stageLabel = copy.stages.find((s) => s.id === state.stage)?.label ?? state.stage;
  const timelineLabel =
    copy.timelines.find((t) => t.id === state.timeline)?.label ?? state.timeline;

  const lines: string[] = [];
  if (lang === "es") {
    lines.push(
      state.name?.trim()
        ? `Hola José Javier, soy ${state.name.trim()}. Te escribo desde tu portafolio:`
        : "Hola José Javier, te escribo desde tu portafolio:"
    );
    lines.push(`• Necesidad: ${needLabel}`);
    lines.push(`• Etapa: ${stageLabel}`);
    lines.push(`• Plazo: ${timelineLabel}`);
    if (state.note?.trim()) {
      lines.push(`• Nota: ${state.note.trim()}`);
    }
  } else {
    lines.push(
      state.name?.trim()
        ? `Hi José Javier, I'm ${state.name.trim()}. Reaching out from your portfolio:`
        : "Hi José Javier, reaching out from your portfolio:"
    );
    lines.push(`• Need: ${needLabel}`);
    lines.push(`• Stage: ${stageLabel}`);
    lines.push(`• Timeline: ${timelineLabel}`);
    if (state.note?.trim()) {
      lines.push(`• Note: ${state.note.trim()}`);
    }
  }
  return lines.join("\n");
}

export function buildWhatsappUrl(state: QuizState, lang: Lang = "es"): string {
  const message = buildQuizSummary(state, lang);
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(state: QuizState, lang: Lang = "es"): string {
  const copy = QUIZ_COPY[lang];
  const body = buildQuizSummary(state, lang);
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(copy.emailSubject)}&body=${encodeURIComponent(body)}`;
}
