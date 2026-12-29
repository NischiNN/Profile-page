import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  // An illustrative request, not a real client's.
  readonly journey = [
    { label: 'Client Call', text: '“We keep missing follow‑ups.”' },
    { label: 'User Story', text: 'As a manager, I want reminders so that no lead is missed.' },
    { label: 'Manual Testing', text: 'Reminder is sent on\u00a0time' },
    { label: 'Go Live', text: 'The team is using it' },
  ];
}
