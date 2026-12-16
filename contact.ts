import type { IncomingMessage, ServerResponse } from 'http';
import { processContactSubmission, ContactSubmissionInput } from '../server/contactService';

interface VercelReq extends IncomingMessage {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket: IncomingMessage['socket'];
}

interface VercelRes extends ServerResponse {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

async function parseRequestBody(req: VercelReq): Promise<{ ok: boolean; body: ContactSubmissionInput }> {
  if (req.body && typeof req.body === 'object') {
    return { ok: true, body: req.body as ContactSubmissionInput };
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      if (parsed && typeof parsed === 'object') {
        return { ok: true, body: parsed as ContactSubmissionInput };
      }
      return { ok: false, body: {} };
    } catch {
      return { ok: false, body: {} };
    }
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > 16384) {
      return { ok: false, body: {} };
    }
    chunks.push(buf);
  }

  if (chunks.length === 0) return { ok: true, body: {} };
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (parsed && typeof parsed === 'object') {
      return { ok: true, body: parsed as ContactSubmissionInput };
    }
    return { ok: false, body: {} };
  } catch {
    return { ok: false, body: {} };
  }
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, message: 'Method not allowed.' });
    return;
  }

  try {
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      typeof forwarded === 'string' && forwarded.length > 0
        ? forwarded.split(',')[0].trim()
        : Array.isArray(forwarded) && forwarded.length > 0
          ? forwarded[0].trim()
          : req.socket?.remoteAddress || 'unknown';

    const parsed = await parseRequestBody(req);
    if (!parsed.ok) {
      res.status(400).json({ ok: false, message: 'Invalid JSON request body.' });
      return;
    }

    const result = await processContactSubmission(parsed.body, clientIp);
    res.status(result.status).json(result.body);
  } catch (error) {
    console.error('[api/contact] Unhandled error:', error);
    res.status(500).json({
      ok: false,
      message: 'Unexpected server error while sending your message. Please try again.',
    });
  }
}
