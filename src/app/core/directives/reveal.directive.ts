import {
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  afterNextRender,
  inject,
  numberAttribute,
} from '@angular/core';

@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class RevealDirective implements OnDestroy {
  private static observer?: IntersectionObserver;
  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly zone = inject(NgZone);

  @Input({ alias: 'appReveal', transform: numberAttribute }) delayMs = 0;

  constructor() {
    afterNextRender({
      earlyRead: () =>
        Boolean(window.IntersectionObserver) &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
        this.element.getBoundingClientRect().top >= window.innerHeight,
      write: (shouldObserve) => {
        if (!shouldObserve) return;

        this.zone.runOutsideAngular(() => {
          if (this.delayMs > 0) {
            this.element.style.setProperty('--reveal-delay', `${this.delayMs}ms`);
          }
          this.element.classList.add('reveal-pending');
          RevealDirective.observer ??= new IntersectionObserver(
            (entries, observer) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  entry.target.classList.remove('reveal-pending');
                  observer.unobserve(entry.target);
                }
              }
            },
            { rootMargin: '0px 0px -24px 0px' },
          );
          RevealDirective.observer.observe(this.element);
        });
      },
    });
  }

  ngOnDestroy(): void {
    RevealDirective.observer?.unobserve(this.element);
  }
}
