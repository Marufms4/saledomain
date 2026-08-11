import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const { name, email, phone, company, offerAmount, currency, message } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and Email are required.' });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'mail.0xmaruf.info',
    port: parseInt(process.env.SMTP_PORT || '465'),
    secure: true,
    auth: {
      user: process.env.SMTP_USER || 'property@0xmaruf.info',
      pass: process.env.SMTP_PASS || ',Z]a,!xcoZeqmkqy',
    },
    tls: {
      rejectUnauthorized: false
    }
  });

  const mailOptions = {
    from: `"gulfproperty.media Leads" <${process.env.SMTP_USER || 'property@0xmaruf.info'}>`,
    to: process.env.NOTIFY_EMAIL || 'marufsm4@gmail.com',
    subject: `🔥 NEW OFFER: gulfproperty.media - $${offerAmount || '0'} USD from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; background-color: #070B0E; color: #F0F4F8; padding: 25px; border-radius: 10px;">
        <h2 style="color: #D4AF37; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">
          🏰 New Domain Acquisition Offer for gulfproperty.media
        </h2>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #94A3B8; width: 180px;">Offer Amount:</td>
            <td style="padding: 10px; font-size: 1.2rem; color: #34D399; font-weight: bold;">$${offerAmount || 'Not specified'} ${currency || 'USD'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Buyer Name:</td>
            <td style="padding: 10px; color: #FFFFFF;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Email Address:</td>
            <td style="padding: 10px; color: #FFFFFF;"><a href="mailto:${email}" style="color: #D4AF37;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Phone / WhatsApp:</td>
            <td style="padding: 10px; color: #FFFFFF;">${phone || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Company / Entity:</td>
            <td style="padding: 10px; color: #FFFFFF;">${company || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #94A3B8;">Comments / Notes:</td>
            <td style="padding: 10px; color: #FFFFFF;">${message || 'No additional message provided.'}</td>
          </tr>
        </table>
        
        <hr style="border: 0; border-top: 1px solid rgba(212,175,55,0.3); margin: 20px 0;" />
        <p style="font-size: 0.85rem; color: #94A3B8;">
          Sent automatically from the gulfproperty.media acquisition landing page.
        </p>
      </div>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error('Vercel Serverless Function Error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}
