import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../../core/services/language.service';

interface ServiceCard {
  icon: string;
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
}

interface TechPill {
  label: string;
  category: 'java' | 'frontend' | 'cloud' | 'ai' | 'db' | 'queue';
}

interface TimelineItem {
  date: string;
  titleEs: string;
  titleEn: string;
  companyEs: string;
  companyEn: string;
}

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly lang = inject(LanguageService);

  protected readonly services: ServiceCard[] = [
    {
      icon: '⚙️',
      titleEs: 'Microservicios',
      titleEn: 'Microservices',
      descEs:  'Java 21 & Quarkus',
      descEn:  'Java 21 & Quarkus',
    },
    {
      icon: '🎨',
      titleEs: 'Frontend',
      titleEn: 'Frontend Eng.',
      descEs:  'Angular v18+',
      descEn:  'Angular v18+',
    },
    {
      icon: '☁️',
      titleEs: 'Cloud & Serverless',
      titleEn: 'Cloud & Serverless',
      descEs:  'AWS & DevOps',
      descEn:  'AWS & DevOps',
    },
    {
      icon: '🤖',
      titleEs: 'IA Automation',
      titleEn: 'AI Automation',
      descEs:  'Kiro · Claude Code',
      descEn:  'Kiro · Claude Code',
    },
  ];

  protected readonly techPills: TechPill[] = [
    { label: 'Java 21',      category: 'java'     },
    { label: 'Spring Boot',  category: 'java'     },
    { label: 'Quarkus',      category: 'java'     },
    { label: 'Angular',      category: 'frontend' },
    { label: 'TypeScript',   category: 'frontend' },
    { label: 'Docker',       category: 'cloud'    },
    { label: 'AWS Lambda',   category: 'cloud'    },
    { label: 'Kafka',        category: 'queue'    },
    { label: 'Redis',        category: 'db'       },
    { label: 'PostgreSQL',   category: 'db'       },
    { label: 'Claude Code',  category: 'ai'       },
    { label: 'Kiro',         category: 'ai'       },
  ];

  protected readonly timeline: TimelineItem[] = [
    {
      date: 'Mayo 2025',
      titleEs: 'Freelance — Proyecto en curso',
      titleEn: 'Freelance — Project running',
      companyEs: 'Microservicios multicapa · Java 21 · Quarkus',
      companyEn: 'Multilayer microservices · Java 21 · Quarkus',
    },
    {
      date: 'Mayo 2024',
      titleEs: 'Analista de Desarrollo',
      titleEn: 'Development Analyst',
      companyEs: 'XpertGroup — Spring WebFlux · Angular 16',
      companyEn: 'XpertGroup — Spring WebFlux · Angular 16',
    },
  ];
}
