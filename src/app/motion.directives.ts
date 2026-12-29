import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit } from '@angular/core';

export const canAnimate = () =>
  'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `action` once, the first time the element scrolls into view. */
export function onceVisible(el: HTMLElement, action: () => void): IntersectionObserver {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) {
      observer.disconnect();
      action();
    }
  }, { threshold: 0.15 });
  observer.observe(el);
  return observer;
}

/** Fades an element in on scroll. The value is its position in a staggered group. */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() appReveal: number | '' = 0;
  private observer?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    if (!canAnimate()) { return; }
    const el = this.host.nativeElement;
    el.style.setProperty('--i', String(this.appReveal || 0));
    el.classList.add('reveal');
    this.observer = onceVisible(el, () => el.classList.add('in'));
  }

  ngOnDestroy(): void { this.observer?.disconnect(); }
}

/** Counts up to the given number when it scrolls into view. */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective implements OnInit, OnDestroy {
  @Input() appCountUp = 0;
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const el = this.host.nativeElement;
    el.textContent = String(this.appCountUp);
    if (!canAnimate()) { return; }
    this.observer = onceVisible(el, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / 1100, 0), 1);
        el.textContent = String(Math.round(this.appCountUp * progress));
        if (progress < 1) { this.frame = requestAnimationFrame(tick); }
      };
      this.frame = requestAnimationFrame(tick);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}

/** Sets --progress (0 to 1) on the header and marks the link of the section being read. */
@Directive({ selector: '[appScrollProgress]' })
export class ScrollProgressDirective implements OnInit, OnDestroy {
  private readonly update = () => {
    const el = this.host.nativeElement;
    const root = document.documentElement;
    const distance = root.scrollHeight - root.clientHeight;
    el.style.setProperty('--progress', String(distance > 0 ? Math.min(root.scrollTop / distance, 1) : 0));

    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'));
    const atEnd = distance > 0 && root.scrollTop >= distance - 2;
    const read = links.filter(link => {
      const section = document.getElementById(link.hash.slice(1));
      return section && section.getBoundingClientRect().top < root.clientHeight * 0.4;
    });
    const current = atEnd ? links[links.length - 1] : read[read.length - 1];
    links.forEach(link => link.classList.toggle('current', link === current));
  };

  constructor(private host: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.update, { passive: true });
      window.addEventListener('resize', this.update);
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.update);
    window.removeEventListener('resize', this.update);
  }
}
