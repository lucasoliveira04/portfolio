import { Injectable } from '@angular/core';
// Só tipos: evita import circular em tempo de execução com contact-sender.ts.
import type { ContactMessage, ContactSendResult, ContactSender } from './contact-sender';

const ENDPOINT = '/api/contact';

/**
 * Envia pela Vercel Function /api/contact (api/contact.mts), que repassa por e-mail via Resend.
 */
@Injectable({
  providedIn: 'root',
})
export class ApiContactSender implements ContactSender {
  async send({ honeypot, ...form }: ContactMessage): Promise<ContactSendResult> {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // A API espera o honeypot no campo "website".
        body: JSON.stringify({ ...form, website: honeypot }),
      });

      if (res.ok) return { ok: true };
      return { ok: false, error: res.status === 429 ? 'rate_limited' : 'failed' };
    } catch {
      return { ok: false, error: 'failed' };
    }
  }
}
