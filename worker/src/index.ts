interface Env {
  NOTION_TOKEN: string;
  NOTION_DATA_SOURCE_ID: string;
  ALLOWED_ORIGIN: string;
}

type Inquiry = {
  name?: string;
  email?: string;
  company?: string;
  type?: string;
  role?: string;
  url?: string;
  message?: string;
  website?: string;
};

const corsHeaders = (origin: string) => ({
  'access-control-allow-origin': origin,
  'access-control-allow-headers': 'content-type',
  'access-control-allow-methods': 'POST,OPTIONS',
  'content-type': 'application/json',
  vary: 'Origin',
});

const json = (body: unknown, status: number, origin: string) =>
  new Response(status === 204 ? null : JSON.stringify(body), {
    status,
    headers: corsHeaders(origin),
  });

const clean = (value: unknown, maxLength = 2000) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin') ?? '';
    const allowedOrigin = env.ALLOWED_ORIGIN.replace(/\/$/, '');

    if (request.method === 'OPTIONS') {
      return origin === allowedOrigin
        ? json({}, 204, allowedOrigin)
        : json({ error: 'Not allowed' }, 403, allowedOrigin);
    }

    if (request.method !== 'POST' || origin !== allowedOrigin) {
      return json({ error: 'Not allowed' }, 403, allowedOrigin);
    }

    const contentType = request.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return json({ error: 'Unsupported content type' }, 415, allowedOrigin);
    }

    let raw: Inquiry;
    try {
      raw = (await request.json()) as Inquiry;
    } catch {
      return json({ error: 'Invalid JSON' }, 400, allowedOrigin);
    }

    if (clean(raw.website)) return json({ ok: true }, 200, allowedOrigin);

    const data = {
      name: clean(raw.name, 200),
      email: clean(raw.email, 320),
      company: clean(raw.company, 300),
      type: clean(raw.type, 100) || 'Other',
      role: clean(raw.role, 300),
      url: clean(raw.url, 2000),
      message: clean(raw.message, 1900),
    };

    if (!data.name || !data.email || !data.message) {
      return json({ error: 'Missing fields' }, 400, allowedOrigin);
    }

    const response = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.NOTION_TOKEN}`,
        'notion-version': '2026-03-11',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        parent: {
          type: 'data_source_id',
          data_source_id: env.NOTION_DATA_SOURCE_ID,
        },
        properties: {
          Name: { title: [{ text: { content: data.name } }] },
          Email: { email: data.email },
          Company: { rich_text: [{ text: { content: data.company } }] },
          Type: { select: { name: data.type } },
          Role: { rich_text: [{ text: { content: data.role } }] },
          URL: { url: data.url || null },
          Message: { rich_text: [{ text: { content: data.message } }] },
          Status: { select: { name: 'New' } },
          'Delete after': {
            date: {
              start: new Date(Date.now() + 365 * 86_400_000)
                .toISOString()
                .slice(0, 10),
            },
          },
        },
      }),
    });

    if (!response.ok) {
      console.error('Notion request failed', response.status, await response.text());
      return json({ error: 'Storage failed' }, 502, allowedOrigin);
    }

    return json({ ok: true }, 200, allowedOrigin);
  },
};
