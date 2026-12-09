import { Localized } from '../models/localized.model';

export interface PersonalStat {
  num: string;
  label: Localized;
}

const givenName = 'Alejandro';
const familyName = 'Viñola';
const role = 'Senior Software Engineer';

export const personal = {
  siteUrl: 'https://alexvinola.com/',
  name: `${givenName} ${familyName}`,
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
  tagline: 'Java · C# · TypeScript · Angular · Spring Boot · IA',
  location: {
    es: 'Zaragoza, Aragón, España',
    en: 'Zaragoza, Aragón, Spain',
  } satisfies Localized,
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
    { num: '3+',  label: { es: 'años exp.',     en: 'years exp.' } },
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
