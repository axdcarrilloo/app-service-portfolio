import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

interface ContactLink {
  icon: string; labelEs: string; labelEn: string;
  value: string; href: string; ariaLabel: string; highlight: boolean;
}

@Component({
  selector: 'app-contact-page',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  protected readonly lang = inject(LanguageService);

  protected readonly links: ContactLink[] = [
    { icon: '✉', labelEs: 'Email', labelEn: 'Email', value: 'AxDCarrilloo@gmail.com', href: 'mailto:AxDCarrilloo@gmail.com', ariaLabel: 'Enviar email a Alex Carrillo', highlight: true },
    { icon: '💼', labelEs: 'LinkedIn', labelEn: 'LinkedIn', value: 'linkedin.com/in/alexcarrillo02', href: 'https://linkedin.com/in/alexcarrillo02', ariaLabel: 'Perfil de LinkedIn de Alex Carrillo', highlight: true },
    { icon: '⌥', labelEs: 'GitHub', labelEn: 'GitHub', value: 'github.com/axdcarrilloo', href: 'https://github.com/axdcarrilloo', ariaLabel: 'Perfil de GitHub de Alex Carrillo', highlight: false },
    { icon: '📱', labelEs: 'Teléfono', labelEn: 'Phone', value: '+57 311 676 2055', href: 'tel:+573116762055', ariaLabel: 'Llamar a Alex Carrillo', highlight: false },
    { icon: '📍', labelEs: 'Ubicación', labelEn: 'Location', value: 'Cartagena, Colombia', href: 'https://www.google.com/maps/place/Cartagena', ariaLabel: 'Ubicación: Cartagena, Colombia', highlight: false },
  ];
}
