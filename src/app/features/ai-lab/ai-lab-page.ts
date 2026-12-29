import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AiLab } from '../home/sections/ai-lab/ai-lab';

@Component({
  selector: 'app-ai-lab-page',
  imports: [AiLab],
  template: `<app-ai-lab></app-ai-lab>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiLabPage {}
