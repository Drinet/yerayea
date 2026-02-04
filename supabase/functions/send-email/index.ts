import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface RequestBody {
  email: string;
  message?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { email, message }: RequestBody = await req.json();

    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error("RESEND_API_KEY not found");
      return new Response(
        JSON.stringify({
          error: "Email service not configured",
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const escapedEmail = email.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const escapedMessage = message
      ? message
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/\n/g, "<br />")
      : "No additional message provided";

    const currentYear = new Date().getFullYear();

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>New Inquiry</title>
<style>
body { margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f3f4f6; }
.container { max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.header { background: linear-gradient(135deg, #0084FF 0%, #0063E1 100%); padding: 40px 30px; text-align: center; }
.logo { font-size: 32px; font-weight: 900; color: #ffffff; margin: 0; }
.content { padding: 40px 30px; }
.badge { display: inline-block; background-color: #10b981; color: #ffffff; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: 700; margin-bottom: 20px; }
.title { font-size: 24px; font-weight: 800; color: #111827; margin: 0 0 24px 0; }
.info-card { background-color: #f9fafb; border-left: 4px solid #0084FF; border-radius: 8px; padding: 24px; margin-bottom: 24px; }
.info-row { margin-bottom: 16px; }
.label { font-size: 12px; font-weight: 700; color: #6b7280; text-transform: uppercase; margin-bottom: 6px; }
.value { font-size: 16px; font-weight: 600; color: #111827; word-break: break-word; }
.message-box { background-color: #ffffff; border: 2px solid #e5e7eb; border-radius: 8px; padding: 20px; margin-top: 8px; }
.message-text { font-size: 15px; color: #374151; line-height: 1.6; margin: 0; }
.button { display: inline-block; background: linear-gradient(135deg, #0084FF 0%, #0063E1 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 700; font-size: 15px; margin-top: 24px; }
.divider { height: 1px; background-color: #e5e7eb; margin: 24px 0; }
.footer { background-color: #f9fafb; padding: 32px 30px; text-align: center; border-top: 1px solid #e5e7eb; }
.footer-text { font-size: 13px; color: #6b7280; margin: 0 0 8px 0; }
.timestamp { font-size: 12px; color: #9ca3af; margin-top: 16px; }
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1 class="logo">Boltable</h1>
</div>
<div class="content">
<span class="badge">New Inquiry</span>
<h2 class="title">New Customer Inquiry Received</h2>
<div class="info-card">
<div class="info-row">
<div class="label">Customer Email</div>
<div class="value">${escapedEmail}</div>
</div>
<div class="divider"></div>
<div class="info-row">
<div class="label">Message</div>
<div class="message-box">
<p class="message-text">${escapedMessage}</p>
</div>
</div>
</div>
<a href="mailto:${escapedEmail}" class="button">Reply to Customer</a>
<p class="timestamp">Received: ${new Date().toUTCString()}</p>
</div>
<div class="footer">
<p class="footer-text"><strong>Automated notification from Boltable</strong></p>
<p class="footer-text">Premium ENGWE EP-2 Pro e-bike rentals</p>
<p class="footer-text">&copy; ${currentYear} Boltable. All rights reserved.</p>
</div>
</div>
</body>
</html>`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "noreply@boltable.app",
        to: "contactboltable@gmail.com",
        subject: "New Boltable Inquiry",
        html: htmlContent,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Resend error:", error);
      return new Response(
        JSON.stringify({
          error: "Failed to send email",
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const data = await response.json();

    return new Response(JSON.stringify({ success: true, id: data.id }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
