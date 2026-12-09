import { ExperienceItem } from '../models/experience.model';

export const experience: ExperienceItem[] = [
  {
    id: 'hiberus-genai',
    company: {
      es: 'hiberus · Zaragoza, España',
      en: 'hiberus · Zaragoza, Spain',
    },
    role: 'Senior Software Engineer — AI Engineering & Architecture',
    period: {
      es: 'Jul 2026 — Actualidad',
      en: 'Jul 2026 — Present',
    },
    current: true,
    summary: {
      es: 'Colaboro con el Digital Hub de Ferrovial en arquitectura y desarrollo de productos digitales. Diseño agentes con tool calling y MCP, defino métricas y líneas base para evaluarlos con MLflow e investigo cómo integrar la IA en el ciclo de desarrollo de hiberus.',
      en: 'I work with Ferrovial’s Digital Hub on software architecture and digital products. I build agents with tool calling and MCP, define metrics and baselines to evaluate them with MLflow, and explore how to integrate AI into the development lifecycle at hiberus.',
    },
    description: [
      {
        es: 'Diseño e implemento productos digitales con Java, Spring Boot, Angular y Python, y contribuyo a las decisiones de arquitectura, diseño técnico e ingeniería.',
        en: 'Design and implement digital products with Java, Spring Boot, Angular and Python, contributing to software architecture, technical design and engineering decisions.',
      },
      {
        es: 'Colaboro con el Digital Hub de Ferrovial en especificaciones de producto, decisiones de arquitectura y entrega de software con prácticas que integran la IA desde el diseño.',
        en: "Work with Ferrovial's Digital Hub on product specifications, architectural decisions and software delivery through AI-native engineering practices.",
      },
      {
        es: 'Diseño y desarrollo sistemas de agentes de IA con tool calling, Model Context Protocol (MCP) y orquestación de agentes.',
        en: 'Design and build agentic AI systems using tool calling, MCP and agent orchestration.',
      },
      {
        es: 'Defino marcos de evaluación, métricas y líneas base para comparar el comportamiento de los agentes entre versiones. Utilizo MLflow para trazas y experimentación.',
        en: 'Define evaluation frameworks, metrics and baselines to assess agent behavior across versions, using MLflow for tracing and experimentation.',
      },
      {
        es: 'Contribuyo a iniciativas internas de ingeniería con IA en hiberus. Trabajo con agentes autónomos de código y desarrollo guiado por especificaciones (SDD). Investigo y evalúo flujos de trabajo con agentes, técnicas de gestión de contexto y herramientas y metodologías para integrar la IA en el ciclo de desarrollo de software (SDLC).',
        en: 'Contribute to internal AI engineering initiatives at hiberus. Work with autonomous coding agents and Spec-Driven Development (SDD). Research and evaluate agent workflows, context management techniques, and engineering tools and methods for integrating AI into the software development lifecycle (SDLC).',
      },
      {
        es: 'Clientes · Ferrovial y Cruz Roja.',
        en: 'Clients · Ferrovial and Cruz Roja.',
      },
    ],
    technologies: [
      'Python',
      'Java',
      'Spring Boot',
      'Angular',
      'GenAI',
      { es: 'Agentes LLM', en: 'LLM Agents' },
      'MCP',
      'MLflow',
      { es: 'Arquitectura Hexagonal', en: 'Hexagonal Architecture' },
      'Claude',
      'GitHub Copilot',
      'Kubernetes',
      'GIS',
      'SCRUM',
    ],
  },
  {
    id: 'sportium',
    company: {
      es: 'Hiberus · Zaragoza, España',
      en: 'Hiberus · Zaragoza, Spain',
    },
    role: 'Full Stack Software Engineer — Sportium',
    period: {
      es: 'Ene 2025 — Jul 2026',
      en: 'Jan 2025 — Jul 2026',
    },
    current: false,
    summary: {
      es: 'Desarrollé la plataforma de datos en directo de Sportium con microservicios .NET, SignalR y Angular. Trabajé en la caché, la entrega con CI/CD y el soporte en producción.',
      en: 'I built out Sportium’s live data platform with .NET microservices, SignalR and Angular. I worked on caching, CI/CD and production support.',
    },
    description: [
      {
        es: 'Desarrollé microservicios .NET que distribuían datos deportivos en vivo a las webs de apuestas de Sportium. Usé SignalR y WebSockets para enviar las actualizaciones y varios niveles de caché para mantener baja la latencia.',
        en: "Built .NET microservices that distributed live sports data to Sportium's betting sites, using SignalR and WebSockets to push updates and layered caching to keep response times low.",
      },
      {
        es: 'Desarrollé funcionalidades en Angular y entregué cambios mediante CI/CD. La arquitectura distribuida usaba Cloudflare para facilitar la escalabilidad y la alta disponibilidad.',
        en: 'Developed Angular features and delivered changes through CI/CD. The distributed architecture used Cloudflare to support scalability and high availability.',
      },
      {
        es: 'Di soporte de tercer nivel (L3) a la plataforma en producción.',
        en: 'Provided third-line (L3) support for the platform in production.',
      },
    ],
    technologies: [
      '.NET',
      'C#',
      'Angular',
      'SignalR',
      'WebSockets',
      { es: 'Caché distribuida', en: 'Distributed caching' },
      'Cloudflare',
      { es: 'Microservicios', en: 'Microservices' },
      'CI/CD',
      'TypeScript',
      'SCRUM',
    ],
  },
  {
    id: 'integra-full-stack',
    company: {
      es: 'Integra Tecnología · Zaragoza, España',
      en: 'Integra Tecnología · Zaragoza, Spain',
    },
    role: 'Full Stack / Mobile Developer',
    period: {
      es: 'Jul 2023 — Dic 2024',
      en: 'Jul 2023 — Dec 2024',
    },
    summary: {
      es: 'Desarrollé aplicaciones móviles con .NET MAUI y webs con Angular y .NET. Implementé servicios en Azure Functions y gestioné publicaciones en App Store y Play Store.',
      en: 'I built mobile apps with .NET MAUI and web apps with Angular and .NET. I implemented Azure Functions and managed releases to the App Store and Play Store.',
    },
    description: [
      {
        es: 'Desarrollé apps móviles con .NET MAUI y aplicaciones web con .NET MVC y Angular sobre backends en .NET 7. Gestioné las publicaciones en App Store y Play Store.',
        en: 'Built mobile apps with .NET MAUI and web apps with .NET MVC and Angular on .NET 7 backends, and managed releases to the App Store and Play Store.',
      },
      {
        es: 'Implementé servicios en Azure Functions, integraciones REST con sistemas externos y comunicación en tiempo real con SignalR.',
        en: 'Implemented Azure Functions services, REST API integrations with external systems and real-time communication with SignalR.',
      },
      {
        es: 'Participé en revisiones de código y prácticas de calidad y trabajé directamente con clientes.',
        en: 'Took part in code reviews and quality practices, and worked directly with clients.',
      },
    ],
    technologies: [
      '.NET MAUI',
      '.NET MVC',
      'Angular',
      'Azure Functions',
      'SignalR',
      'React Native',
      'jQuery',
    ],
  },
  {
    id: 'integra-practicas',
    company: {
      es: 'Integra Tecnología · Zaragoza, España',
      en: 'Integra Tecnología · Zaragoza, Spain',
    },
    role: {
      es: 'Prácticas de Desarrollo Software',
      en: 'Software Development Intern',
    },
    period: {
      es: 'Mar 2023 — Jun 2023',
      en: 'Mar 2023 — Jun 2023',
    },
    summary: {
      es: 'Desarrollé una aplicación de gestión de actividades con Angular y .NET, con importación de archivos, correo SMTP y autenticación por tokens.',
      en: 'I worked on an activity management app with Angular and .NET, including file imports, SMTP email and token-based authentication.',
    },
    description: [
      {
        es: 'App web empresarial de gestión de actividades con Angular, PrimeNG y .NET: importación/exportación de archivos, envío SMTP y autenticación con tokens y refresh tokens.',
        en: 'Enterprise activity-management web app with Angular, PrimeNG and .NET: file import/export, SMTP email sending and token / refresh-token authentication.',
      },
    ],
    technologies: ['Angular', 'PrimeNG', 'Bootstrap', '.NET', 'JWT'],
  },
];
