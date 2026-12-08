export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const data = req.body || {};
  const clientName = data.name || 'Client';
  const clientEmail = data.email || '';

  if (!clientEmail) {
    return res.status(400).json({ ok: false, error: 'Client email is required' });
  }

  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  const resendKey = process.env.RESEND_API_KEY;

  // Option 1: Web3Forms (free, instant, reliable)
  if (web3Key) {
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `New Portfolio Inquiry from ${clientName}`,
          from_name: 'Piyush Rawat Portfolio',
          replyto: clientEmail,
          ...data,
        }),
      });
      const json = await r.json();
      if (r.ok && json.success) {
        return res.status(200).json({ ok: true });
      }
      return res.status(502).json({ ok: false, error: json.message || 'Web3Forms failed' });
    } catch (err) {
      return res.status(502).json({ ok: false, error: err.message });
    }
  }

  // Option 2: Resend API
  if (resendKey) {
    try {
      const rows = Object.entries(data)
        .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:bold;">${k}</td><td style="padding:6px 12px;">${String(v)}</td></tr>`)
        .join('');

      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Inquiry <onboarding@resend.dev>',
          to: ['piyushrawat813@gmail.com'],
          reply_to: clientEmail,
          subject: `New Portfolio Inquiry from ${clientName}`,
          html: `<h2>New Portfolio Inquiry</h2><table border="1" cellspacing="0" cellpadding="4">${rows}</table>`,
        }),
      });
      if (r.ok) {
        return res.status(200).json({ ok: true });
      }
      const errText = await r.text();
      return res.status(502).json({ ok: false, error: errText });
    } catch (err) {
      return res.status(502).json({ ok: false, error: err.message });
    }
  }

  return res.status(503).json({
    ok: false,
    needsConfig: true,
    error: 'Email service key not configured on Vercel yet (WEB3FORMS_ACCESS_KEY or RESEND_API_KEY).',
  });
}
