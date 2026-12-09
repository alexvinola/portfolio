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
        es: 'Trabajo en arquitectura de software, diseño técnico e implementación con Java, Spring Boot, Angular y Python. Actualmente colaboro con el Digital Hub de Ferrovial, donde participo en las decisiones de arquitectura y en el desarrollo de productos digitales con prácticas de ingeniería que integran la IA desde el diseño.',
        en: 'I work on software architecture, technical design and implementation using Java, Spring Boot, Angular and Python. I currently collaborate with Ferrovial’s Digital Hub, contributing to architectural decisions and the development of digital products through AI-native engineering practices.',
      },
      {
        es: 'Diseño y desarrollo sistemas de agentes de IA con tool calling y Model Context Protocol (MCP). Defino marcos de evaluación, métricas y líneas base para comparar el comportamiento de los agentes entre versiones. Utilizo MLflow para experimentar y observar sus ejecuciones.',
        en: 'I design and build agentic AI systems using tool calling and Model Context Protocol (MCP), defining evaluation frameworks, metrics and baselines to assess agent behavior across versions, with MLflow for experimentation and observability.',
      },
      {
        es: 'Trabajo con agentes autónomos de código y desarrollo guiado por especificaciones (SDD). Además de los proyectos de cliente, participo en iniciativas internas de IA en hiberus. Investigo y evalúo flujos de trabajo con agentes, técnicas de gestión de contexto, herramientas de ingeniería y metodologías para integrar la IA en el ciclo de desarrollo de software (SDLC).',
        en: 'I work with autonomous coding agents and Spec-Driven Development (SDD). Alongside client projects, I contribute to internal AI initiatives at hiberus, researching and evaluating agentic workflows, context management, engineering tools and methodologies for integrating AI into the software development lifecycle (SDLC).',
      },
      {
        es: 'Clientes: Cruz Roja y Ferrovial.',
        en: 'Clients: Cruz Roja and Ferrovial.',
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
      'Github Copilot',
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
        es: 'Desarrollé y evolucioné la plataforma de datos en tiempo real de Sportium, encargada de distribuir información en vivo a sus webs de apuestas.',
        en: 'Built and evolved Sportium\'s real-time data platform, responsible for streaming live information to its betting websites.',
      },
      {
        es: 'Arquitectura distribuida en .NET con SignalR, WebSockets, Cloudflare y varios niveles de caché para lograr baja latencia, escalabilidad y alta disponibilidad.',
        en: 'Distributed .NET architecture with SignalR, WebSockets, Cloudflare and multi-level caching for low latency, scalability and high availability.',
      },
      {
        es: 'Nuevos microservicios y desarrollo frontend en Angular, cubriendo el ciclo completo con CI/CD y soporte de tercer nivel en producción.',
        en: 'New microservices and Angular frontend work, covering the full lifecycle with CI/CD and third-level production support.',
      },
    ],
    technologies: [
      '.NET',
      'C#',
      'Angular',
      'SignalR',
      'WebSockets',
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
        es: 'Desarrollé apps móviles con .NET MAUI y aplicaciones web con .NET MVC y Angular sobre backends en .NET 7.',
        en: 'Built mobile apps with .NET MAUI and web apps with .NET MVC and Angular on top of .NET 7 backends.',
      },
      {
        es: 'Implementé servicios con Azure Functions y comunicación en tiempo real con SignalR.',
        en: 'Implemented services with Azure Functions and real-time communication with SignalR.',
      },
      {
        es: 'Gestioné la publicación de apps en App Store y Play Store y participé en code reviews y prácticas de calidad.',
        en: 'Managed app releases to the App Store and Play Store and took part in code reviews and quality practices.',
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
      { es: 'Relación con Clientes', en: 'Client Relations' },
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
