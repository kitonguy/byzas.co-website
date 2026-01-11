const nodemailer = require('nodemailer');

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body);
    // Frontend'den gelen 'traveldate' ismini buraya tam eşitledim kanka
    const { name, email, phone, service, traveldate, message } = data;

    // Resend SMTP Yapılandırması
    const transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 465,
      secure: true, 
      auth: {
        user: 'resend',
        pass: process.env.SMTP_PASS, // Netlify'daki API Key (re_...)
      },
    });

    const mailOptions = {
      from: 'BYZAS Inquiry <noreply@byzas.co>', // Resend'de doğrulanmış domainin
      to: process.env.SMTP_TO, // Maillerin geleceği kutu (info@chauffeurdrive.info gibi)
      replyTo: email,
      subject: `New VIP Inquiry - ${name} (${service})`,
      html: `
        <div style="font-family: sans-serif; color: #333; max-width: 600px; border: 1px solid #eee; padding: 20px;">
          <h2 style="color: #1a237e; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">New Website Inquiry</h2>
          <p><strong>Customer Name:</strong> ${name}</p>
          <p><strong>Email Address:</strong> ${email}</p>
          <p><strong>Phone Number:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Requested Service:</strong> ${service || 'Not specified'}</p>
          <p><strong>Travel Date:</strong> ${traveldate || 'Not specified'}</p>
          <div style="margin-top: 20px; padding: 15px; background: #f9f9f9; border-left: 4px solid #d4af37;">
            <strong>Customer Message:</strong><br>
            ${message}
          </div>
          <p style="font-size: 12px; color: #999; margin-top: 30px;">This message was sent securely from byzas.co via Resend SMTP.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, message: 'Email sent successfully' }),
    };
  } catch (error) {
    console.error('SMTP Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, error: error.message }),
    };
  }
};