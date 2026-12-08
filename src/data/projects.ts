import type { Localized } from "./profile";

export type ProjectCategory = "client" | "social" | "open";
export type QuizNeedId = "business-system" | "website" | "desktop-mobile" | "role-collab";

export type ProjectCapture = {
  src: string;
  alt: Localized<string>;
  caption: Localized<string>;
};

export type ArchNode = {
  title: string;
  subtitle: Localized<string>;
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  active: boolean;
  featuredInCv: boolean;
  quizCategory: QuizNeedId;
  metaLabel: Localized<string>;
  period: Localized<string>;
  summary: Localized<string>;
  cvSummary: Localized<string>;
  tags: Localized<string[]>;
  cvTags: string[];
  repoUrl?: string;
  siteUrl?: string;
  purpose: Localized<string>;
  architecture: {
    diagram: ArchNode[];
    points: Localized<string[]>;
  };
  design: Localized<string>;
  captures: ProjectCapture[];
};

export const PROJECTS: Project[] = [
  // ========================
  // CLIENTES Y NEGOCIOS (4)
  // ========================
  {
    slug: "bodegon-goyo",
    name: "Bodegón Goyo",
    category: "client",
    active: true,
    featuredInCv: false, // Ya figura en Experiencia Laboral del CV
    quizCategory: "business-system",
    metaLabel: {
      es: "Cliente real · En uso",
      en: "Real client · Live",
    },
    period: {
      es: "Desde sep 2026",
      en: "Since Sep 2026",
    },
    summary: {
      es: "POS y gestión comercial tri-moneda (USD, COP y Bs) con carnicería, crédito fiado y arqueo de caja para frontera.",
      en: "Tri-currency POS and retail system (USD, COP, Bs) with meat breakdown, customer credit, and cash reconciliation.",
    },
    cvSummary: {
      es: "POS tri-moneda en Cloudflare Workers y D1 con desposte de carnicería, crédito fiado y arqueo atómico de caja.",
      en: "Tri-currency POS on Cloudflare Workers and D1 with meat breakdown, customer credit, and atomic cash closing.",
    },
    tags: {
      es: ["Cliente · En uso", "Cloudflare Workers + D1", "React"],
      en: ["Client · Live", "Cloudflare Workers + D1", "React"],
    },
    cvTags: ["Cloudflare Workers", "D1 SQLite", "React", "TypeScript"],
    purpose: {
      es: "En la frontera Colombia–Venezuela un bodegón con carnicería cobra en dólares, pesos colombianos y bolívares en una misma venta con tasas que cambian a diario, mientras desposta reses completas con control de merma y administra crédito fiado. Se construyó para cobrar en segundos y cuadrar caja sin cálculos manuales.",
      en: "On the Colombia–Venezuela border, a grocery and butcher shop charges in USD, Colombian pesos, and bolívares within the same checkout while rates shift daily, alongside meat breakdown yield tracking and credit tabs. Built to check out in seconds and close shifts accurately.",
    },
    architecture: {
      diagram: [
        {
          title: "SPA React + Vite",
          subtitle: { es: "Cajero + Admin", en: "Cashier + Admin" },
        },
        {
          title: "Cloudflare Workers",
          subtitle: { es: "API REST + JWT HS256", en: "REST API + JWT HS256" },
        },
        {
          title: "Cloudflare D1",
          subtitle: { es: "SQLite · dbBatch", en: "SQLite · dbBatch" },
        },
      ],
      points: {
        es: [
          "Dinero almacenado siempre en centavos enteros (*UsdCents), nunca floats; COP y Bs derivados en tiempo real según tasas vivas.",
          "Operaciones críticas (venta + kardex + turno de caja + saldo de crédito) ejecutadas de forma atómica con dbBatch.",
          "Sin localStorage para datos de negocio: una única fuente de verdad auditable diseñada para operar en la capa gratuita de Cloudflare.",
        ],
        en: [
          "All monetary amounts stored as integer cents (*UsdCents), never floats; COP and Bs derived live from exchange rates.",
          "Critical multi-step operations (sale + stock ledger + cash shift + credit balance) run atomically via dbBatch.",
          "Zero localStorage for business state: single auditable source of truth engineered to run within Cloudflare's free tier.",
        ],
      },
    },
    design: {
      es: "Flujo separado por rol: el cajero opera rápido en mostrador con teclado, lector de barras, balanza y atajos (F2 cobrar, ESC cerrar) viendo primero la moneda con la que paga el cliente. El dueño revisa compras, desposte y finanzas desde móvil o tablet con sistema de diseño propio.",
      en: "Role-separated UX: cashiers work fast at the counter with keyboard shortcuts (F2 pay, ESC close), barcode scanner, and scale, seeing the customer's payment currency hero-first. Owners review purchases, inventory, and finance from mobile or tablet.",
    },
    captures: [
      {
        src: "/captures/bodegon-punto-de-venta.webp",
        alt: {
          es: "Pantalla de punto de venta de Bodegón Goyo con catálogo en tres monedas y ticket.",
          en: "Bodegón Goyo point-of-sale screen with tri-currency catalog and receipt.",
        },
        caption: {
          es: "Punto de venta (datos de prueba)",
          en: "Point of sale (demo data)",
        },
      },
      {
        src: "/captures/bodegon-productos.webp",
        alt: {
          es: "Tabla de productos con existencias, costo y precios en tres monedas.",
          en: "Products table with stock, cost, and tri-currency pricing.",
        },
        caption: {
          es: "Productos y precios en tres monedas",
          en: "Products & tri-currency pricing",
        },
      },
      {
        src: "/captures/bodegon-finanzas.webp",
        alt: {
          es: "Panel de finanzas con ventas, utilidad y reportes del período.",
          en: "Finance dashboard with sales, profit, and period charts.",
        },
        caption: {
          es: "Finanzas y reportes del período",
          en: "Finance & period reports",
        },
      },
    ],
  },
  {
    slug: "laboratorio-clinico-vitaly",
    name: "Laboratorio Clínico Vitaly",
    category: "client",
    active: true,
    featuredInCv: false, // Ya figura en Experiencia Laboral del CV
    quizCategory: "desktop-mobile",
    metaLabel: {
      es: "Cliente real · En uso",
      en: "Real client · Live",
    },
    period: {
      es: "Sep - Dic 2025",
      en: "Sep - Dec 2025",
    },
    summary: {
      es: "Aplicación de escritorio con Tauri y PWA offline-first para gestión de análisis clínicos y reportes médicos.",
      en: "Tauri desktop app and offline-first PWA for clinical lab workflows and automated medical reports.",
    },
    cvSummary: {
      es: "Escritorio Tauri + PWA offline-first con carga controlada de análisis clínicos.",
      en: "Tauri desktop + offline-first PWA with controlled clinical result entry.",
    },
    tags: {
      es: ["Cliente · En uso", "Tauri + PWA", "Offline-first"],
      en: ["Client · Live", "Tauri + PWA", "Offline-first"],
    },
    cvTags: ["Tauri (Rust)", "TypeScript", "PWA", "Offline-first"],
    purpose: {
      es: "Un laboratorio clínico procesa y entrega resultados de análisis todos los días, incluso cuando falla la conexión a internet. Se construyó para garantizar continuidad operativa sin red y reducir errores humanos al cargar valores y emitir informes médicos.",
      en: "A clinical laboratory processes and delivers patient results daily, even during internet outages. Built to keep lab operations running offline and minimize human errors when entering clinical values and printing reports.",
    },
    architecture: {
      diagram: [
        {
          title: "Desktop Tauri + PWA",
          subtitle: { es: "Multiplataforma", en: "Cross-platform" },
        },
        {
          title: "Motor Offline-First",
          subtitle: { es: "Persistencia local", en: "Local persistence" },
        },
        {
          title: "Generador de Informes",
          subtitle: { es: "Plantillas clínicas", en: "Clinical templates" },
        },
      ],
      points: {
        es: [
          "Arquitectura offline-first que permite registrar pacientes, cargar estudios y generar reportes sin depender de conectividad.",
          "Empaquetado ligero como aplicación nativa de escritorio con Tauri (Rust) y respaldo web instalable (PWA).",
          "Validación estructurada por tipo de examen y rangos de referencia para minimizar errores de transcripción.",
        ],
        en: [
          "Offline-first architecture allowing patient intake, lab entry, and report generation with zero internet dependency.",
          "Lightweight native desktop packaging with Tauri (Rust) alongside an installable PWA.",
          "Structured validation per exam type and reference ranges to minimize transcription errors.",
        ],
      },
    },
    design: {
      es: "Panel maestro enfocado en los pacientes del día y sus estudios en curso, con estados claros (pendiente, en proceso, completado) y vista previa exacta del informe clínico antes de imprimir.",
      en: "Master-detail daily workflow showing active patients and studies with clear status badges (pending, in progress, completed) and an exact print preview before issuing medical reports.",
    },
    captures: [
      {
        src: "/captures/vitaly-resultados.webp",
        alt: {
          es: "Pantalla de resultados de Laboratorio Clínico Vitaly con estados de estudios.",
          en: "Vitaly Clinical Lab results screen with exam statuses.",
        },
        caption: {
          es: "Gestión de resultados (datos de prueba)",
          en: "Results management (demo data)",
        },
      },
      {
        src: "/captures/vitaly-panel.webp",
        alt: {
          es: "Panel maestro de pacientes del día y estudios asignados.",
          en: "Master panel with daily patients and assigned lab exams.",
        },
        caption: {
          es: "Panel maestro de pacientes",
          en: "Patient master panel",
        },
      },
      {
        src: "/captures/vitaly-informe.webp",
        alt: {
          es: "Vista previa de informe de hematología con rangos de referencia.",
          en: "Hematology report preview with reference ranges.",
        },
        caption: {
          es: "Vista previa de informe clínico",
          en: "Clinical report preview",
        },
      },
    ],
  },
  {
    slug: "sjb-decoarte",
    name: "SJB Decoarte",
    category: "client",
    active: true,
    featuredInCv: false, // Ya figura en Experiencia Laboral del CV
    quizCategory: "website",
    metaLabel: {
      es: "Cliente real · En uso",
      en: "Real client · Live",
    },
    period: {
      es: "Jul - Sep 2025",
      en: "Jul - Sep 2025",
    },
    summary: {
      es: "Sitio web de alto rendimiento para diseño de bodas y eventos corporativos con galerías HD optimizadas.",
      en: "High-performance showcase site for luxury weddings and corporate event design with optimized HD galleries.",
    },
    cvSummary: {
      es: "Plataforma web en Astro y Tailwind con galerías HD optimizadas.",
      en: "Astro and Tailwind web platform with optimized HD galleries.",
    },
    tags: {
      es: ["Cliente · En uso", "Astro", "Optimización HD"],
      en: ["Client · Live", "Astro", "HD Optimization"],
    },
    cvTags: ["Astro", "Tailwind", "Optimización Web"],
    siteUrl: "https://www.sjbdecoarte.cl",
    purpose: {
      es: "Una empresa de diseño de eventos de alto nivel en Santiago necesitaba mostrar bodas y montajes corporativos con fotografía en alta resolución sin penalizar la velocidad de carga en dispositivos móviles.",
      en: "A high-end event design studio in Santiago needed to showcase weddings and corporate events using high-resolution photography without sacrificing mobile load speed.",
    },
    architecture: {
      diagram: [
        {
          title: "Astro Estático",
          subtitle: { es: "Cero JS innecesario", en: "Zero unused JS" },
        },
        {
          title: "Pipeline de Imágenes",
          subtitle: { es: "WebP + Lazy load", en: "WebP + Lazy load" },
        },
        {
          title: "CDN Global",
          subtitle: { es: "Carga instantánea", en: "Instant delivery" },
        },
      ],
      points: {
        es: [
          "Generación 100% estática en Astro para tiempos de respuesta mínimos y excelente SEO.",
          "Optimización de galerías fotográficas en alta resolución con formatos modernos y carga progresiva.",
          "Separación clara por categorías de eventos para facilitar la exploración de potenciales clientes.",
        ],
        en: [
          "100% static Astro build for minimal response times and strong SEO.",
          "High-resolution photo galleries optimized with modern formats and progressive loading.",
          "Clear event categorization so prospective clients can browse relevant work effortlessly.",
        ],
      },
    },
    design: {
      es: "Dirección visual sobria con fondos oscuros y acentos dorados que ceden todo el protagonismo a la fotografía real de los montajes, manteniendo navegación simple hacia el contacto.",
      en: "Refined dark aesthetic with gold accents that keep full focus on real event photography, paired with effortless navigation to booking inquiries.",
    },
    captures: [
      {
        src: "/captures/sjb-decoarte-inicio.webp",
        alt: {
          es: "Página de inicio de SJB Decoarte con titular elegante y fotografía editorial.",
          en: "SJB Decoarte homepage with editorial headline and photography.",
        },
        caption: {
          es: "Página de inicio",
          en: "Homepage",
        },
      },
      {
        src: "/captures/sjb-decoarte-galeria.webp",
        alt: {
          es: "Galería de matrimonios de SJB Decoarte.",
          en: "SJB Decoarte weddings gallery.",
        },
        caption: {
          es: "Galería de matrimonios",
          en: "Weddings gallery",
        },
      },
    ],
  },
  {
    slug: "comandas-amigos-bar",
    name: "Comandas Amigos Bar",
    category: "client",
    active: false,
    featuredInCv: false,
    quizCategory: "desktop-mobile",
    metaLabel: {
      es: "Mini proyecto · Negocio",
      en: "Mini project · Business",
    },
    period: {
      es: "2026",
      en: "2026",
    },
    summary: {
      es: "Mini aplicación móvil local-first para toma rápida de comandas en barra y mesas sin depender de servidores.",
      en: "Lightweight local-first mobile app for fast bar and table order taking without server overhead.",
    },
    cvSummary: {
      es: "Mini app móvil local-first para comanderas en barra y mesas.",
      en: "Local-first mobile mini-app for bar and table order taking.",
    },
    tags: {
      es: ["Mini proyecto · Negocio", "React Native + Expo", "Local-first"],
      en: ["Mini project · Business", "React Native + Expo", "Local-first"],
    },
    cvTags: ["React Native", "Expo", "TypeScript"],
    purpose: {
      es: "Un bar necesitaba digitalizar rápidamente la toma de comandas en mesa y barra sin contratar infraestructura cloud ni complicar la operación nocturna del personal.",
      en: "A local bar needed a fast way to digitize table and bar orders without paying for cloud infrastructure or slowing down staff during busy nights.",
    },
    architecture: {
      diagram: [
        {
          title: "React Native + Expo",
          subtitle: { es: "App móvil Android", en: "Android mobile app" },
        },
        {
          title: "AsyncStorage Local",
          subtitle: { es: "Sin latencia de red", en: "Zero network latency" },
        },
        {
          title: "Gestión de Mesas",
          subtitle: { es: "Comandas activas", en: "Active tabs" },
        },
      ],
      points: {
        es: [
          "Arquitectura 100% local en dispositivo para respuesta instantánea en entornos con Wi-Fi inestable.",
          "Estado centralizado por mesa y pedido con persistencia automática ante cierres inesperados.",
          "Alcance deliberadamente acotado para resolver una necesidad puntual en pocos días.",
        ],
        en: [
          "100% on-device local architecture for instant response in venues with unreliable Wi-Fi.",
          "Per-table order state with automatic persistence across app restarts.",
          "Deliberately scoped mini-project built to solve a focused operational need quickly.",
        ],
      },
    },
    design: {
      es: "Botones grandes y alto contraste pensados para operar con una sola mano en ambientes con poca luz, reduciendo al mínimo los toques para añadir productos a una mesa.",
      en: "Large touch targets and high contrast designed for one-handed operation in dimly lit spaces, minimizing taps to add items to a table.",
    },
    captures: [],
  },

  // ======================================
  // IMPACTO SOCIAL Y UNIVERSITARIO (2)
  // ======================================
  {
    slug: "control-de-estudios-cen",
    name: "Control de Estudios CEN",
    category: "social",
    active: true,
    featuredInCv: true, // PROYECTO DESTACADO CV #1
    quizCategory: "business-system",
    metaLabel: {
      es: "Servicio Comunitario UNET · En desarrollo",
      en: "UNET Community Service · In progress",
    },
    period: {
      es: "2026 - En curso",
      en: "2026 - Ongoing",
    },
    summary: {
      es: "Sistema web de control de estudios bajo normativa MPPE, emisión de boletines PDF y 57 pantallas diseñadas en Figma.",
      en: "Academic records web system under MPPE regulations, PDF report cards, and 57 screens designed in Figma.",
    },
    cvSummary: {
      es: "Sistema web de control de estudios, calificaciones bajo normativa MPPE y emisión de boletines y constancias en PDF para educación media. Diseñado con 57 pantallas en Figma (desktop administrativo y carga docente mobile-first) sobre arquitectura de Monolito Modular.",
      en: "Web-based academic records system supporting MPPE grading rules and PDF report cards/certificates for secondary education. Designed across 57 Figma frames (admin desktop + mobile-first teacher grading) on a Modular Monolith architecture.",
    },
    tags: {
      es: ["Servicio Comunitario UNET", "Monolito Modular", "PostgreSQL"],
      en: ["UNET Community Service", "Modular Monolith", "PostgreSQL"],
    },
    cvTags: ["Monolito Modular", "React + Vite", "PostgreSQL", "Docker", "Figma"],
    purpose: {
      es: "Digitalizar el control de estudios, notas, sábanas y emisión de boletines/constancias/notas certificadas para el CEN \"María Angélica Méndez Vda. de Pernía\" y su Aula Anexa Liceo Río Azul (Educación Media General, 1.° a 5.° año), reemplazando hojas dispersas y reduciendo el trabajo manual en cierre de lapso.",
      en: "Digitize academic records, grading sheets, and official PDF report cards/transcripts for CEN \"María Angélica Méndez Vda. de Pernía\" and its Liceo Río Azul annex (Grades 1–5), replacing error-prone manual spreadsheets at term closing.",
    },
    architecture: {
      diagram: [
        {
          title: "React + Vite",
          subtitle: { es: "PC Admin + Móvil Docente", en: "Admin PC + Teacher Mobile" },
        },
        {
          title: "Hono · Monolito Modular",
          subtitle: { es: "Vertical Slices + Auth", en: "Vertical Slices + Auth" },
        },
        {
          title: "PostgreSQL + Drizzle",
          subtitle: { es: "MER 22 tablas + Auditoría", en: "22-table ERD + Audit" },
        },
      ],
      points: {
        es: [
          "Monolito Modular (Vertical Slices) con separación Functional Core / Imperative Shell para reglas estrictas de normativa MPPE (Art. 109 inasistencias, Art. 112 aplazados, redondeo y materias pendientes).",
          "Gobernanza y auditoría: bloqueo automático al cerrar lapso; solo Control de Estudios puede corregir con motivo registrado.",
          "Generación oficial de boletines Carta B/N y Notas Certificadas Oficio a color, pensado para desplegarse con Docker en VPS.",
        ],
        en: [
          "Modular Monolith (Vertical Slices) with Functional Core / Imperative Shell isolating strict MPPE academic rules (attendance thresholds, rounding, pending subjects).",
          "Governance and auditability: automatic term locking so only Registrar staff can edit post-close with a logged reason.",
          "Automated PDF generation for report cards and official transcripts, containerized with Docker for VPS deployment.",
        ],
      },
    },
    design: {
      es: "57 frames editables en Figma (20 vistas PC para Control de Estudios, 9 vistas móviles pensadas 100% para carga docente desde celular, 21 drawers Full-VH y 3 estados vacíos SVG) auditados antes de pasar a código y validados con el personal del plantel.",
      en: "57 editable Figma frames (20 desktop admin views, 9 mobile-first teacher grading views, 21 full-height drawers, and 3 SVG empty states) audited before coding and validated directly with school staff.",
    },
    captures: [],
  },
  {
    slug: "licoreria-plataforma-web",
    name: "Licorería · Plataforma Web",
    category: "social",
    active: false,
    featuredInCv: false, // Excluido explícitamente del CV imprimible
    quizCategory: "business-system",
    metaLabel: {
      es: "Proyecto universitario",
      en: "University project",
    },
    period: {
      es: "Oct 2026",
      en: "Oct 2026",
    },
    summary: {
      es: "Monorepo universitario (web pública e interna) diseñado bajo arquitectura limpia (Onion), contrato OpenAPI y Docker.",
      en: "University monorepo (public and internal web) engineered with Onion Architecture, OpenAPI contract-first, and Docker.",
    },
    cvSummary: {
      es: "Monorepo universitario con Onion Architecture, OpenAPI y PostgreSQL.",
      en: "University monorepo with Onion Architecture, OpenAPI, and PostgreSQL.",
    },
    tags: {
      es: ["Proyecto universitario", "Onion Architecture", "OpenAPI + Docker"],
      en: ["University project", "Onion Architecture", "OpenAPI + Docker"],
    },
    cvTags: ["Onion Architecture", "PostgreSQL", "OpenAPI", "Docker"],
    repoUrl: "https://github.com/Javier-GarciaP/Licoreria-Backend-NET",
    purpose: {
      es: "Proyecto académico de ingeniería orientado a aplicar arquitectura empresarial de extremo a extremo: web pública para clientes, panel interno para personal y documentación técnica aislada del código fuente.",
      en: "Academic software engineering project focused on applying end-to-end enterprise architecture: public customer storefront, internal staff portal, and technical documentation separated from source code.",
    },
    architecture: {
      diagram: [
        {
          title: "Frontend React",
          subtitle: { es: "Admin + Web + Servicio", en: "Admin + Web + Service" },
        },
        {
          title: "API · Onion Architecture",
          subtitle: { es: "Domain → App → Infra", en: "Domain → App → Infra" },
        },
        {
          title: "PostgreSQL + Infra",
          subtitle: { es: "Docker + Nginx + OpenAPI", en: "Docker + Nginx + OpenAPI" },
        },
      ],
      points: {
        es: [
          "Separación estricta en capas Domain, Application, Infrastructure y WebAPI siguiendo Onion Architecture (.NET 10, contexto universitario).",
          "Desarrollo contract-first guiado por especificación OpenAPI v1 y scripts reproducibles de base de datos PostgreSQL.",
          "Infraestructura declarativa con Docker Compose, Nginx, Terraform y sitio de documentación técnica en Astro Starlight.",
        ],
        en: [
          "Strict layer separation across Domain, Application, Infrastructure, and WebAPI following Onion Architecture (.NET 10, academic context).",
          "Contract-first API workflow driven by an OpenAPI v1 spec and reproducible PostgreSQL schemas.",
          "Declarative infrastructure setup with Docker Compose, Nginx, Terraform, and an Astro Starlight docs site.",
        ],
      },
    },
    design: {
      es: "Monorepo organizado por dominio con tres aplicaciones frontend dedicadas (pública, administración y servicio) y guías visuales separadas para desarrolladores y cliente.",
      en: "Domain-organized monorepo with three dedicated frontend apps (public, admin, and service) plus separate technical and client documentation views.",
    },
    captures: [],
  },

  // ======================================
  // PRODUCTOS PROPIOS Y CÓDIGO ABIERTO (5)
  // ======================================
  {
    slug: "scanly",
    name: "Scanly",
    category: "open",
    active: true,
    featuredInCv: true, // PROYECTO DESTACADO CV #2
    quizCategory: "desktop-mobile",
    metaLabel: {
      es: "Android · APK v1.0.0",
      en: "Android · APK v1.0.0",
    },
    period: {
      es: "Nov 2026",
      en: "Nov 2026",
    },
    summary: {
      es: "Escáner de documentos PDF minimalista, privado y 100% offline para Android con OCR local, firmas y cifrado AES-128.",
      en: "Minimalist, private, 100% offline PDF document scanner for Android with local OCR, signatures, and AES-128 encryption.",
    },
    cvSummary: {
      es: "Escáner de documentos PDF minimalista, privado y 100% offline para Android, sin cuentas ni marcas de agua. Integra escaneo multipágina con corrección de perspectiva, OCR local buscable en SQLite, firmas digitales reutilizables y cifrado AES 128-bit.",
      en: "Minimalist, private, 100% offline Android PDF scanner with no accounts or watermarks. Integrates multi-page perspective scanning, searchable on-device OCR indexed in SQLite, reusable digital signatures, and AES-128 encryption.",
    },
    tags: {
      es: ["APK v1.0.0", "React Native + Expo", "Offline + OCR"],
      en: ["APK v1.0.0", "React Native + Expo", "Offline + OCR"],
    },
    cvTags: ["React Native", "Expo", "TypeScript", "SQLite", "OCR Offline", "AES-128"],
    repoUrl: "https://github.com/Javier-GarciaP/scanly",
    purpose: {
      es: "La mayoría de escáneres móviles exigen cuentas, agregan marcas de agua o suben documentos personales a la nube. Scanly se construyó como una bóveda privada y 100% offline para escanear, extraer texto y firmar PDFs directamente en el teléfono.",
      en: "Most mobile scanners demand accounts, stamp watermarks, or upload personal documents to the cloud. Scanly was built as a private, 100% offline vault to scan, OCR, and sign PDFs directly on-device.",
    },
    architecture: {
      diagram: [
        {
          title: "React Native + Expo",
          subtitle: { es: "UI + Bóveda SQLite", en: "UI + SQLite Vault" },
        },
        {
          title: "Módulo Nativo Android",
          subtitle: { es: "ML Kit Scanner + OCR", en: "ML Kit Scanner + OCR" },
        },
        {
          title: "PDFBox Engine",
          subtitle: { es: "PDF + Cifrado AES-128", en: "PDF + AES-128 Crypto" },
        },
      ],
      points: {
        es: [
          "Procesamiento 100% local en dispositivo: detección de bordes, recorte con perspectiva y OCR con Google ML Kit sin conexión.",
          "Indexación de texto extraído en SQLite local para buscar documentos por su contenido al instante.",
          "Exportación de PDFs sin marcas de agua (A4, Carta o Ajustar) con cifrado estándar AES 128-bit opcional.",
        ],
        en: [
          "100% on-device pipeline: edge detection, perspective cropping, and Google ML Kit OCR with zero network calls.",
          "Extracted OCR text indexed in local SQLite for instant full-text document search.",
          "Watermark-free PDF generation (A4, Letter, or Fit) with optional AES 128-bit password encryption.",
        ],
      },
    },
    design: {
      es: "Interfaz limpia sin distracciones: bóveda en cuadrícula o lista, carpetas con color, filtros rápidos (Todos, Firmados, Protegidos) y estudio de firmas reutilizables en PNG transparente.",
      en: "Distraction-free interface with grid/list vault views, color-coded folders, quick filters (All, Signed, Protected), and a reusable transparent-PNG signature studio.",
    },
    captures: [
      {
        src: "/captures/scanly-boveda.jpg",
        alt: {
          es: "Bóveda de documentos y editor de páginas de Scanly.",
          en: "Scanly document vault and page editor.",
        },
        caption: {
          es: "Bóveda de documentos y editor",
          en: "Document vault & editor",
        },
      },
      {
        src: "/captures/scanly-ocr.jpg",
        alt: {
          es: "Extractor de texto OCR offline y estudio de firmas digitales en Scanly.",
          en: "Offline OCR text extractor and digital signature studio in Scanly.",
        },
        caption: {
          es: "OCR offline y estudio de firmas",
          en: "Offline OCR & signature studio",
        },
      },
      {
        src: "/captures/scanly-pdf.jpg",
        alt: {
          es: "Exportación y cifrado AES 128-bit de PDF en Scanly.",
          en: "PDF export and AES 128-bit encryption in Scanly.",
        },
        caption: {
          es: "Exportación y cifrado AES 128-bit",
          en: "Export & AES 128-bit encryption",
        },
      },
    ],
  },
  {
    slug: "sprixel",
    name: "Sprixel",
    category: "open",
    active: true,
    featuredInCv: true, // PROYECTO DESTACADO CV #3
    quizCategory: "desktop-mobile",
    metaLabel: {
      es: "Código abierto · MIT · v0.1.1",
      en: "Open source · MIT · v0.1.1",
    },
    period: {
      es: "Oct - Nov 2026",
      en: "Oct - Nov 2026",
    },
    summary: {
      es: "Editor de escritorio de pixel art en texto plano diseñado para que humanos y agentes de IA colaboren sobre los mismos sprites.",
      en: "Desktop pixel-art sprite editor built on plain-text files so humans and AI agents can collaborate directly.",
    },
    cvSummary: {
      es: "Editor multiplataforma de pixel art para sprites de videojuegos pensado para colaboración directa entre humanos y agentes de IA. Almacena proyectos como archivos en texto plano versionables en Git, con CLI dedicada, soporte MCP y CI/CD en Linux, Windows y macOS.",
      en: "Cross-platform pixel-art sprite editor built for human + AI agent collaboration. Stores projects as Git-friendly plain-text files with a dedicated CLI, MCP support, and multi-OS CI/CD releases.",
    },
    tags: {
      es: ["MIT · v0.1.1", "Tauri 2 (Rust + React)", "CLI + MCP"],
      en: ["MIT · v0.1.1", "Tauri 2 (Rust + React)", "CLI + MCP"],
    },
    cvTags: ["Tauri 2 (Rust)", "React", "TypeScript", "CLI", "MCP"],
    repoUrl: "https://github.com/Javier-GarciaP/sprixel",
    purpose: {
      es: "Los formatos binarios tradicionales de pixel art impiden que los agentes de IA o Git trabajen cómodamente con sprites. Sprixel guarda cada proyecto como una carpeta de texto plano legible, editable tanto desde una interfaz visual como desde terminal/MCP.",
      en: "Traditional binary pixel-art formats prevent AI agents and Git diffs from working cleanly with sprites. Sprixel stores every project as readable plain-text folders editable both visually and via CLI/MCP.",
    },
    architecture: {
      diagram: [
        {
          title: "Tauri 2 (Rust + React)",
          subtitle: { es: "Editor visual multi-OS", en: "Cross-OS visual editor" },
        },
        {
          title: "CLI + Servidor MCP",
          subtitle: { es: "Interfaz para agentes IA", en: "AI agent interface" },
        },
        {
          title: "Carpetas Texto Plano",
          subtitle: { es: "Versionable en Git", en: "Git-friendly format" },
        },
      ],
      points: {
        es: [
          "Aplicación de escritorio multiplataforma empaquetada con Tauri 2 (Rust + React) y releases automatizados por GitHub Actions para Linux, Windows y macOS.",
          "Comando CLI dedicado y soporte MCP para que asistentes de IA lean, creen y modifiquen frames y paletas.",
          "Instalador interactivo con entrada en menú de aplicaciones y pruebas automáticas en tres sistemas operativos.",
        ],
        en: [
          "Cross-platform desktop app packaged with Tauri 2 (Rust + React) and automated GitHub Actions releases for Linux, Windows, and macOS.",
          "Dedicated CLI and MCP support enabling AI assistants to inspect, draw, and update frames and palettes.",
          "Interactive installer with desktop menu entries and automated CI tests across three operating systems.",
        ],
      },
    },
    design: {
      es: "Espacio de trabajo enfocado en el lienzo con vista previa animada en tiempo real, grupos de frames en dos columnas y paletas dinámicas que crecen automáticamente con cada color nuevo.",
      en: "Canvas-first workspace with live animation preview, two-column grouped frame lists, and dynamic palettes that expand automatically as new colors are used.",
    },
    captures: [
      {
        src: "/captures/sprixel-editor.webp",
        alt: {
          es: "Editor de Sprixel con sprite de 32x32, paleta y vista previa animada.",
          en: "Sprixel editor with 32x32 sprite, palette, and live animation preview.",
        },
        caption: {
          es: "Editor de sprites y animaciones",
          en: "Sprite & animation editor",
        },
      },
      {
        src: "/captures/sprixel-proyecto.webp",
        alt: {
          es: "Vista de proyecto de Sprixel con carpetas y tarjetas de sprites.",
          en: "Sprixel project view with folders and sprite cards.",
        },
        caption: {
          es: "Vista de proyecto y carpetas",
          en: "Project & folder view",
        },
      },
    ],
  },
  {
    slug: "minimal-tv-launcher",
    name: "Minimal TV Launcher",
    category: "open",
    active: true,
    featuredInCv: false,
    quizCategory: "desktop-mobile",
    metaLabel: {
      es: "Código abierto · MIT · v1.0.0",
      en: "Open source · MIT · v1.0.0",
    },
    period: {
      es: "Nov 2026",
      en: "Nov 2026",
    },
    summary: {
      es: "Launcher minimalista de 161 KB para Android TV de bajos recursos (1.4 GB RAM), sin anuncios ni permiso INTERNET.",
      en: "161 KB minimalist Android TV launcher for low-RAM sets (1.4 GB), with zero ads and no INTERNET permission.",
    },
    cvSummary: {
      es: "Launcher Android TV de 161 KB sin permiso INTERNET para televisores de 1.4 GB RAM.",
      en: "161 KB Android TV launcher with no INTERNET permission for 1.4 GB RAM TVs.",
    },
    tags: {
      es: ["MIT · v1.0.0", "161 KB · Sin red", "Android TV"],
      en: ["MIT · v1.0.0", "161 KB · Offline", "Android TV"],
    },
    cvTags: ["Android TV", "Optimización RAM", "Privacidad"],
    repoUrl: "https://github.com/Javier-GarciaP/minimal-tv-launcher",
    purpose: {
      es: "El launcher predeterminado de Google TV satura televisores económicos de 1.4 GB de RAM con anuncios y recomendaciones. Se creó un reemplazo en español ultra ligero, completamente privado y sin acceso a internet.",
      en: "The stock Google TV launcher clogs budget 1.4 GB RAM TVs with ads and recommendations. Built an ultra-lightweight, Spanish-first replacement with complete privacy and zero network access.",
    },
    architecture: {
      diagram: [
        {
          title: "APK de 161 KB",
          subtitle: { es: "Solo RecyclerView", en: "RecyclerView only" },
        },
        {
          title: "Cero Permiso INTERNET",
          subtitle: { es: "Sin telemetría ni ads", en: "Zero telemetry/ads" },
        },
        {
          title: "Integración HOME",
          subtitle: { es: "Android 14 TV", en: "Android 14 TV" },
        },
      ],
      points: {
        es: [
          "Sin Leanback, AppCompat ni Material: solo RecyclerView para lograr un APK firmado de 161 KB y consumo mínimo de memoria.",
          "Sin permiso INTERNET en el manifiesto: garantía técnica de que la app no puede enviar datos.",
          "Construido con especificaciones OpenSpec y probado diariamente en hardware real (Android 14 TV).",
        ],
        en: [
          "No Leanback, AppCompat, or Material dependencies: RecyclerView only for a 161 KB signed APK and minimal RAM usage.",
          "No INTERNET permission in the manifest: technical guarantee that no data ever leaves the TV.",
          "Built spec-first with OpenSpec and daily-driven on real Android 14 TV hardware.",
        ],
      },
    },
    design: {
      es: "Lista vertical limpia sobre fondo de montaña donde el elemento enfocado con el control remoto crece suavemente, con filtro rápido de apps destacadas y retorno automático al inicio al pulsar HOME.",
      en: "Clean vertical list over a calm mountain backdrop where the D-pad focused item scales smoothly, with a favorites filter and automatic focus reset on HOME.",
    },
    captures: [],
  },
  {
    slug: "fosforo",
    name: "Fósforo",
    category: "open",
    active: true,
    featuredInCv: false,
    quizCategory: "role-collab",
    metaLabel: {
      es: "Código abierto · MIT · Beta 0.9.0",
      en: "Open source · MIT · Beta 0.9.0",
    },
    period: {
      es: "Oct 2026",
      en: "Oct 2026",
    },
    summary: {
      es: "Editor de código modal para la terminal con explorador de archivos, resaltado de sintaxis y vista previa de Markdown.",
      en: "Modal terminal code editor with file explorer, syntax highlighting, and built-in Markdown preview.",
    },
    cvSummary: {
      es: "Editor de código modal para terminal con explorador y preview Markdown.",
      en: "Modal terminal code editor with file explorer and Markdown preview.",
    },
    tags: {
      es: ["MIT · Beta 0.9.0", "Terminal TUI", "Edición modal"],
      en: ["MIT · Beta 0.9.0", "Terminal TUI", "Modal editing"],
    },
    cvTags: ["Terminal TUI", "Edición Modal", "Open Source"],
    repoUrl: "https://github.com/Javier-GarciaP/fosforo",
    purpose: {
      es: "Ofrecer un editor de terminal rápido y manejado por teclado (estilo modal como Neovim) pero cómodo desde el primer minuto, con explorador visual y lectura de Markdown sin configuración compleja.",
      en: "Deliver a fast, keyboard-driven modal terminal editor (like Neovim) that feels approachable out of the box, with a built-in file tree and Markdown preview without complex dotfiles.",
    },
    architecture: {
      diagram: [
        {
          title: "Motor TUI en Binario",
          subtitle: { es: "Arranque inmediato", en: "Instant startup" },
        },
        {
          title: "Máquina Modal",
          subtitle: { es: "Normal · Insert · Cmd", en: "Normal · Insert · Cmd" },
        },
        {
          title: "Renderizado",
          subtitle: { es: "Sintaxis + Markdown", en: "Syntax + Markdown" },
        },
      ],
      points: {
        es: [
          "Compilado a un único binario autocontenido (Go) sin dependencias externas de runtime.",
          "Navegación modal por teclado combinada con árbol de archivos integrado y vista previa renderizada de Markdown.",
          "Publicado bajo licencia MIT con documentación y atajos visibles en pantalla de bienvenida.",
        ],
        en: [
          "Compiled to a single self-contained binary (Go) with zero runtime dependencies.",
          "Modal keyboard workflow combined with an integrated file tree and rendered Markdown preview.",
          "MIT-licensed open source project with discoverable shortcuts on the welcome screen.",
        ],
      },
    },
    design: {
      es: "Pantalla de bienvenida limpia con el árbol de archivos a la izquierda y guía rápida de atajos, evitando la barrera inicial típica de los editores de terminal.",
      en: "Clean welcome screen pairing a left-hand file tree with a concise shortcut reference, removing the steep entry barrier of classic terminal editors.",
    },
    captures: [
      {
        src: "/captures/fosforo-editor.webp",
        alt: {
          es: "Pantalla de bienvenida de Fósforo en la terminal.",
          en: "Fósforo welcome screen in the terminal.",
        },
        caption: {
          es: "Bienvenida y explorador de archivos",
          en: "Welcome screen & file explorer",
        },
      },
      {
        src: "/captures/fosforo-readme.webp",
        alt: {
          es: "Vista previa de Markdown renderizado dentro de Fósforo.",
          en: "Rendered Markdown preview inside Fósforo.",
        },
        caption: {
          es: "Vista previa de Markdown",
          en: "Markdown preview",
        },
      },
    ],
  },
  {
    slug: "biper",
    name: "Biper",
    category: "open",
    active: true,
    featuredInCv: false,
    quizCategory: "role-collab",
    metaLabel: {
      es: "Código abierto · npm",
      en: "Open source · npm",
    },
    period: {
      es: "Ene 2026",
      en: "Jan 2026",
    },
    summary: {
      es: "Librería ultra ligera de notificaciones flotantes (toasts) para React, minimalista y sin configuración pesada.",
      en: "Ultra-lightweight floating toast notification library for React with minimal setup.",
    },
    cvSummary: {
      es: "Librería npm ultra ligera de notificaciones toast para React.",
      en: "Ultra-lightweight npm toast notification library for React.",
    },
    tags: {
      es: ["Open Source · npm", "TypeScript + React", "Ligera"],
      en: ["Open Source · npm", "TypeScript + React", "Lightweight"],
    },
    cvTags: ["TypeScript", "React", "npm"],
    repoUrl: "https://github.com/Javier-GarciaP/biper",
    purpose: {
      es: "Simplificar el uso de notificaciones flotantes en aplicaciones React sin arrastrar configuraciones verbosas ni dependencias innecesarias, permitiendo disparar toasts desde cualquier módulo o efecto.",
      en: "Simplify toast notifications in React apps without verbose boilerplate or heavy dependencies, allowing toasts to be triggered imperatively from anywhere.",
    },
    architecture: {
      diagram: [
        {
          title: "API Imperativa",
          subtitle: { es: "toast.success()", en: "toast.success()" },
        },
        {
          title: "Store Suscribible",
          subtitle: { es: "Sin Context pesado", en: "No heavy Context" },
        },
        {
          title: "Componente <Toaster />",
          subtitle: { es: "Render aislado", en: "Isolated render" },
        },
      ],
      points: {
        es: [
          "Publicada en npm (`react-biper`) con tipado estricto en TypeScript.",
          "Patrón publicador/suscriptor ligero para evitar re-renders innecesarios del árbol de React.",
          "API mínima de dos pasos: montar `<Toaster />` una vez y llamar a `toast.*` desde cualquier función.",
        ],
        en: [
          "Published on npm (`react-biper`) with strict TypeScript types.",
          "Lightweight pub/sub store avoiding unnecessary re-renders across the React tree.",
          "Two-step API: mount `<Toaster />` once and call `toast.*` from any function or effect.",
        ],
      },
    },
    design: {
      es: "Notificaciones limpias y discretas que informan sin interrumpir el flujo del usuario, listas para integrarse en interfaces minimalistas.",
      en: "Clean, unobtrusive notifications that communicate state without breaking user flow, tailored for minimalist interfaces.",
    },
    captures: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
