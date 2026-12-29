import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TechStack } from '../home/sections/tech-stack/tech-stack';

@Component({
  selector: 'app-stack-page',
  imports: [TechStack],
  template: `<app-tech-stack></app-tech-stack>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackPage {}
