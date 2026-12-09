import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { experience, hiberus } from '../src/app/core/data/experience.data';
import { defaultLang, translations } from '../src/app/core/data/i18n.data';
import { personal } from '../src/app/core/data/personal.data';
import { featuredProjects } from '../src/app/core/data/projects.data';
import { technicalSkills } from '../src/app/core/data/skills.data';
import { ExperienceRole } from '../src/app/core/models/experience.model';
import { Localized, resolveLocalized } from '../src/app/core/models/localized.model';

const output = '.generated/profile';
const labels = translations[defaultLang];
const text = (value: Localized) => resolveLocalized(value, defaultLang);
const link = (label: string, url: string) => `[${label}](${new URL(url, personal.siteUrl).href})`;
const currentRole = hiberus.roles.find((item) => item.current);
const roleTitle = text(currentRole?.role ?? personal.role);
const fullProfile = `${roleTitle} · ${text(personal.location)}.`;
const { duration, since } = personal.professionalExperience;
const experienceStart = text(since);
const relocation = `${text(personal.relocation.label)} (${personal.relocation.regions.join(', ')})`;

const cvLink = link('CV (PDF)', personal.cvFile);
const experienceLink = link(labels['nav.experience'], '#experience');
const projectsLink = link(labels['nav.projects'], '#projects');
const contactLink = link(labels['nav.contact'], '#contact');
const mainLinks = [cvLink, experienceLink, projectsLink, contactLink];

const technologies = (items: readonly Localized[]) =>
  `- **${labels['projects.detail.stack']}** · ${items.map(text).join(', ')}.`;

const languages = [labels['profile.language.es'], labels['profile.language.en.detail']];
const education = personal.education;
const quickFacts = [
  ...(currentRole
    ? [
        `- **Current role** · ${roleTitle} · ${hiberus.company} · ${text(currentRole.project)} · ${text(currentRole.period)}`,
      ]
    : []),
  `- **Professional experience** · ${duration} (since ${experienceStart})`,
  `- **Location** · ${text(personal.location)} (${personal.timeZone})`,
  `- **Relocation** · ${relocation}`,
  `- **Languages** · ${languages.join(' · ')}`,
  `- **Education** · ${text(education.degree)} · ${education.institution} · ${text(education.distinction)}`,
];

const roleDetails = (item: ExperienceRole) => [
  ...item.description.map((detail) => `- ${text(detail)}`),
  technologies(item.technologies),
  '',
];

const experienceLines = [
  `### ${hiberus.company} · ${text(hiberus.location)} · ${text(hiberus.period)}`,
  '',
  ...hiberus.roles.flatMap((item) => [
    `#### ${link(text(item.role), `#${item.id}`)} · ${text(item.project)} · ${text(item.period)}`,
    '',
    text(item.summary),
    '',
    ...roleDetails(item),
  ]),
  ...experience.flatMap((item) => [
    `### ${link(text(item.role), `#${item.id}`)} · ${text(item.company)} · ${text(item.period)}`,
    '',
    ...roleDetails(item),
  ]),
];

const projectLines = featuredProjects.flatMap((project) => {
  const links = [];
  if (!project.sourcePrivate && project.links?.github)
    links.push(link(labels['projects.cta.code'], project.links.github));
  if (project.links?.demo) links.push(link(labels['projects.cta.demo'], project.links.demo));
  if (project.links?.article)
    links.push(link(labels['projects.cta.article'], project.links.article));
  const screenshot = project.gallery?.[0];
  if (screenshot) links.push(link(labels['projects.cta.gallery'], screenshot.src));
  const context = project.context ? ` · ${text(project.context)}` : '';
  const year = project.year ? ` · ${project.year}` : '';
  return [
    `### ${link(project.name, `#${project.id}`)}${context}${year} · ${text(project.tagline)}`,
    '',
    `- ${text(project.summary)}`,
    `- ${text(project.contribution)}`,
    ...(project.status ? [`- **Status** · ${text(project.status)}.`] : []),
    technologies(project.technologies),
    ...(links.length ? [`- **Links** · ${links.join(' · ')}`] : []),
    '',
  ];
});

const markdown = [
  `# ${personal.fullName}`,
  '',
  fullProfile,
  '',
  ...personal.longProfile.flatMap((paragraph) => [text(paragraph), '']),
  mainLinks.join(' · '),
  '',
  '## Quick facts',
  '',
  ...quickFacts,
  '',
  `## ${labels['experience.title']}`,
  '',
  ...experienceLines,
  '## Technical skills',
  '',
  ...technicalSkills.map(({ title, items }) => `- **${text(title)}** · ${items.join(', ')}.`),
  '',
  `## ${labels['nav.projects']}`,
  '',
  ...projectLines,
  '## Education',
  '',
  `- **${text(education.degree)}** · ${education.institution}, ${education.location} · ${text(education.distinction)}`,
  '',
  '## Languages',
  '',
  ...languages.map((language) => `- ${language}`),
  '',
  `## ${labels['nav.contact']}`,
  '',
  [
    link(personal.email, `mailto:${personal.email}`),
    link('LinkedIn', personal.social.linkedin),
    link('GitHub', personal.social.github),
    link('Hugging Face', personal.social.huggingface),
  ].join(' · '),
  '',
  link(labels['footer.source'], personal.siteSourceUrl),
  '',
].join('\n');

const llmsLocation = 'Zaragoza, Spain';
const currentProject = currentRole ? `, ${text(currentRole.project)}` : '';
const llms = [
  `# ${personal.fullName}`,
  '',
  `> ${personal.role} at ${hiberus.company}${currentProject} (${llmsLocation}). ${duration} of professional experience (since ${experienceStart}) building distributed systems and full-stack applications with Java/Spring Boot, C#/.NET, Python and Angular. In GenAI, designs agentic systems with tool calling and MCP, and evaluates them with MLflow.`,
  '',
  "- Current work at Ferrovial: Designs and builds digital products for the Digital Hub, including Java/Spring Boot microservices. Owns technical design and architectural decisions, applies hexagonal architecture, and works with Angular and Python.",
  `- Location: ${llmsLocation} (${personal.timeZone}). ${relocation}.`,
  '- Languages: Spanish (native), English (B2, professional working proficiency).',
  "- Highlights: First prize at NASA Space Apps Challenge Zaragoza 2026 (PULSAR); L3 production support for Sportium's real-time sports data platform; Stemma CLI, an open-source Go tool.",
  `- Contact: ${personal.email} · ${link('LinkedIn', personal.social.linkedin)} · ${link('GitHub', personal.social.github)}`,
  '',
  '## Start here',
  '',
  `- ${link(labels['profile.markdown'], '/index.md')}: full profile with roles, dates, technologies and projects.`,
  `- ${cvLink}: curriculum vitae.`,
  '',
  '## Portfolio sections',
  '',
  `- ${experienceLink}: employers, roles and dates.`,
  `- ${projectsLink}: personal and team projects, with code and demos.`,
  `- ${contactLink}: email and public profiles.`,
  '',
].join('\n');

mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'index.md'), markdown, 'utf8');
writeFileSync(join(output, 'llms.txt'), llms, 'utf8');
