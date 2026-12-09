import { ChangeDetectionStrategy, Component } from '@angular/core';
import { personal } from '../../core/data/personal.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-contact',
  imports: [TranslatePipe, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section appReveal class="contact-panel" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">{{ 'nav.contact' | t }}</h2>
        <a class="contact-email" [href]="'mailto:' + profile.email">{{ profile.email }}</a>
      </div>
      <ul class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <li>
          <a class="text-link" [href]="profile.social.linkedin"
            >LinkedIn <span aria-hidden="true">↗</span></a
          >
        </li>
        <li>
          <a class="text-link" [href]="profile.social.github"
            >GitHub <span aria-hidden="true">↗</span></a
          >
        </li>
        <li>
          <a class="text-link" [href]="profile.social.huggingface"
            >Hugging Face <span aria-hidden="true">↗</span></a
          >
        </li>
      </ul>
    </section>
  `,
})
export class Contact {
  protected readonly profile = personal;
}
