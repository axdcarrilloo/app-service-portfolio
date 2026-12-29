import { Component, ChangeDetectionStrategy } from '@angular/core';

interface MetaItem {
  icon: string;
  label: string;
  value: string;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly metaItems: MetaItem[] = [
    { icon: '📍', label: 'Ubicación', value: 'Tu Ciudad, País' },
    { icon: '💼', label: 'Disponibilidad', value: 'Disponible para proyectos' },
    { icon: '⚡', label: 'Experiencia', value: '+5 años de experiencia' },
    { icon: '🎓', label: 'Educación', value: 'Ingeniería en Sistemas' },
  ];
}
