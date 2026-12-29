import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LanguageService } from '../../../../core/services/language.service';

interface SocialLink {
  icon: string;
  label: string;
  href: string;
  ariaLabel: string;
}

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly fb    = inject(FormBuilder);
  protected readonly lang = inject(LanguageService);

  protected readonly submitted     = signal(false);
  protected readonly submitSuccess = signal(false);

  protected readonly socialLinks: SocialLink[] = [
    { icon: '📍', label: 'Cartagena, Colombia',    href: 'https://www.google.com/maps/place/Cartagena', ariaLabel: 'Ubicación' },
    { icon: '💼', label: 'LinkedIn',               href: 'https://linkedin.com/in/alexcarrillo02',      ariaLabel: 'LinkedIn de Alex Carrillo' },
    { icon: '⌥',  label: 'GitHub',                 href: 'https://github.com',                          ariaLabel: 'GitHub de Alex Carrillo' },
    { icon: '✉',  label: 'AxDCarrilloo@gmail.com', href: 'mailto:AxDCarrilloo@gmail.com',               ariaLabel: 'Email' },
    { icon: '📱', label: '+57 311 6762055',         href: 'tel:+573116762055',                           ariaLabel: 'Teléfono' },
  ];

  protected readonly contactForm = this.fb.nonNullable.group({
    name:    ['', [Validators.required, Validators.minLength(2)]],
    email:   ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected isInvalid(f: 'name' | 'email' | 'message'): boolean {
    const c = this.contactForm.get(f);
    return !!(c?.invalid && (c.dirty || c.touched || this.submitted()));
  }

  protected fieldError(f: 'name' | 'email' | 'message'): string {
    const e = this.contactForm.get(f)?.errors;
    if (!e) return '';
    if (e['required'])  return this.lang.isEn() ? 'Required field'    : 'Campo requerido';
    if (e['minlength']) return this.lang.isEn() ? `Min ${e['minlength'].requiredLength} chars` : `Mín. ${e['minlength'].requiredLength} caracteres`;
    if (e['email'])     return this.lang.isEn() ? 'Invalid email'     : 'Email inválido';
    return '';
  }

  protected onSubmit(): void {
    this.submitted.set(true);
    if (this.contactForm.invalid) return;
    console.log('Form:', this.contactForm.getRawValue());
    this.submitSuccess.set(true);
    this.contactForm.reset();
    this.submitted.set(false);
  }
}
