import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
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
        <a class="brand square-control" href="/" [attr.aria-label]="name">AV<span>.</span></a>
        <nav class="site-nav" [attr.aria-label]="'nav.main' | t">
          <a class="square-control" href="#experience">{{ 'nav.experience' | t }}</a>
          <a class="square-control" href="#projects">{{ 'nav.projects' | t }}</a>
          <a class="square-control" href="#contact">{{ 'nav.contact' | t }}</a>
        </nav>

        <div class="header-preferences flex items-center gap-3">
          <div class="language-switch" role="group" [attr.aria-label]="'nav.language' | t">
            @for (lang of i18n.supported; track lang) {
              <button
                type="button"
                class="square-control"
                [attr.lang]="lang"
                [attr.aria-label]="lang === 'es' ? 'Español' : 'English'"
                [attr.aria-pressed]="i18n.lang() === lang"
                (click)="i18n.setLang(lang)"
              >
                {{ lang.toUpperCase() }}
              </button>
            }
          </div>
          <button
            type="button"
            class="square-control theme-toggle"
            [attr.aria-label]="'nav.theme' | t"
            [attr.aria-pressed]="theme.mode() === 'dark'"
            (click)="theme.toggle()"
          >
            <span aria-hidden="true">◐</span>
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
}
