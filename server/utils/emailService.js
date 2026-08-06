const nodemailer = require('nodemailer');

/**
 * Send an email notification using Nodemailer & Gmail App Password
 */
const sendContactEmail = async ({ name, email, subject, message, ipAddress }) => {
  // Check if email credentials are configured in .env
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('⚠️ Nodemailer: EMAIL_USER or EMAIL_PASS not configured in server/.env. Skipping email dispatch.');
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `"${name} (Portfolio Contact)" <${process.env.EMAIL_USER}>`,
      replyTo: email,
      to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER || 'tyv912005@gmail.com',
      subject: `🚨 Portfolio Message: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #09090B; color: #FDF0D5; padding: 24px; border-radius: 16px; border: 1px solid #DC2626;">
          <h2 style="color: #EF4444; border-bottom: 1px solid #4A423D; padding-bottom: 12px; margin-top: 0;">
            📬 New Portfolio Message Received!
          </h2>
          
          <table style="width: 100%; font-size: 14px; color: #E2E8F0; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #F4E2BB; font-weight: bold; width: 120px;">Sender Name:</td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #F4E2BB; font-weight: bold;">Sender Email:</td>
              <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #60A5FA;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #F4E2BB; font-weight: bold;">Subject:</td>
              <td style="padding: 8px 0;">${subject}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #F4E2BB; font-weight: bold;">Received At:</td>
              <td style="padding: 8px 0;">${new Date().toLocaleString()}</td>
            </tr>
            ${ipAddress ? `
            <tr>
              <td style="padding: 8px 0; color: #94A3B8; font-size: 12px;">IP Address:</td>
              <td style="padding: 8px 0; color: #94A3B8; font-size: 12px;">${ipAddress}</td>
            </tr>
            ` : ''}
          </table>

          <div style="background-color: #29221F; padding: 16px; border-radius: 12px; border: 1px solid #4A423D;">
            <h4 style="color: #FDF0D5; margin-top: 0; margin-bottom: 8px;">Message Content:</h4>
            <p style="white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #F8FAFC; margin: 0;">${message}</p>
          </div>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #4A423D; text-align: center; font-size: 12px; color: #94A3B8;">
            Sent automatically by <strong>Yash Verma Portfolio API</strong>
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Nodemailer: Email sent successfully! Message ID:', info.messageId);
    return true;
  } catch (error) {
    console.error('❌ Nodemailer Error sending contact email:', error.message);
    return false;
  }
};

module.exports = { sendContactEmail };
