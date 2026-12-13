import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { SOCIAL_LINKS } from '../../constants/social.constants';
import { Icon } from '../icon/icon';
import type { IconName } from '../icon/icons';
import {
  ContactError,
  ContactForm,
  ContactService,
  EMPTY_CONTACT_FORM,
} from '../../services/contact/contact.service';

/** Mensagem exibida para cada motivo de falha do envio. */
const ERROR_MESSAGES: Record<ContactError, string> = {
  required: 'CONTACT.ERROR_REQUIRED',
  email: 'CONTACT.ERROR_EMAIL',
  rate_limited: 'CONTACT.ERROR_RATE',
  failed: 'CONTACT.ERROR',
};

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, TranslateModule, Icon],
  templateUrl: './contacts.html',
  styleUrl: './contacts.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ContactComponent {
  private readonly contactService = inject(ContactService);

  // Estado em signals: a tela atualiza sozinha quando o fetch assíncrono termina.
  readonly sending = signal(false);
  readonly sent = signal(false);
  /** Chave de tradução do erro atual (CONTACT.ERROR_*), ou null. */
  readonly error = signal<string | null>(null);
  readonly form = signal({ ...EMPTY_CONTACT_FORM });

  /** Campo escondido (honeypot): pessoas não veem, bots costumam preencher. */
  private website = '';
  private sentTimer?: ReturnType<typeof setTimeout>;

  contactLinks: { label: string; value: string; href: string; icon: IconName; external: boolean }[] = [
    {
      label: 'Email',
      value: SOCIAL_LINKS.email,
      href: `mailto:${SOCIAL_LINKS.email}`,
      icon: 'envelope',
      external: false,
    },
    {
      label: 'LinkedIn',
      value: `linkedin.com/in/${SOCIAL_LINKS.user_linkedin}`,
      href: `${SOCIAL_LINKS.linkedin}`,
      icon: 'linkedin',
      external: true,
    },
    {
      label: 'GitHub',
      value: `github.com/${SOCIAL_LINKS.user_github}`,
      href: `${SOCIAL_LINKS.github}`,
      icon: 'github',
      external: true,
    },
  ];

  setField(field: keyof ContactForm, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.form.update((form) => ({ ...form, [field]: value }));
  }

  setHoneypot(event: Event): void {
    this.website = (event.target as HTMLInputElement).value;
  }

  async sendMessage(): Promise<void> {
    if (this.sending()) return;

    this.sending.set(true);
    this.error.set(null);

    const result = await this.contactService.send(this.form(), this.website);
    this.sending.set(false);

    if (!result.ok) {
      this.showError(result.error);
      return;
    }

    this.form.set({ ...EMPTY_CONTACT_FORM });
    this.sent.set(true);
    clearTimeout(this.sentTimer);
    this.sentTimer = setTimeout(() => this.sent.set(false), 5000);
  }

  private showError(error: ContactError): void {
    this.sent.set(false);
    this.error.set(ERROR_MESSAGES[error]);
  }
}
