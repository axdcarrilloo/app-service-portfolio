import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Services } from '../home/sections/services/services';

@Component({
  selector: 'app-services-page',
  imports: [Services],
  template: `<app-services></app-services>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesPage {}
