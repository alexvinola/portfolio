import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details appReveal class="supplement" id="about">
      <summary>{{ 'nav.about' | t }}</summary>
      <div class="supplement-body">
        <p>{{ 'about.p1' | t }}</p>
        <p>{{ 'about.p2' | t }}</p>
        <p class="meta-label">{{ 'about.lang.es' | t }} · {{ 'about.lang.en' | t }}</p>
      </div>
    </details>
  `,
})
export class About {}
