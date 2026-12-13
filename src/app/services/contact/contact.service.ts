import { Injectable, inject } from '@angular/core';
import { CONTACT_SENDER, ContactForm, ContactSendError } from './contact-sender';

export type { ContactForm } from './contact-sender';

export const EMPTY_CONTACT_FORM: ContactForm = { name: '', email: '', subject: '', message: '' };

/**
 * Por que o envio falhou:
 * - `required`: nome, e-mail ou mensagem vazios
 * - `email`: e-mail com formato inválido
 * - `rate_limited` / `failed`: vindos do canal de contato (ver ContactSendError)
 */
export type ContactError = 'required' | 'email' | ContactSendError;

export type ContactResult = { ok: true } | { ok: false; error: ContactError };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Valida a mensagem do formulário de contato e a entrega pelo canal configurado em
 * CONTACT_SENDER (por padrão, /api/contact). Nunca lança erro: sempre devolve um ContactResult.
 */
@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private readonly sender = inject(CONTACT_SENDER);

  /** Valida no navegador as regras básicas, antes de acionar o canal de envio. */
  validate(form: ContactForm): ContactError | null {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return 'required';
    if (!EMAIL_RE.test(form.email.trim())) return 'email';
    return null;
  }

  /**
   * @param honeypot valor do campo escondido anti-spam; o canal descarta o envio se vier preenchido.
   */
  async send(form: ContactForm, honeypot = ''): Promise<ContactResult> {
    const invalid = this.validate(form);
    if (invalid) return { ok: false, error: invalid };

    return this.sender.send({ ...form, honeypot });
  }
}
