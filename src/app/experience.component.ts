import { Component } from '@angular/core';
import { roles } from './profile.data';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  readonly roles = roles;
}
