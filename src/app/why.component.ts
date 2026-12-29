import { Component } from '@angular/core';
import { whyMe } from './profile.data';

@Component({
  selector: 'app-why',
  templateUrl: './why.component.html',
  styleUrls: ['./why.component.scss']
})
export class WhyComponent {
  readonly why = whyMe;
}
