import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

interface ContactEmailData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
}

export async function sendContactNotification(data: ContactEmailData) {
  const adminEmail = process.env.EMAIL_USER || 'logitrixsolutions@gmail.com';

  await transporter.sendMail({
    from: `"Logitrix Solutions" <${adminEmail}>`,
    to: adminEmail,
    subject: `🔥 New Lead: ${data.name} — ${data.service}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><style>
        body { font-family: Arial, sans-serif; background: #1a1a18; color: #fff; margin: 0; padding: 20px; }
        .card { background: #232322; border: 1px solid #b8860b; border-radius: 12px; padding: 30px; max-width: 600px; margin: 0 auto; }
        .header { border-bottom: 2px solid #ffd700; padding-bottom: 20px; margin-bottom: 20px; }
        .logo { color: #ffd700; font-size: 24px; font-weight: bold; }
        .badge { background: #ffd700; color: #000; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; display: inline-block; margin-bottom: 10px; }
        .row { display: flex; margin-bottom: 12px; }
        .label { color: #a4a4a4; width: 120px; flex-shrink: 0; }
        .value { color: #fff; }
        .message-box { background: #1a1a18; border-left: 3px solid #ffd700; padding: 15px; border-radius: 4px; margin-top: 15px; }
        .cta { background: linear-gradient(135deg, #b8860b, #ffd700); color: #000; padding: 12px 30px; border-radius: 8px; text-decoration: none; display: inline-block; font-weight: bold; margin-top: 20px; }
      </style></head>
      <body>
        <div class="card">
          <div class="header">
            <div class="logo">⚡ LOGITRIX SOLUTIONS</div>
            <div class="badge">NEW LEAD</div>
            <h2 style="margin:0;color:#ffd700">New Contact Form Submission</h2>
          </div>
          <div class="row"><span class="label">👤 Name:</span><span class="value">${data.name}</span></div>
          <div class="row"><span class="label">📧 Email:</span><span class="value"><a href="mailto:${data.email}" style="color:#ffd700">${data.email}</a></span></div>
          ${data.phone ? `<div class="row"><span class="label">📞 Phone:</span><span class="value"><a href="tel:${data.phone}" style="color:#ffd700">${data.phone}</a></span></div>` : ''}
          ${data.company ? `<div class="row"><span class="label">🏢 Company:</span><span class="value">${data.company}</span></div>` : ''}
          <div class="row"><span class="label">🛠 Service:</span><span class="value">${data.service}</span></div>
          ${data.budget ? `<div class="row"><span class="label">💰 Budget:</span><span class="value">${data.budget}</span></div>` : ''}
          ${data.timeline ? `<div class="row"><span class="label">📅 Timeline:</span><span class="value">${data.timeline}</span></div>` : ''}
          <div class="message-box">
            <strong style="color:#ffd700">Message:</strong>
            <p style="margin:10px 0 0">${data.message}</p>
          </div>
          <a href="mailto:${data.email}" class="cta">Reply to ${data.name}</a>
        </div>
      </body>
      </html>
    `,
  });
}

export async function sendAutoReply(data: ContactEmailData) {
  await transporter.sendMail({
    from: `"Logitrix Solutions" <${process.env.EMAIL_USER}>`,
    to: data.email,
    subject: `✅ We received your message — Logitrix Solutions`,
    html: `
      <!DOCTYPE html>
      <html>
      <head><style>
        body { font-family: Arial, sans-serif; background: #1a1a18; color: #fff; margin: 0; padding: 20px; }
        .card { background: #232322; border: 1px solid #b8860b; border-radius: 12px; padding: 30px; max-width: 600px; margin: 0 auto; }
        .logo { color: #ffd700; font-size: 24px; font-weight: bold; margin-bottom: 20px; }
        h2 { color: #ffd700; }
        .highlight { background: linear-gradient(135deg, #b8860b22, #ffd70011); border: 1px solid #b8860b44; border-radius: 8px; padding: 15px; margin: 20px 0; }
        .contact-item { margin: 8px 0; color: #c0c0c0; }
        .contact-item a { color: #ffd700; text-decoration: none; }
        .cta { background: linear-gradient(135deg, #b8860b, #ffd700); color: #000; padding: 12px 30px; border-radius: 8px; text-decoration: none; display: inline-block; font-weight: bold; margin-top: 20px; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #333; color: #666; font-size: 12px; }
      </style></head>
      <body>
        <div class="card">
          <div class="logo">⚡ LOGITRIX SOLUTIONS</div>
          <h2>Thank you, ${data.name}! 🎉</h2>
          <p>We've received your inquiry and our team will get back to you within <strong style="color:#ffd700">2 business hours</strong>.</p>
          <div class="highlight">
            <strong style="color:#ffd700">Your Inquiry Summary:</strong>
            <p style="margin:8px 0">Service: ${data.service}</p>
            ${data.budget ? `<p style="margin:4px 0">Budget: ${data.budget}</p>` : ''}
            ${data.timeline ? `<p style="margin:4px 0">Timeline: ${data.timeline}</p>` : ''}
          </div>
          <p>In the meantime, feel free to reach us directly:</p>
          <div class="contact-item">📞 <a href="tel:+923714744978">+92 371 474 4978</a></div>
          <div class="contact-item">💬 <a href="https://wa.me/923714744978">WhatsApp Us</a></div>
          <div class="contact-item">📧 <a href="mailto:logitrixsolutions@gmail.com">logitrixsolutions@gmail.com</a></div>
          <a href="https://wa.me/923714744978" class="cta">Chat on WhatsApp</a>
          <div class="footer">
            <p>Logitrix Solutions — We Build. We Automate. We Scale.</p>
            <p>Pakistan | logitrixsolutions@gmail.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  });
}

export async function sendNewsletterWelcome(email: string) {
  await transporter.sendMail({
    from: `"Logitrix Solutions" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `🌟 Welcome to Logitrix Insider — You're In!`,
    html: `
      <!DOCTYPE html>
      <html>
      <body style="font-family:Arial,sans-serif;background:#1a1a18;color:#fff;padding:20px;">
        <div style="background:#232322;border:1px solid #b8860b;border-radius:12px;padding:30px;max-width:600px;margin:0 auto;">
          <h1 style="color:#ffd700;">⚡ Welcome to the Logitrix Insider!</h1>
          <p>You're now subscribed to our newsletter. Get ready for:</p>
          <ul style="color:#c0c0c0;">
            <li>🚀 Latest web & AI development insights</li>
            <li>💡 SAAS building strategies</li>
            <li>📊 Digital marketing tips</li>
            <li>🎯 Exclusive agency updates</li>
          </ul>
          <p style="color:#ffd700;font-weight:bold;">We Build. We Automate. We Scale.</p>
          <p style="color:#666;font-size:12px;">Logitrix Solutions — Pakistan</p>
        </div>
      </body>
      </html>
    `,
  });
}
