import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { experience } from '../src/app/core/data/experience.data';
import { defaultLang, translations } from '../src/app/core/data/i18n.data';
import { personal } from '../src/app/core/data/personal.data';
import { featuredProjects } from '../src/app/core/data/projects.data';
import { Localized, resolveLocalized } from '../src/app/core/models/localized.model';

const output = '.generated/profile';
const labels = translations[defaultLang];
const text = (value: Localized) => resolveLocalized(value, defaultLang);
const link = (label: string, url: string) => `[${label}](${new URL(url, personal.siteUrl).href})`;
const profile = `${personal.role} · ${text(personal.location)}.`;

const cvLink = link('CV (PDF)', personal.cvFile);
const experienceLink = link(labels['nav.experience'], '#experience');
const projectsLink = link(labels['nav.projects'], '#projects');
const contactLink = link(labels['nav.contact'], '#contact');
const mainLinks = [cvLink, experienceLink, projectsLink, contactLink];

const technologies = (items: readonly Localized[]) =>
  `  - ${labels['projects.detail.stack']}: ${items.map(text).join(', ')}.`;

const experienceLines = experience.map((item) =>
  [
    `- ${link(text(item.role), `#${item.id}`)} · ${text(item.company)} · ${text(item.period)}.`,
    `  - ${text(item.summary)}`,
    technologies(item.technologies),
  ].join('\n'),
);

const projectLines = featuredProjects.map((project) => {
  const links = [];
  if (!project.sourcePrivate && project.links?.github)
    links.push(link(labels['projects.cta.code'], project.links.github));
  if (project.links?.demo) links.push(link(labels['projects.cta.demo'], project.links.demo));
  if (project.links?.article)
    links.push(link(labels['projects.cta.article'], project.links.article));
  const screenshot = project.gallery?.[0];
  if (screenshot) links.push(link(labels['projects.cta.gallery'], screenshot.src));
  const context = project.context ? ` · ${text(project.context)}` : '';
  const status = project.status ? ` ${text(project.status)}.` : '';
  return [
    `- ${link(project.name, `#${project.id}`)}${context} · *${text(project.tagline)}*`,
    `  - ${text(project.summary)} ${text(project.contribution)}${status}`,
    technologies(project.technologies),
    links.length ? `  - ${links.join(' · ')}` : '',
  ]
    .filter(Boolean)
    .join('\n');
});

const markdown = [
  `# ${personal.name}`,
  '',
  profile,
  '',
  text(personal.profile),
  '',
  text(personal.aiProfile),
  '',
  [labels['profile.language.es'], labels['profile.language.en']].join(' · '),
  '',
  mainLinks.join(' · '),
  '',
  `## ${labels['experience.title']}`,
  '',
  ...experienceLines,
  '',
  `## ${labels['nav.projects']}`,
  '',
  ...projectLines,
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
