import { Localized } from './localized.model';

export interface ExperienceRole {
  id: string;
  role: Localized;
  period: Localized;
  current?: boolean;
  summary: Localized;
  description: Localized[];
  technologies: Localized[];
}

export interface ExperienceItem extends ExperienceRole {
  company: Localized;
  location?: Localized;
  link?: string;
}

export interface EmployerExperience {
  company: string;
  location: Localized;
  period: Localized;
  roles: (ExperienceRole & { project: Localized })[];
}
