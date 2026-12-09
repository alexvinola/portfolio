import { ChangeDetectionStrategy, Component } from '@angular/core';
import { personal } from '../../core/data/personal.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="page-width footer-layout meta-label">
      <span>© {{ year }} {{ name }}</span>
      <a class="text-link" href="/llms.txt">llms.txt</a>
    </footer>
  `,
})
export class Footer {
  protected readonly name = personal.name;
  protected readonly year = new Date().getFullYear();
}
