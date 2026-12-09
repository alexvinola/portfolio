import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { personal } from '../../core/data/personal.data';
import { TranslatePipe } from '../../core/pipes/translate.pipe';
import { I18nService } from '../../core/services/i18n.service';
import { SeoService } from '../../core/services/seo.service';
import { Footer } from '../../layout/footer/footer';
import { Header } from '../../layout/header/header';
import { About } from '../../sections/about/about';
import { Contact } from '../../sections/contact/contact';
import { Experience } from '../../sections/experience/experience';
import { Focus } from '../../sections/focus/focus';
import { Hero } from '../../sections/hero/hero';
import { Projects } from '../../sections/projects/projects';
import { Skills } from '../../sections/skills/skills';

@Component({
  selector: 'app-home',
  imports: [
    Header,
    Footer,
    Hero,
    About,
    Experience,
    Projects,
    Focus,
    Skills,
    Contact,
    TranslatePipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a href="#main" class="skip-link">{{ 'skip.content' | t }}</a>
    <app-header />
    <main id="main" class="page-width" tabindex="-1">
      <app-hero />
      <section
        appExperience
        class="ledger"
        id="experience"
        aria-labelledby="experience-title"
      ></section>
      <section appProjects class="ledger" id="projects" aria-labelledby="projects-title"></section>
      <div class="supplementary">
        <app-about />
        <app-focus />
        <app-skills />
      </div>
      <app-contact />
    </main>
    <app-footer />
  `,
})
export class Home {
  constructor() {
    const seo = inject(SeoService);
    const i18n = inject(I18nService);
    effect(() => {
      seo.apply({
        title: `${personal.name} — ${personal.role} · GenAI`,
        description: `${personal.name} · ${personal.role}. ${personal.profile[i18n.lang()]}`,
        url: personal.siteUrl,
      });
    });
  }
}
