import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Experience } from '../home/sections/experience/experience';

@Component({
  selector: 'app-experience-page',
  imports: [Experience],
  template: `<app-experience></app-experience>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperiencePage {}
