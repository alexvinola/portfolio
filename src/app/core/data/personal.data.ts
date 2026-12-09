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
    es: 'Diseño y evalúo agentes de IA con tool calling y MCP. También trabajo en arquitectura de software y desarrollo aplicaciones full stack con Java, .NET y Angular, incluidas APIs REST e integraciones con otros sistemas.',
    en: 'I design and evaluate AI agents with tool calling and MCP. I work on software architecture and build full-stack applications with Java, .NET and Angular, including REST APIs and integrations with other systems.',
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
