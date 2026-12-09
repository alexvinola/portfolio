import { ProjectItem } from '../models/project.model';
import { harmoniaGallery } from './harmonia.gallery';

export const projects: ProjectItem[] = [
  {
    id: 'pulsar',
    name: 'PULSAR',
    context: { es: 'Hackathon en equipo', en: 'Hackathon team project' },
    tagline: {
      es: 'Primer premio · NASA Space Apps Challenge de Zaragoza',
      en: 'First prize · NASA Space Apps Challenge in Zaragoza',
    },
    summary: {
      es: 'Desarrollamos un prototipo para que un astronauta pueda comprobar su nivel de fatiga sin conexión. Utiliza la cámara del portátil y una prueba de tiempo de reacción.',
      en: 'We built a prototype that lets astronauts check their fatigue levels offline using a laptop camera and a reaction time test.',
    },
    contribution: {
      es: 'En el equipo de tres, trabajé en la detección de fatiga, la prueba de reacción y el agente local con Gemma.',
      en: 'On the three-person team, I worked on fatigue detection, the reaction time test and the local Gemma agent.',
    },
    description: {
      es: 'La cámara registra señales como los bostezos y el panel incluye una prueba de tiempo de reacción. Un clasificador estima la fatiga, un motor de reglas selecciona una recomendación y Gemma la explica en lenguaje natural. Todo se procesa en el portátil.',
      en: 'The camera tracks signs such as yawning, and the dashboard includes a reaction time test. A classifier estimates fatigue, a rules engine picks a recommendation, and Gemma explains it in plain language. All processing runs on the laptop.',
    },
    authorship: {
      es: 'Equipo 112 Pulsar · Alejandro Giménez Garulo, Samir Ahmimoud y Alejandro Viñola Robles',
      en: 'Team 112 Pulsar · Alejandro Giménez Garulo, Samir Ahmimoud and Alejandro Viñola Robles',
    },
    status: {
      es: 'Seleccionado para la fase internacional',
      en: 'Selected for the international round',
    },
    technologies: ['Python', 'FastAPI', 'Next.js', 'MediaPipe', 'Gemma'],
    category: 'ai',
    links: {
      github: 'https://github.com/alexvinola/nasa-hackathon',
      demo: 'https://pulsar-challenge.duckdns.org/',
      article: 'https://es.linkedin.com/posts/nasa-space-apps-zaragoza_hackathon-zaragoza-spaceapps-activity-7530525580472127488-CdAy',
    },
    featured: true,
    year: '2026',
  },
  {
    id: 'harmonia',
    name: 'Harmonia',
    context: { es: 'Proyecto personal', en: 'Personal project' },
    tagline: {
      es: 'Soporte e ingeniería, conectados.',
      en: 'Support and engineering, connected.',
    },
    summary: {
      es: 'Plataforma multi-tenant de Helpdesk y gestión de incidentes. Conecta las peticiones de clientes con el trabajo de ingeniería, con workflows configurables mediante un editor visual.',
      en: 'A multi-tenant Helpdesk and incident management platform. It connects customer requests with engineering work, with configurable workflows built in a visual editor.',
    },
    contribution: {
      es: 'Construí la plataforma en Java y Angular. Estoy integrando Kadmos, un agente de investigación de incidentes con evaluaciones y trazas en MLflow.',
      en: 'I built the platform in Java and Angular. I’m integrating Kadmos, an incident investigation agent with evals and MLflow tracing.',
    },
    description: {
      es: 'Harmonia reúne el soporte al cliente y la gestión de incidentes técnicos en una misma aplicación. Una petición de Helpdesk puede escalarse a un incidente que ingeniería acepta o devuelve, manteniendo el contexto y la trazabilidad en ambos lados. Cada organización trabaja con sus propios datos, roles y flujos configurables.',
      en: 'Harmonia brings customer support and technical incident management into one application. A Helpdesk request can be escalated to an incident that engineering accepts or returns, preserving context and traceability on both sides. Each organization has its own isolated data, roles and configurable workflows.',
    },
    status: { es: 'Funcional · Integrando un agente de IA', en: 'Functional · Integrating an AI agent' },
    authorship: {
      es: 'Proyecto personal de Alejandro Viñola · Desarrollo full stack',
      en: 'A personal project by Alejandro Viñola · Full stack development',
    },
    sourcePrivate: true,
    technologies: ['Java', 'Spring Boot', 'Spring Modulith', 'Angular', 'PostgreSQL', 'OpenAPI', 'Docker'],
    category: 'web',
    highlights: [
      {
        es: 'Helpdesk con integración de email, escalado a incidentes y postmortems con acciones de seguimiento.',
        en: 'Helpdesk with email integration, escalation to incidents and postmortems with follow-up actions.',
      },
      {
        es: 'Editor visual de workflows en SVG, con borradores y versiones publicadas inmutables.',
        en: 'An SVG visual workflow editor with drafts and immutable published versions.',
      },
      {
        es: 'Monolito modular con arquitectura hexagonal y pruebas de integración sobre PostgreSQL real.',
        en: 'A modular monolith with hexagonal architecture and integration tests against real PostgreSQL.',
      },
      {
        es: 'En desarrollo: Kadmos, un agente de IA que investiga incidencias, con evals, jueces LLM y trazas en MLflow.',
        en: 'In progress: Kadmos, an AI agent that investigates incidents, with evals, LLM judges and MLflow tracing.',
      },
    ],
    details: [
      {
        title: { es: 'Por qué lo construí', en: 'Why I built it' },
        body: {
          es: 'Quería que mi portfolio reflejara también lo que hago en mi día a día: desarrollar aplicaciones de negocio completas. Harmonia nació para dar espacio a ese trabajo junto a mis proyectos de investigación en IA, llevando una idea desde el dominio y la API hasta la interfaz y el despliegue. La aplicación ya es funcional y continúo mejorándola.',
          en: 'I wanted my portfolio to also reflect my day-to-day work: building complete business applications. Harmonia grew out of that goal alongside my AI research projects, taking an idea from the domain and API through to the interface and deployment. The application is already functional and I continue to improve it.',
        },
      },
      {
        title: { es: 'Del correo al incidente', en: 'From email to incident' },
        body: {
          es: 'Los correos entrantes se convierten en peticiones y las respuestas mantienen el mismo hilo. Soporte gestiona prioridad, asignación y conversación; ingeniería trabaja con severidades, participantes, evidencias y postmortems. El escalado conecta ambos dominios sin perder su independencia.',
          en: 'Incoming emails become requests and replies stay in the same thread. Support manages priority, assignment and conversation; engineering works with severity levels, participants, evidence and postmortems. Escalation connects both domains while keeping them independent.',
        },
      },
      {
        title: { es: 'Flujos propios para cada organización', en: 'Workflows for each organization' },
        body: {
          es: 'El editor visual permite definir estados, transiciones, roles y campos obligatorios sobre un canvas SVG propio. Los flujos se editan como borradores y se publican como versiones inmutables: cambiar un flujo no altera las peticiones creadas con una versión anterior.',
          en: 'The visual editor defines states, transitions, roles and required fields on a custom SVG canvas. Workflows are edited as drafts and published as immutable versions: changing a workflow does not alter requests created with an earlier version.',
        },
      },
      {
        title: { es: 'Arquitectura y fiabilidad', en: 'Architecture and reliability' },
        body: {
          es: 'Backend en Java y Spring Boot, organizado por capacidades de negocio con Spring Modulith y arquitectura hexagonal. API contract-first con OpenAPI, frontend en Angular con Signals y PostgreSQL con Liquibase. Las decisiones de fiabilidad incluyen idempotencia, concurrencia optimista y sesiones con cookie HttpOnly y protección CSRF. Tests con Testcontainers y Vitest, CI con GitHub Actions y despliegue con Docker.',
          en: 'A Java and Spring Boot backend organized by business capability with Spring Modulith and hexagonal architecture. A contract-first OpenAPI API, an Angular frontend with Signals and PostgreSQL with Liquibase. Reliability decisions include idempotency, optimistic concurrency and HttpOnly cookie sessions with CSRF protection. Tests use Testcontainers and Vitest, with GitHub Actions CI and Docker deployment.',
        },
      },
      {
        title: { es: 'En desarrollo: Kadmos, el agente de incidencias', en: 'In progress: Kadmos, the incident agent' },
        body: {
          es: 'Kadmos es un agente en Python que estoy construyendo para integrarlo en Harmonia. Investiga una incidencia separando hechos, hipótesis con sus evidencias, información que falta y próximos pasos, y comprueba que cada evidencia citada existe. Lo desarrollo por hitos sobre incidencias sintéticas: primero salida estructurada con trazas en MLflow; después evals con un dataset etiquetado, scorers deterministas, jueces LLM y un gate contra una línea base aprobada; y ahora tool calling, para que el modelo pida los logs, métricas y notas que necesita en lugar de recibirlos todos.',
          en: 'Kadmos is a Python agent I am building to integrate into Harmonia. It investigates an incident by separating facts, hypotheses with their evidence, missing information and next steps, and checks that every cited piece of evidence exists. I am building it in milestones on synthetic incidents: first structured output with MLflow tracing; then evals with a labeled dataset, deterministic scorers, LLM judges and a gate against an approved baseline; and now tool calling, so the model requests the logs, metrics and notes it needs instead of receiving them all.',
        },
      },
    ],
    gallery: harmoniaGallery,
    featured: true,
    year: '2026',
  },
  {
    id: 'stemma-cli',
    name: 'Stemma CLI',
    summary: {
      es: 'Mantiene las instrucciones de repositorio sincronizadas entre Copilot, Claude Code, Codex y Kiro.',
      en: 'Keeps repository instructions in sync across Copilot, Claude Code, Codex and Kiro.',
    },
    contribution: {
      es: 'Construí un compilador local y determinista en Go con artefactos verificados en CI.',
      en: 'I built a deterministic, local compiler in Go with CI-verified artifacts.',
    },
    tagline: {
      es: 'Un contexto. Todos los agentes de código.',
      en: 'One context. Every coding agent.',
    },
    description: {
      es: 'Compilador determinista y local-first para el contexto de los agentes de código. Escribes la guía del repositorio una sola vez en un proyecto canónico y Stemma la compila al formato nativo de cada agente, así que CLAUDE.md, .github/copilot-instructions.md, AGENTS.md o .kiro/steering/ dejan de ser copias que divergen y pasan a ser artefactos generados y verificados en CI. No es una herramienta de IA: no hay modelo de lenguaje, ni llamadas de red, ni telemetría; cada decisión sale de una gramática explícita.',
      en: 'A deterministic, local-first compiler for coding-agent context. You write your repository guidance once in a canonical project and Stemma compiles it into every agent\'s native format, so CLAUDE.md, .github/copilot-instructions.md, AGENTS.md or .kiro/steering/ stop being copies that drift and become build artifacts, generated and verified in CI. It is not an AI tool: no language model, no network calls, no telemetry — every decision comes from an explicit grammar.',
    },
    technologies: ['Go', 'CLI', 'Compiler', 'AI Agents', 'CI/CD'],
    category: 'tooling',
    highlights: [
      {
        es: 'Determinista y explicable: mismo input, mismos bytes, y cada entidad recibe un resultado trazable por target (exact, adapted, lossy, blocked o skipped)',
        en: 'Deterministic and explainable: same input, same bytes, and every entity gets one traceable outcome per target (exact, adapted, lossy, blocked or skipped)',
      },
      {
        es: 'Importa y exporta GitHub Copilot, Claude Code, Codex (AGENTS.md) y Kiro, con una matriz de compatibilidad trazada a la documentación oficial de cada proveedor',
        en: 'Imports and exports GitHub Copilot, Claude Code, Codex (AGENTS.md) and Kiro, with a capability matrix traced to each provider\'s official documentation',
      },
      {
        es: '~12.000 líneas de Go sin dependencias, ~230 tests, fixtures golden por proveedor, fuzzing y CI multiplataforma en Linux, macOS y Windows',
        en: '~12,000 lines of Go with zero dependencies, ~230 tests, golden fixtures per provider, fuzz targets and cross-platform CI on Linux, macOS and Windows',
      },
    ],
    links: {
      github: 'https://github.com/alexvinola/stemma-cli',
      demo: 'https://stemmacli.alexvinola.com',
    },
    featured: true,
    year: '2026',
  },
  {
    id: 'ai-playground',
    name: 'AI Playground',
    tagline: {
      es: 'Experimentos rápidos con modelos generativos',
      en: 'Quick experiments with generative models',
    },
    summary: {
      es: 'Laboratorio para probar ideas con modelos generativos antes de llevarlas a un flujo estable.',
      en: 'A sandbox for testing generative model ideas before turning them into a repeatable workflow.',
    },
    contribution: {
      es: 'Escribí notebooks en Python para experimentar con RAG, embeddings y evaluación.',
      en: 'I wrote Python notebooks to experiment with RAG, embeddings and evaluation.',
    },
    description: {
      es: 'Espacio de exploración con modelos generativos, RAG, embeddings y evaluación. Pensado para iterar deprisa sobre ideas antes de llevarlas a un workflow estable.',
      en: 'A space to explore generative models, RAG, embeddings and evaluation. Built to iterate fast on ideas before promoting them to a stable workflow.',
    },
    technologies: ['Python', 'Jupyter', 'LLMs', 'Embeddings', 'RAG', 'Hugging Face', 'Transformers', 'Finetuning'],
    category: 'ai',
    links: { github: 'https://github.com/alexvinola/AI_Playground' },
    featured: true,
    year: '2026',
  },
  {
    id: 'noumordevs',
    name: 'NoumorDevs',
    tagline: {
      es: 'Base de conocimiento sobre ingeniería de software con IA',
      en: 'A knowledge base for software engineering with AI',
    },
    summary: {
      es: 'Reúne guías, casos y referencias para diseñar software, incorporar IA y elegir modelos según el caso de uso.',
      en: 'Brings together guides, case studies and references for designing software, integrating AI and choosing models for specific use cases.',
    },
    contribution: {
      es: 'Rediseñé la web y organicé el contenido en un atlas bilingüe con buscador. Publiqué un índice en Markdown y un servidor MCP de solo lectura para que los asistentes consulten el catálogo.',
      en: 'I redesigned the site and organized its content into a searchable bilingual atlas. I published a Markdown index and a read-only MCP server so assistants can consult the catalog.',
    },
    description: {
      es: 'NoumorDevs conecta arquitectura de software, desarrollo guiado por especificaciones y diseño de sistemas de IA. Cada tema enlaza conceptos con ejemplos y decisiones para ayudar a elegir un enfoque y entender sus implicaciones.',
      en: 'NoumorDevs connects software architecture, spec-driven development and AI system design. Each topic links concepts to examples and decisions, helping readers choose an approach and understand its trade-offs.',
    },
    highlights: [
      {
        es: 'Buscador por áreas y temas con enlaces directos a las fichas del atlas.',
        en: 'Search by area and topic, with direct links to atlas entries.',
      },
      {
        es: 'Casos prácticos sobre revisión de cambios asistidos por IA y evolución de un buscador interno a RAG con citas.',
        en: 'Case studies on AI-assisted code review and evolving internal search into RAG with citations.',
      },
      {
        es: 'La web, el índice Markdown y el servidor MCP comparten un catálogo de contenido versionado.',
        en: 'The site, Markdown index and MCP server share a versioned content catalog.',
      },
    ],
    sourcePrivate: true,
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'Markdown', 'MCP'],
    category: 'learning',
    links: { demo: 'https://noumordevs.alexvinola.com/' },
    featured: true,
    year: '2026',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const aiWorkflows = {
  name: 'AI Workflows',
  url: 'https://github.com/alexvinola/AI_Workflows',
  summary: {
    es: 'Notebooks sobre orquestación de agentes, evaluación de modelos y automatización con LLMs.',
    en: 'Notebooks on agent orchestration, model evaluation and automation with LLMs.',
  },
};
