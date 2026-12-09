import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import { personal } from '../../core/data/personal.data';
import { TranslatePipe } from '../../core/pipes/translate.pipe';
import { I18nService } from '../../core/services/i18n.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-header',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="site-header">
      <div class="page-width header-layout">
        <a class="brand" href="#" [attr.aria-label]="name">av<span>_</span></a>
        <nav class="site-nav" [attr.aria-label]="'nav.main' | t">
          <a href="#experience">{{ 'nav.experience' | t }}</a>
          <a href="#projects">{{ 'nav.projects' | t }}</a>
          <a href="#contact">{{ 'nav.contact' | t }}</a>
        </nav>

        <div class="header-preferences flex items-center gap-2">
          <div class="language-switch" role="group" [attr.aria-label]="'nav.language' | t">
            @for (lang of i18n.supported; track lang) {
              <button
                type="button"
                [attr.lang]="lang"
                [attr.aria-label]="lang === 'es' ? 'Español' : 'English'"
                [attr.aria-pressed]="i18n.lang() === lang"
                [disabled]="!preferencesReady()"
                (click)="i18n.setLang(lang)"
              >
                {{ lang.toUpperCase() }}
              </button>
            }
          </div>
          <button
            type="button"
            class="theme-toggle"
            [attr.aria-label]="'nav.theme' | t"
            [attr.aria-pressed]="theme.mode() === 'dark'"
            [disabled]="!preferencesReady()"
            (click)="theme.toggle()"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <g class="theme-sun">
                <circle cx="12" cy="12" r="4" />
                <path
                  d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41m0-14.14-1.41 1.41M6.34 17.66l-1.41 1.41"
                />
              </g>
              <path class="theme-moon" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly i18n = inject(I18nService);
  protected readonly theme = inject(ThemeService);
  protected readonly name = personal.name;
  protected readonly preferencesReady = signal(false);

  constructor() {
    afterNextRender(() => this.preferencesReady.set(true));
  }
}
