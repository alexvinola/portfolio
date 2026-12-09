import { ChangeDetectionStrategy, Component } from '@angular/core';
import { conceptualSkills, skills } from '../../core/data/skills.data';
import { LocalizedPipe } from '../../core/pipes/localized.pipe';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-skills',
  imports: [LocalizedPipe, TranslatePipe, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details appReveal class="supplement" id="skills">
      <summary>{{ 'projects.detail.stack' | t }}</summary>
      <dl class="supplement-body">
        @for (group of groups; track group.title) {
          <div>
            <dt>{{ group.title | loc }}</dt>
            <dd>{{ group.items.join(' · ') }}</dd>
          </div>
        }
      </dl>
    </details>
  `,
})
export class Skills {
  protected readonly groups = [
    ...skills.map(({ title, items }) => ({ title, items: items.map((item) => item.name) })),
    ...conceptualSkills,
  ];
}
