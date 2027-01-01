module.exports = async function contact(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { RESEND_API_KEY, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) {
    return res.status(503).json({ error: 'Email delivery is not configured' });
  }

  let data = req.body;
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch { return res.status(400).json({ error: 'Invalid request' }); }
  }
  if (!data || typeof data !== 'object') return res.status(400).json({ error: 'Invalid request' });

  const fields = ['name', 'email', 'subject', 'message'];
  if (fields.some(key => typeof data[key] !== 'string')) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  const [name, email, subject, message] = fields.map(key => data[key].trim());
  if (!name || name.length > 100 || !email || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || subject.length > 150 ||
      !message || message.length > 5000) {
    return res.status(400).json({ error: 'Invalid fields' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: ['inquire@pwesto.co'],
        reply_to: email,
        subject: 'Pwesto inquiry: ' + subject.replace(/[\r\n]/g, ' '),
        text: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
      })
    });
    if (!response.ok) return res.status(502).json({ error: 'Email delivery failed' });
    return res.status(200).json({ sent: true });
  } catch {
    return res.status(502).json({ error: 'Email delivery failed' });
  }
};
