import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
@Component({
  selector: 'app-typed-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="sr-only">{{ words[0] }}</span>
    <span class="role-stack" aria-hidden="true">
      <span class="role-word">
        <span class="role-text">{{ displayed() }}</span>
        @if (running()) {
          <span class="cursor-line"></span>
        }
      </span>
      @for (word of words; track $index) {
        <span class="role-measure"><span>{{ word }}</span></span>
      }
    </span>
  `,
})
export class TypedText implements OnInit, OnDestroy {
  @Input({ required: true }) words: readonly string[] = [];
  @Input() typeSpeed = 80;
  @Input() deleteSpeed = 45;
  @Input() holdMs = 2000;

  private readonly zone = inject(NgZone);
  private readonly cdr = inject(ChangeDetectorRef);
  protected displayed = signal('');
  protected readonly running = signal(false);
  private motion?: MediaQueryList;
  private idx = 0;
  private deleting = false;
  private timer?: number;

  constructor() {
    afterNextRender(() => {
      this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.motion.addEventListener('change', this.syncMotion);
      this.syncMotion();
    });
  }

  ngOnInit(): void {
    this.displayed.set(this.words[0] ?? '');
  }

  ngOnDestroy(): void {
    this.motion?.removeEventListener('change', this.syncMotion);
    clearTimeout(this.timer);
  }

  private readonly syncMotion = (): void => {
    if (!this.motion?.matches && this.words.length > 1) {
      if (!this.running()) {
        this.running.set(true);
        this.zone.runOutsideAngular(() => this.tick());
      }
      return;
    }

    clearTimeout(this.timer);
    this.running.set(false);
    this.idx = 0;
    this.deleting = false;
    this.displayed.set(this.words[0] ?? '');
  };

  private render(value: string): void {
    this.displayed.set(value);
    this.cdr.detectChanges();
  }

  private tick(): void {
    const word = this.words[this.idx];
    if (!word) return;
    const current = this.displayed();

    if (!this.deleting && current.length < word.length) {
      this.timer = window.setTimeout(() => {
        this.render(word.slice(0, current.length + 1));
        this.tick();
      }, this.typeSpeed);
    } else if (!this.deleting && current.length === word.length) {
      this.timer = window.setTimeout(() => {
        this.deleting = true;
        this.tick();
      }, this.holdMs);
    } else if (this.deleting && current.length > 0) {
      this.timer = window.setTimeout(() => {
        this.render(current.slice(0, -1));
        this.tick();
      }, this.deleteSpeed);
    } else {
      this.deleting = false;
      this.idx = (this.idx + 1) % this.words.length;
      this.tick();
    }
  }
}
