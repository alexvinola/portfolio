import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { personal } from '../../core/data/personal.data';
import { LocalizedPipe } from '../../core/pipes/localized.pipe';
import { TranslatePipe } from '../../core/pipes/translate.pipe';
import { I18nService } from '../../core/services/i18n.service';
import { TypedText } from '../../shared/ui/typed-text/typed-text';

@Component({
  selector: 'app-hero',
  imports: [LocalizedPipe, TranslatePipe, TypedText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="hero" class="masthead" aria-labelledby="profile-name">
      <!-- Keep both locale variants in the prerendered HTML. -->
      @for (lang of i18n.supported; track lang) {
        <p
          class="meta-label masthead-location flex flex-wrap gap-x-5 gap-y-1 overflow-hidden"
          [attr.lang]="lang"
          [hidden]="i18n.lang() !== lang"
        >
          <span>{{ profile.location[lang] }}</span>&ngsp;
          <span class="relative">
            <span class="absolute -start-3" aria-hidden="true">·</span>&ngsp;
            {{ profile.relocation.label[lang] }}
          </span>
        </p>
      }
      <h1 id="profile-name">
        {{ profile.givenName }} <span>{{ profile.familyName }}</span>
      </h1>
      <div id="about">
        <p class="profile-role"><app-typed-text [words]="profile.typedRoles" /></p>
        <p class="profile-summary">{{ profile.profile | loc }}</p>
        <p class="profile-summary">{{ profile.aiProfile | loc }}</p>
        <ul class="profile-languages">
          <li>{{ 'profile.language.es' | t }}</li>
          <li>{{ 'profile.language.en' | t }}</li>
        </ul>
      </div>
      <div class="hero-actions flex flex-wrap items-center">
        <a class="hero-action primary-action" href="#contact">
          {{ 'hero.cta.contact' | t }} <span aria-hidden="true">↓</span>
        </a>
        <a class="hero-action cv-action" [href]="profile.cvFile" [attr.aria-label]="'nav.cv' | t">
          {{ 'hero.cta.cv' | t }} <span aria-hidden="true">↗</span>
        </a>
        <a class="text-link markdown-link" href="/index.md">
          {{ 'profile.markdown' | t }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly i18n = inject(I18nService);
  protected readonly profile = personal;
}
