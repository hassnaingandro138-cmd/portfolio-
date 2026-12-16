export interface ContactSubmissionInput {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

export interface ContactServiceResult {
  status: number;
  body: {
    ok: boolean;
    message: string;
    fieldErrors?: Record<string, string>;
    id?: string;
    provider?: 'resend';
    code?:
      | 'VALIDATION_ERROR'
      | 'RATE_LIMITED'
      | 'MISSING_EMAIL_CONFIG'
      | 'PROVIDER_AUTH_ERROR'
      | 'PROVIDER_DOMAIN_ERROR'
      | 'PROVIDER_RATE_LIMIT'
      | 'PROVIDER_TIMEOUT'
      | 'PROVIDER_ERROR';
  };
}

interface RateLimitEntry {
  timestamps: number[];
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const RESEND_TIMEOUT_MS = 8500;
const rateLimitStore = new Map<string, RateLimitEntry>();

const SUCCESS_MESSAGE = "Message sent successfully! I'll get back to you soon.";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  if (email.length === 0 || email.length > 254 || email.includes('..')) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function checkRateLimit(clientIp: string): boolean {
  const now = Date.now();
  const key = clientIp || 'unknown';
  const entry = rateLimitStore.get(key) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(key, { timestamps: recent });
    return false;
  }

  recent.push(now);
  rateLimitStore.set(key, { timestamps: recent });

  if (rateLimitStore.size > 1000) {
    for (const [storedIp, storedEntry] of rateLimitStore.entries()) {
      if (storedEntry.timestamps.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(storedIp);
      }
    }
  }

  return true;
}

function mapResendError(status: number, rawMessage?: string): {
  httpStatus: number;
  code: NonNullable<ContactServiceResult['body']['code']>;
  message: string;
} {
  const detail = (rawMessage || '').trim();
  const lower = detail.toLowerCase();

  if (status === 401 || lower.includes('api key is invalid') || lower.includes('invalid api key')) {
    return {
      httpStatus: 502,
      code: 'PROVIDER_AUTH_ERROR',
      message:
        'Server email authentication failed. Please verify that RESEND_API_KEY is valid in your environment variables.',
    };
  }

  if (
    status === 403 &&
    (lower.includes('testing emails') ||
      lower.includes('verify a domain') ||
      lower.includes('not verified') ||
      lower.includes('own email'))
  ) {
    return {
      httpStatus: 502,
      code: 'PROVIDER_DOMAIN_ERROR',
      message:
        'Resend sandbox mode requires a verified sending domain in CONTACT_FROM_EMAIL before sending to external addresses.',
    };
  }

  if (status === 429) {
    return {
      httpStatus: 429,
      code: 'PROVIDER_RATE_LIMIT',
      message: 'Email service rate limit reached. Please wait a moment and try again.',
    };
  }

  if (status === 400 || status === 422) {
    return {
      httpStatus: 502,
      code: 'PROVIDER_ERROR',
      message:
        'Email delivery was rejected due to sender or recipient configuration. Please verify CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL.',
    };
  }

  return {
    httpStatus: 502,
    code: 'PROVIDER_ERROR',
    message:
      'The email delivery service could not accept this message right now. Please try again or use Email App / WhatsApp below.',
  };
}

export async function processContactSubmission(
  payload: ContactSubmissionInput,
  clientIp: string
): Promise<ContactServiceResult> {
  // Honeypot anti-spam trap
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Message could not be submitted. Please try again.',
      },
    };
  }

  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many messages sent recently. Please wait a few minutes and try again.',
      },
    };
  }

  const rawName = typeof payload.name === 'string' ? stripHeaderBreaks(payload.name) : '';
  const rawEmail = typeof payload.email === 'string' ? stripHeaderBreaks(payload.email) : '';
  const rawSubject = typeof payload.subject === 'string' ? stripHeaderBreaks(payload.subject) : '';
  const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (rawName.length < 2 || rawName.length > 100) {
    fieldErrors.name = 'Full Name must be between 2 and 100 characters.';
  }

  if (!isValidEmail(rawEmail)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (rawSubject.length < 3 || rawSubject.length > 150) {
    fieldErrors.subject = 'Subject must be between 3 and 150 characters.';
  }

  if (rawMessage.length < 10 || rawMessage.length > 4000) {
    fieldErrors.message = 'Message must be between 10 and 4000 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please correct the highlighted fields and try again.',
        fieldErrors,
      },
    };
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || 'hassnaingandro138@gmail.com').trim();
  const fromEmail = (
    process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>'
  ).trim();

  if (!resendApiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'MISSING_EMAIL_CONFIG',
        message:
          'Server email delivery is not configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL in AI Studio Secrets or Vercel Environment Variables, or send directly via Email App / WhatsApp below.',
      },
    };
  }

  const safeName = escapeHtml(rawName);
  const safeEmail = escapeHtml(rawEmail);
  const safeSubject = escapeHtml(rawSubject);
  const safeMessageHtml = escapeHtml(rawMessage).replace(/\r?\n/g, '<br />');

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; color: #17233D; max-width: 620px; margin: 0 auto; padding: 24px; background: #EAF5FF; border-radius: 16px;">
      <div style="background: #FFFFFF; padding: 28px; border-radius: 14px; border: 1px solid #D6E8FF;">
        <h2 style="margin: 0 0 8px; color: #17233D; font-size: 20px;">New Portfolio Contact Message</h2>
        <p style="margin: 0 0 20px; color: #475569; font-size: 13px;">Sent from Hassnain Ali Developer Portfolio</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748B; width: 110px; vertical-align: top;"><strong>Full Name:</strong></td>
            <td style="padding: 8px 0; color: #17233D;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748B; vertical-align: top;"><strong>Email:</strong></td>
            <td style="padding: 8px 0; color: #2563EB;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748B; vertical-align: top;"><strong>Subject:</strong></td>
            <td style="padding: 8px 0; color: #17233D;">${safeSubject}</td>
          </tr>
        </table>
        <div style="margin-top: 18px; padding-top: 16px; border-top: 1px solid #E2E8F0;">
          <p style="margin: 0 0 8px; color: #64748B; font-size: 13px;"><strong>Message:</strong></p>
          <div style="color: #17233D; font-size: 14px; line-height: 1.65;">${safeMessageHtml}</div>
        </div>
      </div>
    </div>
  `;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: rawEmail,
        subject: `Portfolio Contact: ${rawSubject}`,
        html: emailHtml,
        text: `New Portfolio Contact Message\n\nFull Name: ${rawName}\nEmail: ${rawEmail}\nSubject: ${rawSubject}\n\nMessage:\n${rawMessage}`,
      }),
    });

    const resendData = (await resendResponse.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
      name?: string;
    };

    if (!resendResponse.ok || !resendData.id) {
      console.error('[contact] Resend API rejected email:', {
        status: resendResponse.status,
        name: resendData.name,
        message: resendData.message,
      });
      const mapped = mapResendError(resendResponse.status, resendData.message);
      return {
        status: mapped.httpStatus,
        body: {
          ok: false,
          code: mapped.code,
          message: mapped.message,
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        message: SUCCESS_MESSAGE,
        id: resendData.id,
        provider: 'resend',
      },
    };
  } catch (error) {
    const isTimeout =
      error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError');
    console.error('[contact] Error calling Resend API:', error);
    return {
      status: 504,
      body: {
        ok: false,
        code: isTimeout ? 'PROVIDER_TIMEOUT' : 'PROVIDER_ERROR',
        message: isTimeout
          ? 'The email delivery service timed out. Please try again in a moment.'
          : 'Could not reach the email delivery service. Please try again or use Email App / WhatsApp below.',
      },
    };
  }
}
