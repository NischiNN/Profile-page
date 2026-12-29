import { Component, isDevMode } from '@angular/core';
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
}
