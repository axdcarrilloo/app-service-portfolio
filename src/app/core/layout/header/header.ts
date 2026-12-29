import {
  Component,
  ChangeDetectionStrategy,
  signal,
  OnDestroy,
  afterNextRender,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService } from '../../services/language.service';

interface NavItem {
  labelEs: string;
  labelEn: string;
  path:    string;
  exact:   boolean;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.header--scrolled]': 'isScrolled()' },
})
export class Header implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  readonly lang = inject(LanguageService);

  protected readonly isScrolled  = signal<boolean>(false);
  protected readonly isMenuOpen  = signal<boolean>(false);

  protected readonly navItems: NavItem[] = [
    { labelEs: 'Home',        labelEn: 'Home',       path: '/',          exact: true  },
    { labelEs: 'Servicios',   labelEn: 'Services',   path: '/services',  exact: false },
    { labelEs: 'Experiencia', labelEn: 'Experience', path: '/experience',exact: false },
    { labelEs: 'Stack',       labelEn: 'Stack',       path: '/stack',     exact: false },
    { labelEs: 'IA Lab',      labelEn: 'AI Lab',      path: '/ai-lab',    exact: false },
    { labelEs: 'Contacto',    labelEn: 'Contact',     path: '/contact',   exact: false },
  ];

  private scrollListener: (() => void) | null = null;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      this.scrollListener = () => this.isScrolled.set(window.scrollY > 40);
      window.addEventListener('scroll', this.scrollListener, { passive: true });
    });
  }

  ngOnDestroy(): void {
    if (this.scrollListener) window.removeEventListener('scroll', this.scrollListener);
  }

  protected label(item: NavItem): string {
    return this.lang.isEn() ? item.labelEn : item.labelEs;
  }

  protected toggleMenu() { this.isMenuOpen.update(o => !o); }
  protected closeMenu()  { this.isMenuOpen.set(false); }
}
