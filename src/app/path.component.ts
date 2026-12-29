import { Component } from '@angular/core';
import { path } from './profile.data';

@Component({
  selector: 'app-path',
  templateUrl: './path.component.html',
  styleUrls: ['./path.component.scss']
})
export class PathComponent {
  readonly path = path;
}
