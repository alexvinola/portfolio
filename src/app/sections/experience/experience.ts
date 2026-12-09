import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experience } from '../../core/data/experience.data';
import { personal } from '../../core/data/personal.data';
import { LocalizedPipe } from '../../core/pipes/localized.pipe';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'section[appExperience]',
  imports: [LocalizedPipe, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ledger-heading">
      <h2 id="experience-title">{{ 'experience.title' | t }}</h2>
      <a class="text-link" [href]="linkedin">LinkedIn <span aria-hidden="true">↗</span></a>
    </div>
    @for (item of items; track item.id) {
      <article class="ledger-entry experience-entry" [id]="item.id">
        <p class="entry-meta meta-label">
          <span>{{ item.period | loc }}</span>
          @if (item.current) {
            <span class="current-role">{{ 'experience.current' | t }}</span>
          }
        </p>
        <div>
          <h3>{{ item.role | loc }}</h3>
          <p class="entry-context">{{ item.company | loc }}</p>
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
    }
  `,
})
export class Experience {
  protected readonly items = experience;
  protected readonly linkedin = personal.social.linkedin;
}
