import { EmployerExperience, ExperienceItem } from '../models/experience.model';

export const hiberus: EmployerExperience = {
  company: 'hiberus',
  location: { es: 'Zaragoza, España', en: 'Zaragoza, Spain' },
  period: { es: 'Ene 2025 — Actualidad', en: 'Jan 2025 — Present' },
  roles: [
    {
      id: 'hiberus-genai',
      project: { es: 'Proyecto Ferrovial', en: 'Ferrovial project' },
      role: 'Senior Software Engineer — AI Engineering & Architecture',
      period: {
        es: 'Jul 2026 — Actualidad',
        en: 'Jul 2026 — Present',
      },
      current: true,
      summary: {
        es: 'Diseño y desarrollo productos digitales para el Digital Hub de Ferrovial con Java, Spring Boot, Angular y Python, con responsabilidad sobre el diseño técnico y las decisiones de arquitectura. Lidero las iniciativas de desarrollo asistido por IA en hiberus y construyo sistemas agénticos con tool calling y MCP, evaluados con MLflow.',
        en: "I design and build digital products for Ferrovial's Digital Hub with Java, Spring Boot, Angular and Python, owning technical design and architectural decisions. I lead hiberus' AI-assisted development initiatives and build agentic systems with tool calling and MCP, evaluated with MLflow.",
      },
      description: [
        {
          es: 'Me responsabilizo del diseño técnico y de las decisiones de arquitectura de los productos digitales del Digital Hub de Ferrovial, desarrollados con Java, Spring Boot y Angular siguiendo una arquitectura hexagonal.',
          en: "Own technical design and architectural decisions for digital products in Ferrovial's Digital Hub, built with Java, Spring Boot and Angular following hexagonal architecture.",
        },
        {
          es: 'Lidero las iniciativas internas de desarrollo asistido por IA en hiberus, incluidas las prácticas de desarrollo guiado por especificaciones (SDD), el uso de agentes autónomos de código, la ingeniería de contexto y la integración de la IA en el ciclo de desarrollo de software (SDLC).',
          en: "Lead hiberus' internal AI-assisted development initiatives: Spec-Driven Development, autonomous coding agents, context engineering and integrating AI into the SDLC.",
        },
        {
          es: 'Cogestiono la colaboración de hiberus con Anthropic (Claude) y acompaño a los ingenieros de mi departamento en el paso de un uso puntual de la IA a un desarrollo que parte de las especificaciones y se guía por la arquitectura.',
          en: "Co-manage hiberus' partnership with Anthropic (Claude) and coach engineers in my department on moving from ad-hoc AI usage to spec-first, architecture-driven development.",
        },
        {
          es: 'Diseño y desarrollo sistemas agénticos con tool calling, MCP y orquestación de agentes, con métricas de evaluación y líneas base en MLflow.',
          en: 'Design and build agentic AI systems with tool calling, MCP and agent orchestration, with evaluation metrics and baselines in MLflow.',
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
      project: { es: 'Proyecto Sportium', en: 'Sportium project' },
      role: 'Full Stack Software Engineer',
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
  ],
};

export const experience: ExperienceItem[] = [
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
