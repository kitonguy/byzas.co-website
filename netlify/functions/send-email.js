const nodemailer = require('nodemailer');

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };

  try {
    const data = JSON.parse(event.body);
    // Frontend'den gelen veriler
    const { fullName, email, phone, message } = data;

    const transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 465,
      secure: true,
      auth: {
        user: 'resend',
        pass: process.env.RESEND_API_KEY // Bolt panelindeki anahtarın
      }
    });

    await transporter.sendMail({
      from: 'BYZAS Inquiry <noreply@mail.byzas.co>', // Resend'de onaylı domainin
      to: process.env.CONTACT_RECEIVER_EMAIL, // Senin panelindeki isimle tam eşitledim!
      replyTo: email,
      subject: `New VIP Inquiry: ${fullName}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>New Website Message</h2>
          <p><b>Name:</b> ${fullName}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Phone:</b> ${phone}</p>
          <hr>
          <p><b>Message:</b></p>
          <div style="background: #f4f4f4; padding: 15px;">${message}</div>
        </div>
      `
    });

    return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
  } catch (error) {
    console.error('SMTP Error:', error);
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message }) };
  }
};