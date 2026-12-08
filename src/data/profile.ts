export type Lang = "es" | "en";

export type Localized<T> = Record<Lang, T>;

export type ExperienceItem = {
  company: string;
  role: Localized<string>;
  period: Localized<string>;
  summary: Localized<string>;
};

export type CvSkillItem = {
  title: Localized<string>;
  description: Localized<string>;
};

export type TechKey =
  | "javascript"
  | "typescript"
  | "react"
  | "astro"
  | "node"
  | "cloudflare"
  | "python"
  | "sqlite"
  | "postgresql"
  | "tauri"
  | "docker"
  | "git";

export type TechItem = {
  name: string;
  icon: TechKey;
};

export const PROFILE = {
  name: "José Javier García",
  handle: "@donsistema.dev",
  email: "josejaviergarciap123@gmail.com",
  phone: "+58 424-7389312",
  whatsappNumber: "584247389312",
  location: {
    es: "San Cristóbal, Táchira, Venezuela",
    en: "San Cristóbal, Táchira, Venezuela",
  },
  headline: {
    es: "Desarrollador de Software · Arquitectura Cloud y Offline-First",
    en: "Software Developer · Cloud & Offline-First Architecture",
  },
  about: {
    es: "Estudiante de Ingeniería en Informática (UNET) y desarrollador con base matemática y analítica, especializado en arquitectura cloud, aplicaciones multiplataforma y sistemas offline-first. Priorizo entender el problema real del negocio y diseñar software claro antes de escribir código.",
    en: "Computer Engineering student (UNET) and developer with a strong mathematical and analytical foundation, specialized in cloud architecture, cross-platform apps, and offline-first systems. I focus on understanding the real business problem and designing clear software before writing code.",
  },
  socials: {
    github: "https://github.com/Javier-GarciaP",
    instagram: "https://instagram.com/donsistema.dev",
    tiktok: "https://tiktok.com/@donsistema.dev",
  },
  experience: [
    {
      company: "Bodegón Goyo",
      role: {
        es: "Desarrollador Full Stack · Freelance",
        en: "Full Stack Developer · Freelance",
      },
      period: {
        es: "Sep 2026 - Actual",
        en: "Sep 2026 - Present",
      },
      summary: {
        es: "Diseño y desarrollo de sistema POS y gestión comercial tri-moneda (USD, COP y Bs) sobre Cloudflare Workers y D1. Integra ventas en mostrador con teclado y balanza, desposte de carnicería con control de merma, crédito fiado y arqueo atómico de caja.",
        en: "Designed and built a tri-currency POS and retail management system (USD, COP, and Bs) on Cloudflare Workers and D1. Covers counter checkout with keyboard/scale support, meat breakdown yield tracking, customer credit, and atomic cash reconciliation.",
      },
    },
    {
      company: "Laboratorio Clínico Vitaly",
      role: {
        es: "Desarrollador Freelance",
        en: "Freelance Developer",
      },
      period: {
        es: "Sep 2025 - Dic 2025",
        en: "Sep 2025 - Dec 2025",
      },
      summary: {
        es: "Arquitectura multiplataforma (Escritorio Tauri + PWA) con soporte offline-first para garantizar continuidad operativa sin conexión. Sistema de carga controlada de análisis clínicos que redujo errores humanos en la emisión de reportes médicos.",
        en: "Cross-platform architecture (Tauri Desktop + PWA) with offline-first support to ensure uninterrupted lab operations without internet access. Built a structured clinical analysis input workflow that reduced human errors in medical reports.",
      },
    },
    {
      company: "SJB Decoarte",
      role: {
        es: "Desarrollador Web · Freelance",
        en: "Web Developer · Freelance",
      },
      period: {
        es: "Jul 2025 - Sep 2025",
        en: "Jul 2025 - Sep 2025",
      },
      summary: {
        es: "Desarrollo de plataforma web de alto rendimiento en Astro y Tailwind para exhibición de bodas y eventos corporativos, con galerías categorizadas e imágenes en alta resolución optimizadas.",
        en: "Built a high-performance web platform in Astro and Tailwind for showcasing weddings and corporate events, featuring categorized galleries and optimized high-resolution imagery.",
      },
    },
  ] satisfies ExperienceItem[],
  education: {
    institution: "Universidad Nacional Experimental del Táchira (UNET)",
    url: "https://www.unet.edu.ve/",
    degree: {
      es: "Ingeniería en Informática",
      en: "Computer Engineering",
    },
    period: {
      es: "Oct 2023 - Actual",
      en: "Oct 2023 - Present",
    },
  },
  softSkills: {
    es: [
      "Análisis de problemas",
      "Pensamiento matemático",
      "Gestión ágil (Scrum)",
      "Comunicación con clientes",
      "Diseño de arquitectura",
      "Especificación técnica",
      "Enfoque en el usuario",
      "Autonomía",
    ],
    en: [
      "Problem analysis",
      "Mathematical thinking",
      "Agile delivery (Scrum)",
      "Client communication",
      "Software architecture",
      "Technical specification",
      "User-centered design",
      "Autonomy",
    ],
  } satisfies Localized<string[]>,
  cvSkills: [
    {
      title: {
        es: "Arquitectura de Software",
        en: "Software Architecture",
      },
      description: {
        es: "Diseño de sistemas cloud serverless (Cloudflare Workers/D1), aplicaciones multiplataforma (Tauri/React Native), arquitecturas offline-first y monolitos modulares.",
        en: "Design of serverless cloud systems (Cloudflare Workers/D1), cross-platform apps (Tauri/React Native), offline-first architectures, and modular monoliths.",
      },
    },
    {
      title: {
        es: "Metodologías Ágiles (Scrum)",
        en: "Agile Methodologies (Scrum)",
      },
      description: {
        es: "Planificación iterativa por etapas, especificación técnica clara y comunicación directa con clientes reales y equipos.",
        en: "Iterative milestone planning, clear technical specifications, and direct communication with real clients and teams.",
      },
    },
    {
      title: {
        es: "Resolución de Problemas",
        en: "Problem Solving",
      },
      description: {
        es: "Base matemática y analítica orientada a modelar reglas de negocio y optimizar flujos antes de programar.",
        en: "Mathematical and analytical background focused on modeling business rules and optimizing workflows before writing code.",
      },
    },
  ] satisfies CvSkillItem[],
  technologies: [
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "React", icon: "react" },
    { name: "Astro", icon: "astro" },
    { name: "Node.js", icon: "node" },
    { name: "Cloudflare Workers", icon: "cloudflare" },
    { name: "Python", icon: "python" },
    { name: "SQLite / D1", icon: "sqlite" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Tauri (Rust)", icon: "tauri" },
    { name: "Docker", icon: "docker" },
    { name: "Git / GitHub", icon: "git" },
  ] satisfies TechItem[],
};

export const UI_TEXT = {
  es: {
    pageTitle: "José Javier García — Portafolio",
    pageDescription:
      "Desarrollador de software en San Cristóbal, Venezuela. Arquitectura cloud, sistemas offline-first y aplicaciones a medida.",
    sections: {
      about: "Sobre mí",
      experience: "Experiencia Laboral",
      projects: "Proyectos",
      cvProjects: "Proyectos Destacados",
      softSkills: "Habilidades blandas",
      cvSkills: "Habilidades",
      technologies: "Tecnologías",
      education: "Educación",
      contact: "Contacto",
    },
    filters: {
      all: "Todos",
      client: "Clientes",
      social: "Social / Uni",
      open: "Open Source",
    },
    groupTitles: {
      client: "Clientes y negocios",
      social: "Impacto social y universitario",
      open: "Productos propios y código abierto",
    },
    contactCta: {
      title: "¿Tienes un proyecto o vacante en mente?",
      subtitle:
        "Responde 4 preguntas rápidas para armar tu mensaje listo para WhatsApp o correo.",
      button: "Iniciar quiz",
    },
    detail: {
      back: "← Volver al portafolio",
      purpose: "01 · Por qué se construyó",
      architecture: "02 · Arquitectura y decisiones técnicas",
      design: "03 · Diseño y experiencia de uso",
      screens: "04 · Otras pantallas del sistema",
      viewRepo: "Ver en GitHub",
      visitSite: "Visitar sitio",
      privateCode: "Código privado",
      expandHint: "Clic para ampliar",
      ctaTitle: "¿Necesitas algo similar?",
      ctaSubtitle:
        "Abre el quiz con esta categoría preseleccionada y envíame tu idea por WhatsApp o correo.",
      ctaButton: "Abrir quiz",
      nextProject: "Siguiente proyecto",
    },
    palette: {
      hintBefore: "Pulsa",
      hintAfter: "para abrir la paleta de comandos",
      placeholder: "Buscar comando o proyecto",
      actions: "Acciones",
      projects: "Proyectos",
      social: "Social",
      print: "Imprimir CV",
      quiz: "Iniciar quiz de contacto",
      theme: "Cambiar tema (Oscuro / Claro)",
      lang: "Cambiar idioma a Inglés (EN)",
      github: "Visitar GitHub",
      instagram: "Visitar Instagram (@donsistema.dev)",
      tiktok: "Visitar TikTok (@donsistema.dev)",
      select: "para seleccionar",
      navigate: "para navegar",
      close: "para cerrar",
      empty: "Sin resultados",
    },
    tooltips: {
      mail: "Enviar correo a José Javier García",
      phone: "Llamar por teléfono",
      github: "Visitar GitHub (Javier-GarciaP)",
      instagram: "Visitar Instagram (@donsistema.dev)",
      tiktok: "Visitar TikTok (@donsistema.dev)",
      print: "Imprimir o guardar CV en PDF",
      theme: "Cambiar entre modo oscuro y claro",
    },
  },
  en: {
    pageTitle: "José Javier García — Portfolio",
    pageDescription:
      "Software developer based in San Cristóbal, Venezuela. Cloud architecture, offline-first systems, and custom applications.",
    sections: {
      about: "About",
      experience: "Work Experience",
      projects: "Projects",
      cvProjects: "Featured Projects",
      softSkills: "Soft Skills",
      cvSkills: "Skills",
      technologies: "Technologies",
      education: "Education",
      contact: "Contact",
    },
    filters: {
      all: "All",
      client: "Clients",
      social: "Social / Uni",
      open: "Open Source",
    },
    groupTitles: {
      client: "Clients & Businesses",
      social: "Social Impact & University",
      open: "Personal & Open Source",
    },
    contactCta: {
      title: "Have a project or role in mind?",
      subtitle:
        "Answer 4 quick questions to build a structured message for WhatsApp or email.",
      button: "Start quiz",
    },
    detail: {
      back: "← Back to portfolio",
      purpose: "01 · Why it was built",
      architecture: "02 · Architecture & technical decisions",
      design: "03 · UX/UI design decisions",
      screens: "04 · Additional system screens",
      viewRepo: "View on GitHub",
      visitSite: "Visit live site",
      privateCode: "Private codebase",
      expandHint: "Click to expand",
      ctaTitle: "Need something similar?",
      ctaSubtitle:
        "Open the contact quiz with this category preselected and send your idea via WhatsApp or email.",
      ctaButton: "Open quiz",
      nextProject: "Next project",
    },
    palette: {
      hintBefore: "Press",
      hintAfter: "to open the command palette",
      placeholder: "Search command or project",
      actions: "Actions",
      projects: "Projects",
      social: "Social",
      print: "Print CV",
      quiz: "Start contact quiz",
      theme: "Toggle theme (Dark / Light)",
      lang: "Switch language to Spanish (ES)",
      github: "Visit GitHub",
      instagram: "Visit Instagram (@donsistema.dev)",
      tiktok: "Visit TikTok (@donsistema.dev)",
      select: "to select",
      navigate: "to navigate",
      close: "to close",
      empty: "No results",
    },
    tooltips: {
      mail: "Send email to José Javier García",
      phone: "Call phone number",
      github: "Visit GitHub (Javier-GarciaP)",
      instagram: "Visit Instagram (@donsistema.dev)",
      tiktok: "Visit TikTok (@donsistema.dev)",
      print: "Print or save CV as PDF",
      theme: "Switch between dark and light mode",
    },
  },
} as const;
