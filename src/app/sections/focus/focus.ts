import { ChangeDetectionStrategy, Component } from '@angular/core';
import { focus } from '../../core/data/focus.data';
import { LocalizedPipe } from '../../core/pipes/localized.pipe';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-focus',
  imports: [LocalizedPipe, TranslatePipe, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details appReveal class="supplement" id="focus">
      <summary>{{ 'nav.focus' | t }}</summary>
      <dl class="supplement-body">
        @for (item of items; track $index) {
          <div>
            <dt>{{ item.title | loc }}</dt>
            <dd>{{ item.description | loc }}</dd>
          </div>
        }
      </dl>
    </details>
  `,
})
export class Focus {
  protected readonly items = focus;
}
