/**
 * POST /api/contact — Vercel Function que envia a mensagem do formulário por e-mail via Resend.
 *
 * ESM: a Vercel compila este arquivo mantendo `export` (por causa do "module": "preserve" do
 * tsconfig). O api/package.json com "type": "module" faz o Node carregá-lo como ESM; sem ele,
 * quebrava com "SyntaxError: Unexpected token 'export'". Não use .mts: a Vercel não detecta
 * .mts como função e a rota vira 404.
 *
 * Variáveis de ambiente (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY  obrigatória. Chave da API do Resend (https://resend.com/api-keys).
 *   CONTACT_TO      obrigatória. E-mail que recebe as mensagens.
 *   CONTACT_FROM    opcional. Remetente; precisa ser de um domínio verificado no Resend.
 *                   Sem domínio, use o padrão "onboarding@resend.dev", que só entrega
 *                   para o e-mail da própria conta do Resend.
 */

const RESEND_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>';

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Limite simples por IP (em memória, vale por instância da função): 5 envios a cada 10 min.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

type ContactPayload = { name: string; email: string; subject: string; message: string };
type ErrorCode = 'invalid' | 'rate_limited' | 'not_configured' | 'send_failed';

// Lido sem depender de @types/node (o projeto não o instala).
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail('invalid', 400);
  }

  const data = body as Record<string, unknown>;

  // Honeypot: campo escondido que só bots preenchem. Finge sucesso para não dar pista.
  if (typeof data['website'] === 'string' && data['website'].trim() !== '') {
    return json({ ok: true });
  }

  const payload = parse(data);
  if (!payload) return fail('invalid', 400);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) return fail('rate_limited', 429);

  const apiKey = env['RESEND_API_KEY'];
  const to = env['CONTACT_TO'];
  if (!apiKey || !to) {
    console.error('[contact] RESEND_API_KEY ou CONTACT_TO não configurados');
    return fail('not_configured', 500);
  }

  const subject = payload.subject || 'Nova mensagem pelo portfólio';
  const res = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env['CONTACT_FROM'] || DEFAULT_FROM,
      to: [to],
      reply_to: payload.email,
      subject: `[Portfólio] ${subject}`,
      text: [
        `Nome: ${payload.name}`,
        `E-mail: ${payload.email}`,
        `Assunto: ${subject}`,
        '',
        payload.message,
      ].join('\n'),
      html: `
        <p><strong>Nome:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>E-mail:</strong> ${escapeHtml(payload.email)}</p>
        <p><strong>Assunto:</strong> ${escapeHtml(subject)}</p>
        <hr />
        <p style="white-space: pre-wrap">${escapeHtml(payload.message)}</p>
      `,
    }),
  }).catch((err: unknown) => {
    console.error('[contact] falha de rede ao chamar o Resend', err);
    return null;
  });

  if (!res?.ok) {
    if (res) console.error('[contact] Resend respondeu', res.status, await res.text());
    return fail('send_failed', 502);
  }

  return json({ ok: true });
}

function parse(data: Record<string, unknown>): ContactPayload | null {
  const field = (key: keyof ContactPayload) =>
    typeof data[key] === 'string' ? (data[key] as string).trim() : '';

  const payload: ContactPayload = {
    name: field('name'),
    email: field('email'),
    subject: field('subject'),
    message: field('message'),
  };

  if (!payload.name || !payload.email || !payload.message) return null;
  if (!EMAIL_RE.test(payload.email)) return null;
  for (const key of Object.keys(LIMITS) as (keyof ContactPayload)[]) {
    if (payload[key].length > LIMITS[key]) return null;
  }
  return payload;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_MAX;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function json(body: object, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function fail(error: ErrorCode, status: number): Response {
  return json({ ok: false, error }, status);
}
