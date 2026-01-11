const nodemailer = require('nodemailer');

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };

  try {
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Email service not configured. Please add RESEND_API_KEY.' })
      };
    }

    if (!process.env.CONTACT_RECEIVER_EMAIL) {
      console.error('CONTACT_RECEIVER_EMAIL is not configured');
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Email service not configured. Please add CONTACT_RECEIVER_EMAIL.' })
      };
    }

    const data = JSON.parse(event.body);
    const { fullName, email, phone, message } = data;

    if (!fullName || !email || !message) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required fields: fullName, email, message' })
      };
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 465,
      secure: true,
      auth: {
        user: 'resend',
        pass: process.env.RESEND_API_KEY
      }
    });

    await transporter.sendMail({
      from: 'BYZAS Inquiry <noreply@mail.byzas.co>',
      to: process.env.CONTACT_RECEIVER_EMAIL,
      replyTo: email,
      subject: `New VIP Inquiry: ${fullName}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>New Website Message</h2>
          <p><b>Name:</b> ${fullName}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Phone:</b> ${phone || 'Not provided'}</p>
          <hr>
          <p><b>Message:</b></p>
          <div style="background: #f4f4f4; padding: 15px;">${message}</div>
        </div>
      `
    });

    return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
  } catch (error) {
    console.error('Email sending error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Failed to send email',
        details: error.message
      })
    };
  }
};