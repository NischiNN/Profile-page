import { Component, ElementRef, HostListener, isDevMode, ViewChild } from '@angular/core';
import { caseStudies, facts } from './profile.data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  readonly facts = facts;
  // Unpublished stories are shown only in local development.
  readonly stories = caseStudies.filter(s => s.published || isDevMode());

  menuOpen = false;
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;

  // A method, because Angular cancels the link when a click expression evaluates to false.
  hideMenu(): void { this.menuOpen = false; }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    if (!this.menuOpen) { return; }
    this.menuOpen = false;
    this.menuButton?.nativeElement.focus();
  }
}
