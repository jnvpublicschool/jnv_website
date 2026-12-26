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

  const isAdmissionCallback =
    body.enquirySource === 'Website Admission Callback Form' ||
    Boolean(body.studentName && body.guardianName);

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

  const submittedAtIst = getIstTimestamp();

  if (isAdmissionCallback) {
    const studentName = sanitize(body.studentName);
    const guardianName = sanitize(body.guardianName);
    const mobile = sanitize(body.mobile);
    const enquirySource = 'Website Admission Callback Form';

    if (!studentName || !guardianName || !mobile) {
      return res.status(400).json({
        ok: false,
        error: 'Student name, guardian name, and contact number are required.',
      });
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid 10-digit Indian mobile number.',
      });
    }

    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO_ADDRESS) {
      return res.status(503).json({
        ok: false,
        error:
          'Email service is not configured yet. Please call the school office directly.',
      });
    }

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

      const safeStudent = escapeHtml(studentName);
      const safeGuardian = escapeHtml(guardianName);
      const safeMobile = escapeHtml(mobile);
      const safeSubmittedAt = escapeHtml(submittedAtIst);
      const currentYear = new Date().getFullYear();

      await transporter.sendMail({
        from: fromHeader,
        to: MAIL_TO_ADDRESS || 'jnvpublicschoolcharthari@gmail.com',
        subject: `New Admission Enquiry – ${studentName} | J.N.V. Public School`,
        text: [
          `New Admission Callback Request — J.N.V. Public School, Charthari`,
          `--------------------------------------------------`,
          `Student Full Name: ${studentName}`,
          `Guardian Full Name: ${guardianName}`,
          `Contact Number: +91 ${mobile}`,
          `Submission Date & Time (IST): ${submittedAtIst}`,
          `Enquiry Source: ${enquirySource}`,
        ].join('\n'),
        html: `
          <div style="margin:0;padding:24px 12px;background-color:#f4f6fb;font-family:Arial,Helvetica,sans-serif;color:#101828;">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #d9e1f2;border-radius:12px;overflow:hidden;">
              <tr>
                <td style="background-color:#061C93;padding:26px 24px;text-align:center;border-bottom:5px solid #F7841E;">
                  <img src="https://www.jnvpublicschool.com/images/favicon.jpg" alt="J.N.V. Public School Logo" width="60" height="60" style="display:inline-block;border-radius:10px;background-color:#ffffff;padding:2px;margin-bottom:10px;" />
                  <p style="margin:0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#F7841E;font-weight:bold;">J.N.V. Public School, Charthari</p>
                  <h1 style="margin:8px 0 0;font-size:22px;line-height:1.25;color:#ffffff;">New Admission Callback Request</h1>
                </td>
              </tr>
              <tr>
                <td style="padding:24px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;font-size:14px;">
                    <tr>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#475467;width:42%;font-weight:bold;">Student Full Name</td>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#101828;font-weight:bold;">${safeStudent}</td>
                    </tr>
                    <tr>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#475467;font-weight:bold;">Guardian Full Name</td>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#101828;">${safeGuardian}</td>
                    </tr>
                    <tr>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#475467;font-weight:bold;">Contact Number</td>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#061C93;font-weight:bold;"><a href="tel:+91${safeMobile}" style="color:#061C93;text-decoration:none;">+91 ${safeMobile}</a></td>
                    </tr>
                    <tr>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#475467;font-weight:bold;">Submitted (IST)</td>
                      <td style="padding:11px 12px;border-bottom:1px solid #e6ebf5;color:#101828;">${safeSubmittedAt}</td>
                    </tr>
                    <tr>
                      <td style="padding:11px 12px;color:#475467;font-weight:bold;">Enquiry Source</td>
                      <td style="padding:11px 12px;color:#101828;"><span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#fff3e6;color:#c25a05;font-size:12px;font-weight:bold;">${enquirySource}</span></td>
                    </tr>
                  </table>

                  <div style="margin-top:26px;text-align:center;">
                    <a href="tel:+91${safeMobile}" style="display:inline-block;padding:13px 28px;background-color:#F7841E;color:#031052;font-size:14px;font-weight:bold;text-decoration:none;border-radius:8px;">Call +91 ${safeMobile}</a>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="background-color:#f4f6fb;padding:16px 24px;border-top:1px solid #e6ebf5;text-align:center;font-size:12px;line-height:1.6;color:#475467;">
                  <p style="margin:0;font-weight:bold;color:#061C93;">J.N.V. Public School</p>
                  <p style="margin:2px 0;">Charthari, Bansi, Siddharthnagar - 272152 • Phone: 9918600933, 9918600944</p>
                  <p style="margin:6px 0 0;font-size:11px;color:#667085;">Copyright © ${currentYear} J.N.V. Public School. Automated website notification.</p>
                </td>
              </tr>
            </table>
          </div>
        `,
      });

      return res.status(200).json({ ok: true });
    } catch {
      return res.status(500).json({
        ok: false,
        error: 'Unable to submit callback request right now. Please try again later.',
      });
    }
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

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO_ADDRESS) {
    return res.status(503).json({
      ok: false,
      error:
        'Email service is not configured yet. Please contact the school office directly by phone or email.',
    });
  }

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
    const safeFullName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeMobile = escapeHtml(mobile);
    const safeEnquiryType = escapeHtml(enquiryType);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
    const safeSubmittedAt = escapeHtml(submittedAtIst);
    const currentYear = new Date().getFullYear();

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
      html: `
        <div style="margin:0;padding:24px 12px;background-color:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
            <tr>
              <td style="background-color:#102a43;padding:24px;text-align:center;border-bottom:4px solid #c59b27;">
                <img src="https://www.jnvpublicschool.com/images/logo.jpeg" alt="J.N.V. Public School Logo" width="56" height="56" style="display:inline-block;border-radius:8px;background-color:#ffffff;margin-bottom:10px;" />
                <p style="margin:0;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#c59b27;font-weight:bold;">J.N.V. Public School, Charthari</p>
                <h1 style="margin:6px 0 12px;font-size:22px;line-height:1.25;color:#ffffff;">New Enquiry Received</h1>
                <span style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#7a1c24;color:#ffffff;font-size:12px;font-weight:bold;letter-spacing:0.5px;">${safeEnquiryType}</span>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;font-size:14px;">
                  <tr>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;width:36%;font-weight:bold;">Full Name</td>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${safeFullName}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-weight:bold;">Email Address</td>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;"><a href="mailto:${safeEmail}" style="color:#102a43;text-decoration:none;">${safeEmail}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-weight:bold;">Mobile Number</td>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;"><a href="tel:${safeMobile}" style="color:#7a1c24;font-weight:bold;text-decoration:none;">${safeMobile}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-weight:bold;">Enquiry Type</td>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${safeEnquiryType}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-weight:bold;">Subject</td>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${safeSubject}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-weight:bold;">Submitted (IST)</td>
                    <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${safeSubmittedAt}</td>
                  </tr>
                </table>

                <div style="margin-top:20px;padding:16px;background-color:#f8fafc;border-left:4px solid #c59b27;border-radius:6px;">
                  <p style="margin:0 0 8px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.8px;color:#102a43;">Enquiry Message</p>
                  <p style="margin:0;font-size:14px;line-height:1.6;color:#334155;word-break:break-word;">${safeMessage}</p>
                </div>

                <div style="margin-top:24px;text-align:center;">
                  <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(subject)}" style="display:inline-block;padding:12px 24px;background-color:#102a43;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none;border-radius:6px;">Reply to Enquiry</a>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color:#f8fafc;padding:18px 24px;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;line-height:1.6;color:#64748b;">
                <p style="margin:0;font-weight:bold;color:#102a43;">J.N.V. Public School</p>
                <p style="margin:2px 0;">Charthari, Bansi, Siddharthnagar - 272152 • Phone: 9918600933, 9918600944</p>
                <p style="margin:2px 0;"><a href="https://www.jnvpublicschool.com/" style="color:#7a1c24;text-decoration:none;">https://www.jnvpublicschool.com/</a></p>
                <p style="margin:8px 0 2px;">Copyright © ${currentYear} J.N.V. Public School. All Rights Reserved.</p>
                <p style="margin:0;font-size:11px;color:#94a3b8;">This is an automated notification generated by the official school website.</p>
              </td>
            </tr>
          </table>
        </div>
      `,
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
