import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { experience } from '../src/app/core/data/experience.data';
import { defaultLang, translations } from '../src/app/core/data/i18n.data';
import { personal } from '../src/app/core/data/personal.data';
import { featuredProjects } from '../src/app/core/data/projects.data';
import { technicalSkills } from '../src/app/core/data/skills.data';
import { Localized, resolveLocalized } from '../src/app/core/models/localized.model';

const output = '.generated/profile';
const labels = translations[defaultLang];
const text = (value: Localized) => resolveLocalized(value, defaultLang);
const link = (label: string, url: string) => `[${label}](${new URL(url, personal.siteUrl).href})`;
const profile = `${personal.role} · ${text(personal.location)}.`;
const currentRole = experience.find((item) => item.current);
const fullProfile = `${text(currentRole?.role ?? personal.role)} · ${text(personal.location)}.`;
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
        `- **Current role** · ${text(currentRole.role)} · ${text(currentRole.company)} · ${text(currentRole.period)}`,
      ]
    : []),
  `- **Professional experience** · ${duration} (since ${experienceStart})`,
  `- **Location** · ${text(personal.location)} (${personal.timeZone})`,
  `- **Relocation** · ${relocation}`,
  `- **Languages** · ${languages.join(' · ')}`,
  `- **Education** · ${text(education.degree)} · ${education.institution} · ${text(education.distinction)}`,
];

const experienceLines = experience.flatMap((item) => [
  `### ${link(text(item.role), `#${item.id}`)} · ${text(item.company)} · ${text(item.period)}`,
  '',
  ...item.description.map((detail) => `- ${text(detail)}`),
  technologies(item.technologies),
  '',
]);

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

const llms = [
  `# ${personal.name}`,
  '',
  `> ${profile} ${text(personal.aiProfile)}`,
  '',
  '## Start here',
  '',
  `- ${link(labels['profile.markdown'], '/index.md')}: professional profile, technologies by role and project, and links to repositories and demos.`,
  `- ${cvLink}: curriculum vitae in PDF.`,
  '',
  '## Portfolio sections',
  '',
  `- ${experienceLink}: employers, roles and dates.`,
  `- ${projectsLink}: personal and team projects, with code and demos where available.`,
  `- ${contactLink}: email and public profiles.`,
  `- ${link('Homepage', '/')}: complete portfolio in English and Spanish.`,
  '',
].join('\n');

mkdirSync(output, { recursive: true });
// Declare UTF-8 even when a static host omits the charset.
writeFileSync(join(output, 'index.md'), '\uFEFF' + markdown);
writeFileSync(join(output, 'llms.txt'), '\uFEFF' + llms);
