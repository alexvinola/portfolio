import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experience, hiberus } from '../../core/data/experience.data';
import { personal } from '../../core/data/personal.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { LocalizedPipe } from '../../core/pipes/localized.pipe';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'section[appExperience]',
  imports: [NgTemplateOutlet, LocalizedPipe, TranslatePipe, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div appReveal class="ledger-heading">
      <h2 id="experience-title">{{ 'experience.title' | t }}</h2>
      <a class="text-link" [href]="linkedin">LinkedIn <span aria-hidden="true">↗</span></a>
    </div>
    <ng-template #entry let-item>
      <article appReveal class="ledger-entry experience-entry" [id]="item.id">
        <p class="entry-meta meta-label">
          <span>{{ item.period | loc }}</span>
          @if (item.current) {
            <span class="current-role">{{ 'experience.current' | t }}</span>
          }
        </p>
        <div>
          @if (item.project) {
            <h4>{{ item.role | loc }}</h4>
          } @else {
            <h3>{{ item.role | loc }}</h3>
          }
          <p class="entry-context">{{ (item.project ?? item.company) | loc }}</p>
          <p class="entry-description">{{ item.summary | loc }}</p>
          <details class="role-details">
            <summary class="text-link">{{ 'experience.cta.details' | t }}</summary>
            <ul class="role-notes">
              @for (line of item.description; track $index) {
                <li>{{ line | loc }}</li>
              }
            </ul>
            <ul class="role-tools meta-label" [attr.aria-label]="'projects.detail.stack' | t">
              @for (tool of item.technologies; track $index) {
                <li>{{ tool | loc }}</li>
              }
            </ul>
          </details>
        </div>
      </article>
    </ng-template>
    <section class="experience-employer" aria-labelledby="hiberus-employer">
      <header appReveal class="employer-heading">
        <h3 id="hiberus-employer">{{ employer.company }}</h3>
        <p class="entry-meta meta-label">{{ employer.location | loc }} · {{ employer.period | loc }}</p>
      </header>
      @for (item of employer.roles; track item.id) {
        <ng-container *ngTemplateOutlet="entry; context: { $implicit: item }" />
      }
    </section>
    @for (item of recentItems; track item.id) {
      <ng-container *ngTemplateOutlet="entry; context: { $implicit: item }" />
    }
    @if (earlierItems.length) {
      <details appReveal class="supplement earlier-experience">
        <summary>{{ 'experience.earlier' | t }}</summary>
        @for (item of earlierItems; track item.id) {
          <ng-container *ngTemplateOutlet="entry; context: { $implicit: item }" />
        }
      </details>
    }
  `,
})
export class Experience {
  protected readonly employer = hiberus;
  protected readonly recentItems = experience.slice(0, 1);
  protected readonly earlierItems = experience.slice(1);
  protected readonly linkedin = personal.social.linkedin;
}
