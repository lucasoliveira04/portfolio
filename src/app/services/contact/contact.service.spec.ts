import { TestBed } from '@angular/core/testing';

import { CONTACT_SENDER, ContactSender } from './contact-sender';
import { ContactForm, ContactService } from './contact.service';

describe('ContactService', () => {
  const validForm: ContactForm = {
    name: 'Ana',
    email: 'ana@example.com',
    subject: 'Oi',
    message: 'Olá!',
  };

  let service: ContactService;
  let sender: { send: ReturnType<typeof vi.fn> } & ContactSender;

  beforeEach(() => {
    sender = { send: vi.fn().mockResolvedValue({ ok: true }) };
    TestBed.configureTestingModule({
      providers: [{ provide: CONTACT_SENDER, useValue: sender }],
    });
    service = TestBed.inject(ContactService);
  });

  it('rejects missing required fields without calling the sender', async () => {
    const result = await service.send({ ...validForm, message: '   ' });

    expect(result).toEqual({ ok: false, error: 'required' });
    expect(sender.send).not.toHaveBeenCalled();
  });

  it('rejects an invalid email without calling the sender', async () => {
    const result = await service.send({ ...validForm, email: 'ana@' });

    expect(result).toEqual({ ok: false, error: 'email' });
    expect(sender.send).not.toHaveBeenCalled();
  });

  it('delegates a valid message, with the honeypot, to the configured sender', async () => {
    const result = await service.send(validForm, 'bot');

    expect(result).toEqual({ ok: true });
    expect(sender.send).toHaveBeenCalledWith({ ...validForm, honeypot: 'bot' });
  });

  it('returns the sender failure as is', async () => {
    sender.send.mockResolvedValue({ ok: false, error: 'rate_limited' });

    expect(await service.send(validForm)).toEqual({ ok: false, error: 'rate_limited' });
  });
});
