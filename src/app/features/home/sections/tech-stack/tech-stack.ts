import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

export interface Tech {
  name: string;
  level: number;
  category: string;
  featured?: boolean;
}

interface Category {
  id: string;
  labelEs: string;
  labelEn: string;
  techs: Tech[];
}

@Component({
  selector: 'app-tech-stack',
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechStack {
  protected readonly lang = inject(LanguageService);
  protected readonly activeCategory = signal<string>('all');

  protected readonly categories: Category[] = [
    {
      id: 'backend',
      labelEs: 'Backend',
      labelEn: 'Backend',
      techs: [
        { name: 'Java 21',      level: 92, category: 'backend', featured: true },
        { name: 'Spring Boot',  level: 90, category: 'backend', featured: true },
        { name: 'Quarkus',      level: 85, category: 'backend', featured: true },
        { name: 'Spring WebFlux', level: 82, category: 'backend' },
        { name: 'Node.js',      level: 78, category: 'backend' },
        { name: 'PHP',          level: 65, category: 'backend' },
      ],
    },
    {
      id: 'frontend',
      labelEs: 'Frontend',
      labelEn: 'Frontend',
      techs: [
        { name: 'Angular',      level: 90, category: 'frontend', featured: true },
        { name: 'TypeScript',   level: 88, category: 'frontend', featured: true },
        { name: 'SCSS / BEM',   level: 86, category: 'frontend', featured: true },
        { name: 'RxJS',         level: 80, category: 'frontend' },
        { name: 'HTML5',        level: 90, category: 'frontend' },
      ],
    },
    {
      id: 'cloud',
      labelEs: 'Cloud & DevOps',
      labelEn: 'Cloud & DevOps',
      techs: [
        { name: 'Docker',       level: 82, category: 'cloud', featured: true },
        { name: 'AWS Lambda',   level: 78, category: 'cloud', featured: true },
        { name: 'OpenShift',    level: 72, category: 'cloud' },
        { name: 'GitLab CI/CD', level: 80, category: 'cloud' },
        { name: 'CloudWatch',   level: 70, category: 'cloud' },
        { name: 'SonarQube',    level: 72, category: 'cloud' },
      ],
    },
    {
      id: 'db',
      labelEs: 'Bases de Datos',
      labelEn: 'Databases',
      techs: [
        { name: 'PostgreSQL',   level: 85, category: 'db', featured: true },
        { name: 'MongoDB',      level: 78, category: 'db' },
        { name: 'MySQL',        level: 80, category: 'db' },
        { name: 'OracleDB',     level: 72, category: 'db' },
        { name: 'SQL Server',   level: 75, category: 'db' },
        { name: 'Redis',        level: 74, category: 'db' },
      ],
    },
    {
      id: 'ai',
      labelEs: 'IA & Herramientas',
      labelEn: 'AI & Tools',
      techs: [
        { name: 'Claude Code',  level: 88, category: 'ai', featured: true },
        { name: 'Kiro',         level: 90, category: 'ai', featured: true },
        { name: 'Amazon Q',     level: 80, category: 'ai', featured: true },
        { name: 'GitHub Copilot', level: 82, category: 'ai' },
        { name: 'Apache Kafka', level: 78, category: 'ai' },
        { name: 'RabbitMQ',     level: 76, category: 'ai' },
      ],
    },
  ];

  protected get filteredTechs(): Tech[] {
    if (this.activeCategory() === 'all') {
      return this.categories.flatMap(c => c.techs);
    }
    return this.categories.find(c => c.id === this.activeCategory())?.techs ?? [];
  }

  protected setCategory(id: string): void {
    this.activeCategory.set(id);
  }
}
