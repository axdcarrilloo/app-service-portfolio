import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Hero } from './sections/hero/hero';

@Component({
  selector: 'app-home',
  imports: [Hero],
  template: `<app-hero></app-hero>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
