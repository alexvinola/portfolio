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
import { TranslatePipe } from '../../../core/pipes/translate.pipe';

@Component({
  selector: 'app-typed-text',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="sr-only">{{ words[0] }}</span>
    <span class="role-word" aria-hidden="true">
      {{ displayed() }}
      @if (running()) {
        <span class="cursor-line"></span>
      }
    </span>
    @if (available()) {
      <button
        class="role-animation-toggle"
        type="button"
        [attr.aria-label]="(running() ? 'hero.roles.pause' : 'hero.roles.resume') | t"
        (click)="toggle()"
      >
        <span aria-hidden="true">{{ running() ? 'Ⅱ' : '▷' }}</span>
      </button>
    }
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
  protected readonly available = signal(false);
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

  protected toggle(): void {
    if (this.running()) {
      this.stop();
      this.deleting = false;
      this.displayed.set(this.words[this.idx] ?? '');
    } else {
      this.start();
    }
  }

  private readonly syncMotion = (): void => {
    const available = !this.motion?.matches && this.words.length > 1;
    this.available.set(available);
    if (available) {
      this.start();
    } else {
      this.stop();
      this.idx = 0;
      this.deleting = false;
      this.displayed.set(this.words[0] ?? '');
    }
  };

  private start(): void {
    if (!this.available() || this.running()) return;
    this.running.set(true);
    this.zone.runOutsideAngular(() => this.tick());
  }

  private stop(): void {
    clearTimeout(this.timer);
    this.running.set(false);
  }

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
