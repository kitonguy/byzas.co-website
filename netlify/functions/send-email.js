const nodemailer = require('nodemailer');

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: 'Method Not Allowed' };

  try {
    const data = JSON.parse(event.body);
    const { fullName, email, phone, message } = data;

    const transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 465,
      secure: true,
      auth: {
        user: 'resend',
        pass: process.env.RESEND_API_KEY, // Bolt Secrets panelindeki anahtarın
      },
    });

    await transporter.sendMail({
      from: 'BYZAS Inquiry <noreply@mail.byzas.co>', // Resend'de doğrulanan subdomain
      to: process.env.CONTACT_RECEIVER_EMAIL || 'info@chauffeurdrive.info',
      replyTo: email,
      subject: `New Inquiry: ${fullName}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #ddd;">
          <h2 style="color: #1a237e;">New Message from byzas.co</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <hr>
          <p><strong>Message:</strong></p>
          <div style="background: #f9f9f9; padding: 15px;">${message}</div>
        </div>
      `
    });

    return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
  } catch (error) {
    console.error('SMTP Error:', error);
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message }) };
  }
};