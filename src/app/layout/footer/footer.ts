import { ChangeDetectionStrategy, Component } from '@angular/core';
import { personal } from '../../core/data/personal.data';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-footer',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="page-width footer-layout meta-label">
      <span>© {{ year }} {{ name }}</span>
      <div class="flex flex-wrap gap-x-4 gap-y-2">
        <a id="portfolio" class="text-link" [href]="siteSourceUrl">{{ 'footer.source' | t }}</a>
        <a class="text-link" href="/llms.txt">llms.txt</a>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly name = personal.name;
  protected readonly siteSourceUrl = personal.siteSourceUrl;
  protected readonly year = new Date().getFullYear();
}
