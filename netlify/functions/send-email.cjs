exports.handler = async (event) => {
  console.log('=== SEND EMAIL FUNCTION CALLED ===');
  console.log('HTTP Method:', event.httpMethod);
  console.log('Environment Check:');
  console.log('- RESEND_API_KEY exists:', !!process.env.RESEND_API_KEY);
  console.log('- RESEND_API_KEY length:', process.env.RESEND_API_KEY?.length || 0);
  console.log('- CONTACT_RECEIVER_EMAIL exists:', !!process.env.CONTACT_RECEIVER_EMAIL);
  console.log('- CONTACT_RECEIVER_EMAIL value:', process.env.CONTACT_RECEIVER_EMAIL);

  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    console.log('OPTIONS request - returning 200');
    return { statusCode: 200, headers, body: '' };
  }

  try {
    console.log('Starting email send process...');

    if (!process.env.RESEND_API_KEY) {
      console.error('❌ RESEND_API_KEY is not configured');
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Email service not configured. Please add RESEND_API_KEY.' })
      };
    }

    if (!process.env.CONTACT_RECEIVER_EMAIL) {
      console.error('❌ CONTACT_RECEIVER_EMAIL is not configured');
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Email service not configured. Please add CONTACT_RECEIVER_EMAIL.' })
      };
    }

    console.log('Parsing request body...');
    const data = JSON.parse(event.body);
    console.log('Received data:', { fullName: data.fullName, email: data.email, phone: data.phone, messageLength: data.message?.length });
    const { fullName, email, phone, message } = data;

    if (!fullName || !email || !message) {
      console.error('❌ Missing required fields');
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required fields: fullName, email, message' })
      };
    }

    console.log('✅ All required fields present');
    console.log('Sending email via Resend HTTP API...');

    const emailPayload = {
      from: 'BYZAS Inquiry <noreply@mail.byzas.co>',
      to: [process.env.CONTACT_RECEIVER_EMAIL],
      reply_to: email,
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
    };

    console.log('Email payload:', { from: emailPayload.from, to: emailPayload.to, subject: emailPayload.subject });

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify(emailPayload)
    });

    const result = await response.json();
    console.log('Resend API response status:', response.status);
    console.log('Resend API response:', result);

    if (!response.ok) {
      console.error('❌ Resend API error:', result);
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error: 'Failed to send email via Resend',
          details: result.message || result.error
        })
      };
    }

    console.log('✅ Email sent successfully! ID:', result.id);

    return { statusCode: 200, headers, body: JSON.stringify({ success: true, emailId: result.id }) };
  } catch (error) {
    console.error('❌ Email sending error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack
    });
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