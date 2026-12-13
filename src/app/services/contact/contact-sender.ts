import { InjectionToken, inject } from '@angular/core';
import { ApiContactSender } from './api-contact-sender';

export type ContactForm = { name: string; email: string; subject: string; message: string };

/** O que um ContactSender recebe: o formulário já validado e o campo anti-spam. */
export type ContactMessage = ContactForm & {
  /** Valor do campo escondido (honeypot); vem preenchido quando quem envia é um bot. */
  honeypot: string;
};

/**
 * Por que o envio falhou no canal de contato:
 * - `rate_limited`: muitos envios em pouco tempo
 * - `failed`: qualquer outra falha (rede, servidor, provedor fora do ar)
 */
export type ContactSendError = 'rate_limited' | 'failed';

export type ContactSendResult = { ok: true } | { ok: false; error: ContactSendError };

/**
 * Canal que entrega a mensagem de contato (API própria, serviço de formulários, WhatsApp...).
 * Implementações nunca devem lançar erro: sempre devolvem um ContactSendResult.
 */
export interface ContactSender {
  send(message: ContactMessage): Promise<ContactSendResult>;
}

/**
 * Token do canal de contato em uso. Por padrão é o ApiContactSender (/api/contact + Resend).
 * Para trocar, registre outro nos providers (app.config.ts ou testes):
 *   { provide: CONTACT_SENDER, useClass: OutroContactSender }
 */
export const CONTACT_SENDER = new InjectionToken<ContactSender>('CONTACT_SENDER', {
  providedIn: 'root',
  factory: () => inject(ApiContactSender),
});
