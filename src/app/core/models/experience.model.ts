import { Localized } from './localized.model';

export interface ExperienceItem {
  id: string;
  company: Localized;
  role: Localized;
  location?: Localized;
  period: Localized;
  current?: boolean;
  summary: Localized;
  description: Localized[];
  technologies: Localized[];
  link?: string;
}
