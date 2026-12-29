import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Skill {
  name: string;
  level: number; // 0-100
  featured?: boolean;
}

interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly categories: SkillCategory[] = [
    {
      name: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'Angular', level: 90, featured: true },
        { name: 'TypeScript', level: 88, featured: true },
        { name: 'SCSS / CSS3', level: 85, featured: true },
        { name: 'HTML5', level: 90 },
        { name: 'RxJS', level: 75 },
        { name: 'React', level: 65 },
      ],
    },
    {
      name: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 80, featured: true },
        { name: 'Express', level: 78 },
        { name: 'PostgreSQL', level: 70 },
        { name: 'MongoDB', level: 65 },
        { name: 'REST APIs', level: 85 },
        { name: 'GraphQL', level: 55 },
      ],
    },
    {
      name: 'Herramientas',
      icon: '🛠️',
      skills: [
        { name: 'Git / GitHub', level: 85, featured: true },
        { name: 'Docker', level: 60 },
        { name: 'Vite / Webpack', level: 70 },
        { name: 'Jest / Vitest', level: 72 },
        { name: 'Figma', level: 65 },
        { name: 'Linux / CLI', level: 75 },
      ],
    },
  ];
}
