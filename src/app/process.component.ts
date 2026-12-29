import { Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { canAnimate, onceVisible } from './motion.directives';
import { steps } from './profile.data';

@Component({
  selector: 'app-process',
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.scss']
})
export class ProcessComponent implements OnInit, OnDestroy {
  readonly steps = steps;
  active = 0;
  playing = false;
  hovered = false;
  private observer?: IntersectionObserver;
  private timer?: ReturnType<typeof setInterval>;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    if (!canAnimate()) { return; }
    this.observer = onceVisible(this.host.nativeElement, () => {
      this.playing = true;
      this.timer = setInterval(() => {
        if (!this.hovered) { this.active = (this.active + 1) % this.steps.length; }
      }, 4500);
    });
  }

  /** Choosing a step stops the automatic tour. */
  choose(index: number): void {
    this.active = index;
    this.stop();
  }

  ngOnDestroy(): void { this.stop(); }

  private stop(): void {
    this.playing = false;
    this.observer?.disconnect();
    clearInterval(this.timer);
  }
}
