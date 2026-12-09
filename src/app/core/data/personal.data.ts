import { Localized } from '../models/localized.model';

export interface PersonalStat {
  num: string;
  label: Localized;
}

const givenName = 'Alejandro';
const familyName = 'Viñola';
const role = 'Senior Software Engineer';
const yearsOfExperience = '3+';
const experienceDuration = 'Nearly 4 years';
const experienceStart = { es: 'marzo de 2023', en: 'March 2023' };

export const personal = {
  siteUrl: 'https://alexvinola.com/',
  siteSourceUrl: 'https://github.com/alexvinola/portfolio',
  name: `${givenName} ${familyName}`,
  fullName: `${givenName} ${familyName} Robles`,
  givenName,
  familyName,
  shortName: 'Alex Viñola',
  role,
  profile: {
    es: 'Desarrollo aplicaciones full stack con Java (Spring Boot), C# (.NET) y Angular (TypeScript). Trabajo en arquitectura de software, APIs REST, integraciones y plataformas de datos en tiempo real.',
    en: 'I build full-stack applications with Java (Spring Boot), C# (.NET) and Angular (TypeScript). I work on software architecture, REST APIs, system integrations and real-time data platforms.',
  } satisfies Localized,
  aiProfile: {
    es: 'En GenAI, diseño agentes con tool calling y MCP. Trabajo con Python y uso MLflow para evaluar su comportamiento.',
    en: 'In GenAI, I design agents with tool calling and MCP. I work with Python and use MLflow to evaluate agent behavior.',
  } satisfies Localized,
  longProfile: [
    {
      es: 'Diseño y construyo sistemas distribuidos, servicios backend y aplicaciones full stack con Java (Spring Boot), C# (.NET), Python y Angular (TypeScript). Trabajo en arquitectura de software, APIs REST, integraciones y plataformas de datos en tiempo real.',
      en: `I'm a software engineer with ${experienceDuration.toLowerCase()} of experience (since ${experienceStart.en}) designing and building distributed systems, backend services and full-stack applications with Java (Spring Boot), C# (.NET), Python and Angular (TypeScript). I work on software architecture, REST APIs, system integrations and real-time data platforms.`,
    },
    {
      es: 'En GenAI, diseño y desarrollo sistemas de agentes con tool calling y Model Context Protocol (MCP). Defino marcos de evaluación, métricas y líneas base para medir su comportamiento y uso MLflow para trazas y experimentación.',
      en: 'In GenAI, I design and build agentic systems with tool calling and the Model Context Protocol (MCP), and I define evaluation frameworks, metrics and baselines to assess agent behavior, using MLflow for tracing and experimentation.',
    },
    {
      es: 'Me interesa la intersección entre la arquitectura de software, los sistemas distribuidos y la inteligencia artificial aplicada.',
      en: 'My interests lie at the intersection of software architecture, distributed systems and applied artificial intelligence.',
    },
  ] satisfies Localized[],
  tagline: 'Java · C# · TypeScript · Angular · Spring Boot · IA',
  location: {
    es: 'Zaragoza, Aragón, España',
    en: 'Zaragoza, Aragón, Spain',
  } satisfies Localized,
  relocation: {
    label: { es: 'Abierto a reubicación', en: 'Open to relocation' },
    regions: ['EU', 'Switzerland', 'Nordics', 'United States'],
  },
  timeZone: 'Europe/Madrid',
  professionalExperience: {
    duration: experienceDuration,
    since: experienceStart,
  },
  education: {
    degree: {
      es: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      en: 'Advanced Vocational Diploma in Multiplatform Application Development (Técnico Superior en Desarrollo de Aplicaciones Multiplataforma, DAM)',
    },
    institution: 'CPIFP Los Enlaces',
    location: 'Zaragoza',
    distinction: {
      es: 'Mención de honor en el proyecto final.',
      en: 'Honorable Mention for the final project.',
    },
  },
  email: 'hello@alexvinola.com',
  emailAlt: 'avr5098@gmail.com',
  cvFile: '/cv-alejandro-vinola.pdf',
  social: {
    github: 'https://github.com/alexvinola',
    githubHandle: '@alexvinola',
    linkedin: 'https://www.linkedin.com/in/alejandrovinola/',
    linkedinHandle: '/in/alejandrovinola',
    huggingface: 'https://huggingface.co/alexvinola',
    huggingfaceHandle: '@alexvinola',
  },
  stats: [
    { num: yearsOfExperience, label: { es: 'años exp.', en: 'years exp.' } },
    { num: '2',   label: { es: 'empresas',      en: 'companies' } },
    { num: 'B2',  label: { es: 'inglés',        en: 'english' } },
    { num: '∞',   label: { es: 'aprendiendo',   en: 'learning' } },
  ] as PersonalStat[],
  typedRoles: [
    role,
    'GenAI Engineer',
    'AI Agents Builder',
    'Full Stack Developer',
    'Java Engineer',
    'Angular Specialist',
    '.NET Engineer',
    'Aspiring Architect & Tech Lead',
  ],
};
