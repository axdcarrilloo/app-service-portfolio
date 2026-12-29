import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Contact } from '../home/sections/contact/contact';

@Component({
  selector: 'app-contact-page',
  imports: [Contact],
  template: `<app-contact></app-contact>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {}
