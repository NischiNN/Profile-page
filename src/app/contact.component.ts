import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  readonly email = 'nischithan2000@gmail.com';
  copyLabel = 'Copy Email';

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.copyLabel = 'Copied';
    } catch {
      this.copyLabel = 'Copy Failed';
    }
    setTimeout(() => this.copyLabel = 'Copy Email', 2000);
  }
}
