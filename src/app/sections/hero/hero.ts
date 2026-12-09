import { ChangeDetectionStrategy, Component } from '@angular/core';
import { personal } from '../../core/data/personal.data';
import { LocalizedPipe } from '../../core/pipes/localized.pipe';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-hero',
  imports: [LocalizedPipe, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="hero" class="masthead" aria-labelledby="profile-name">
      <p class="meta-label masthead-location">{{ profile.location | loc }}</p>
      <h1 id="profile-name">{{ profile.name }}</h1>
      <div class="masthead-body">
        <div>
          <p class="profile-role">{{ profile.role }}</p>
          <p class="profile-summary">{{ profile.profile | loc }}</p>
          <div class="hero-actions flex flex-wrap items-center gap-3">
            <a class="square-control primary-control" href="#contact">
              {{ 'hero.cta.contact' | t }} <span aria-hidden="true">↓</span>
            </a>
            <a class="square-control" [href]="profile.cvFile" [attr.aria-label]="'nav.cv' | t">
              {{ 'hero.cta.cv' | t }} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <aside class="markdown-card">
          <a class="markdown-link" href="/index.md">
            {{ 'profile.markdown' | t }} <span aria-hidden="true">↗</span>
          </a>
          <p>{{ 'profile.markdown.note' | t }}</p>
        </aside>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly profile = personal;
}
