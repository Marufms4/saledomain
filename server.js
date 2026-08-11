import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Configure SMTP transporter using property@0xmaruf.info credentials
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'mail.0xmaruf.info',
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: true, // SSL/TLS port 465
  auth: {
    user: process.env.SMTP_USER || 'property@0xmaruf.info',
    pass: process.env.SMTP_PASS || ',Z]a,!xcoZeqmkqy',
  },
  tls: {
    rejectUnauthorized: false
  }
});

// API endpoint for receiving acquisition offers
app.post('/api/send-offer', async (req, res) => {
  const { name, email, phone, company, offerAmount, currency, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and Email are required.' });
  }

  const mailOptions = {
    from: `"gulfproperty.media Leads" <${process.env.SMTP_USER}>`,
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
    console.log('Offer notification email sent successfully:', info.messageId);
    return res.status(200).json({ success: true, message: 'Offer sent successfully!' });
  } catch (err) {
    console.error('Error sending offer notification email:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Email notification server running on port ${PORT}`);
});
