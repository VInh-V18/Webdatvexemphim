const nodemailer = require('nodemailer');

// Sends an email via SMTP when credentials are configured. In local
// development (no SMTP_HOST set) it just logs the content to the console
// so the "forgot password" flow can still be tested end-to-end.
const sendEmail = async ({ to, subject, html }) => {
  if (!process.env.SMTP_HOST) {
    console.log('--- Email (dev mode, not actually sent) ---');
    console.log(`To: ${to}\nSubject: ${subject}\n${html}`);
    console.log('--------------------------------------------');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'no-reply@movieticket.com',
    to,
    subject,
    html,
  });
};

module.exports = sendEmail;
