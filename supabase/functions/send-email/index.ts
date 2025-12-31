import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { Resend } from "npm:resend@4.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  traveldate?: string;
  message: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (!resendApiKey) {
      console.error("RESEND_API_KEY environment variable is not set");
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Email service not configured. Please contact us directly at info@chauffeurdrive.info" 
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const formData: ContactFormData = await req.json();
    const { name, email, phone, service, traveldate, message } = formData;

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing required fields" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const resend = new Resend(resendApiKey);

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1a2332 0%, #0f1419 100%); color: #d4af37; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-left: 4px solid #d4af37; }
          .field { margin-bottom: 20px; }
          .label { font-weight: bold; color: #1a2332; display: block; margin-bottom: 5px; }
          .value { color: #555; }
          .footer { background: #1a2332; color: #fff; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
          .logo { font-size: 24px; font-weight: bold; letter-spacing: 2px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">BYZAS</div>
            <p style="margin: 10px 0 0 0; font-size: 14px;">New Contact Form Submission</p>
          </div>
          <div class="content">
            <h2 style="color: #1a2332; margin-top: 0;">Contact Details</h2>
            
            <div class="field">
              <span class="label">Full Name:</span>
              <span class="value">${name}</span>
            </div>
            
            <div class="field">
              <span class="label">Email:</span>
              <span class="value"><a href="mailto:${email}" style="color: #d4af37;">${email}</a></span>
            </div>
            
            <div class="field">
              <span class="label">Phone:</span>
              <span class="value">${phone || 'Not provided'}</span>
            </div>
            
            <div class="field">
              <span class="label">Service Interested:</span>
              <span class="value">${service || 'Not specified'}</span>
            </div>
            
            ${traveldate ? `
            <div class="field">
              <span class="label">Travel Date:</span>
              <span class="value">${traveldate}</span>
            </div>
            ` : ''}
            
            <div class="field">
              <span class="label">Message:</span>
              <div class="value" style="background: white; padding: 15px; border-radius: 4px; margin-top: 10px; white-space: pre-wrap;">${message}</div>
            </div>
          </div>
          <div class="footer">
            <p style="margin: 0;">This message was sent from the BYZAS contact form at byzas.co</p>
            <p style="margin: 10px 0 0 0;">© ${new Date().getFullYear()} BYZAS Chauffeur Driven Services</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const { data, error } = await resend.emails.send({
      from: "BYZAS Contact Form <onboarding@resend.dev>",
      to: ["info@chauffeurdrive.info"],
      replyTo: email,
      subject: `New Contact Form - ${name} - ${service || 'General Inquiry'}`,
      html: emailHtml,
    });

    if (error) {
      console.error("Resend API error:", error);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Failed to send email. Please try again or contact us directly." 
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log("Email sent successfully:", data);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Email sent successfully",
        emailId: data?.id 
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Unexpected error:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : "An unexpected error occurred" 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});