// Vercel Serverless Function: /api/contact
// Requires `nodemailer` when SMTP credentials are configured in environment variables.

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map();

function sanitize(str) {
  return String(str || '')
    .replace(/[<>]/g, '')
    .trim();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipRequests.get(ip) || { count: 0, start: now };
  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    ipRequests.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  ipRequests.set(ip, entry);
  return entry.count > RATE_LIMIT_MAX;
}

function getIstTimestamp() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());
}

const ALLOWED_ORIGINS = new Set([
  'https://www.jnvpublicschool.com',
  'https://jnvpublicschool.com',
  'https://jnv-website.vercel.app',
]);

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const clientIp =
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please wait a minute before trying again.',
    });
  }

  const body = req.body || {};

  // Honeypot spam check
  if (body.website) {
    return res.status(400).json({ ok: false, error: 'Invalid submission.' });
  }

  const fullName = sanitize(body.fullName);
  const email = sanitize(body.email);
  const mobile = sanitize(body.mobile);
  const enquiryType = sanitize(body.enquiryType);
  const subject = sanitize(body.subject);
  const message = sanitize(body.message);

  if (!fullName || !email || !mobile || !enquiryType || !subject || !message) {
    return res.status(400).json({ ok: false, error: 'All required fields must be filled.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }

  if (!/^[6-9]\d{9}$/.test(mobile)) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide a valid 10-digit Indian mobile number.',
    });
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    MAIL_FROM_NAME,
    MAIL_FROM_ADDRESS,
    MAIL_TO_ADDRESS,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO_ADDRESS) {
    return res.status(503).json({
      ok: false,
      error:
        'Email service is not configured yet. Please contact the school office directly by phone or email.',
    });
  }

  const submittedAtIst = getIstTimestamp();

  try {
    const nodemailer = await import('nodemailer');
    const transporter = nodemailer.default.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: String(SMTP_SECURE || 'false') === 'true',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const fromHeader = `"${MAIL_FROM_NAME || 'J.N.V. Public School'}" <${
      MAIL_FROM_ADDRESS || SMTP_USER
    }>`;

    // 1. Send notification email to school
    await transporter.sendMail({
      from: fromHeader,
      to: MAIL_TO_ADDRESS,
      replyTo: email,
      subject: `[${enquiryType}] ${subject}`,
      text: [
        `New Contact Enquiry — J.N.V. Public School, Charthari`,
        `--------------------------------------------------`,
        `Full Name: ${fullName}`,
        `Email Address: ${email}`,
        `Mobile Number: ${mobile}`,
        `Enquiry Type: ${enquiryType}`,
        `Subject: ${subject}`,
        `Submitted (IST): ${submittedAtIst}`,
        ``,
        `Message:`,
        message,
      ].join('\n'),
    });

    // 2. Send branded HTML confirmation email to visitor (handled separately)
    let confirmationSent = true;
    try {
      const safeName = escapeHtml(fullName);
      await transporter.sendMail({
        from: fromHeader,
        to: email,
        subject: 'Thank You for Contacting J.N.V. Public School',
        text: [
          `Dear ${fullName},`,
          ``,
          `Thank you for contacting J.N.V. Public School.`,
          `We have successfully received your enquiry. Our school administration team will review your message and get back to you as soon as possible.`,
          ``,
          `We appreciate your interest in our institution.`,
          ``,
          `Warm Regards,`,
          `J.N.V. Public School`,
          `Charthari, Bansi, Siddharthnagar – 272152`,
          `www.jnvpublicschool.com`,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; background-color: #f8fafc; padding: 24px; color: #0f172a;">
            <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
              <div style="background-color: #102a43; padding: 20px 24px; text-align: center; border-bottom: 3px solid #c59b27;">
                <img src="https://www.jnvpublicschool.com/images/logo.jpeg" alt="J.N.V. Public School Logo" width="52" height="52" style="border-radius: 6px; background: #ffffff; display: inline-block; margin-bottom: 8px;" />
                <h1 style="margin: 0; font-size: 18px; color: #ffffff;">J.N.V. Public School</h1>
                <p style="margin: 4px 0 0; font-size: 12px; color: #e2e8f0;">Charthari, Bansi, Siddharthnagar – 272152</p>
              </div>
              <div style="padding: 24px; font-size: 14px; line-height: 1.6; color: #334155;">
                <p style="margin-top: 0;">Dear <strong>${safeName}</strong>,</p>
                <p>Thank you for contacting J.N.V. Public School.</p>
                <p>We have successfully received your enquiry. Our school administration team will review your message and get back to you as soon as possible.</p>
                <p>We appreciate your interest in our institution.</p>
                <p style="margin-bottom: 0; margin-top: 20px;">
                  Warm Regards,<br />
                  <strong style="color: #102a43;">J.N.V. Public School</strong><br />
                  Charthari, Bansi, Siddharthnagar – 272152<br />
                  <a href="https://www.jnvpublicschool.com" style="color: #7a1c24; text-decoration: none;">www.jnvpublicschool.com</a>
                </p>
              </div>
            </div>
          </div>
        `,
      });
    } catch {
      confirmationSent = false;
    }

    return res.status(200).json({ ok: true, confirmationSent });
  } catch {
    return res.status(500).json({
      ok: false,
      error: 'Unable to send message right now. Please try again later.',
    });
  }
}
