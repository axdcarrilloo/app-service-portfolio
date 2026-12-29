import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

interface AiTool {
  name: string;
  icon: string;
  descEs: string;
  descEn: string;
  tags:   string[];
  color:  string;
}

@Component({
  selector: 'app-ai-lab',
  templateUrl: './ai-lab.html',
  styleUrl: './ai-lab.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiLab {
  protected readonly lang = inject(LanguageService);

  protected readonly tools: AiTool[] = [
    {
      name: 'Kiro',
      icon: '🚀',
      descEs: 'IDE impulsado por IA para diseño de arquitectura, planificación de specs y generación de código con contexto profundo del proyecto.',
      descEn: 'AI-powered IDE for architecture design, spec planning and code generation with deep project context.',
      tags: ['Architecture', 'Spec Planning', 'Code Gen'],
      color: 'primary',
    },
    {
      name: 'Claude Code',
      icon: '🤖',
      descEs: 'Agente de IA para refactorización, creación de asistentes autónomos, ingeniería de prompts y aceleración de ciclos de desarrollo.',
      descEn: 'AI agent for refactoring, building autonomous assistants, prompt engineering and accelerating development cycles.',
      tags: ['Autonomous Agents', 'Refactoring', 'Prompt Eng.'],
      color: 'secondary',
    },
    {
      name: 'Amazon Q',
      icon: '☁️',
      descEs: 'Asistente de IA de AWS integrado en el flujo de trabajo cloud para diagnóstico de infraestructura y sugerencias de código en contexto AWS.',
      descEn: 'AWS AI assistant integrated in the cloud workflow for infrastructure diagnostics and code suggestions in AWS context.',
      tags: ['AWS Context', 'Cloud Diagnosis', 'Code Review'],
      color: 'cyan',
    },
    {
      name: 'GitHub Copilot',
      icon: '✈️',
      descEs: 'Autocompletado de código con IA integrado en el IDE, acelerando la escritura de boilerplate, tests unitarios y documentación.',
      descEn: 'AI code autocomplete integrated in the IDE, accelerating boilerplate writing, unit tests and documentation.',
      tags: ['Autocomplete', 'Unit Tests', 'Docs'],
      color: 'green',
    },
  ];
}
