import { Injectable, signal, computed } from '@angular/core';

export type Lang = 'es' | 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly current = signal<Lang>('es');
  readonly isEn = computed(() => this.current() === 'en');

  toggle(): void {
    this.current.update(l => (l === 'es' ? 'en' : 'es'));
  }

  set(lang: Lang): void {
    this.current.set(lang);
  }
}
