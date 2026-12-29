import { Component } from '@angular/core';
import { interests, toolkit } from './profile.data';

@Component({
  selector: 'app-toolkit',
  templateUrl: './toolkit.component.html',
  styleUrls: ['./toolkit.component.scss']
})
export class ToolkitComponent {
  readonly toolkit = toolkit;
  readonly interests = interests;
}
