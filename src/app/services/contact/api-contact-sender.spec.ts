import { TestBed } from '@angular/core/testing';

import { ApiContactSender } from './api-contact-sender';
import { CONTACT_SENDER, ContactMessage } from './contact-sender';

describe('ApiContactSender', () => {
  const message: ContactMessage = {
    name: 'Ana',
    email: 'ana@example.com',
    subject: 'Oi',
    message: 'Olá!',
    honeypot: '',
  };

  let sender: ApiContactSender;
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    sender = TestBed.inject(ApiContactSender);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('is the default CONTACT_SENDER', () => {
    expect(TestBed.inject(CONTACT_SENDER)).toBe(sender);
  });

  it('posts to /api/contact, sending the honeypot as "website"', async () => {
    fetchMock.mockResolvedValue(new Response('{"ok":true}', { status: 200 }));

    const result = await sender.send({ ...message, honeypot: 'bot' });

    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      name: 'Ana',
      email: 'ana@example.com',
      subject: 'Oi',
      message: 'Olá!',
      website: 'bot',
    });
  });

  it('maps HTTP 429 to rate_limited', async () => {
    fetchMock.mockResolvedValue(new Response('{}', { status: 429 }));

    expect(await sender.send(message)).toEqual({ ok: false, error: 'rate_limited' });
  });

  it('maps other HTTP errors to failed', async () => {
    fetchMock.mockResolvedValue(new Response('{}', { status: 502 }));

    expect(await sender.send(message)).toEqual({ ok: false, error: 'failed' });
  });

  it('maps network errors to failed instead of throwing', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    expect(await sender.send(message)).toEqual({ ok: false, error: 'failed' });
  });
});
