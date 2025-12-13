const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface VerificationStatusRequest {
  email: string;
  userName: string;
  status: "verified" | "rejected";
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, userName, status }: VerificationStatusRequest = await req.json();

    console.log(`Sending verification ${status} email to ${email}`);

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY not configured");
    }

    const isVerified = status === "verified";
    const subject = isVerified 
      ? "Your Account Has Been Verified! ✅" 
      : "Account Verification Update";

    const htmlContent = isVerified
      ? `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #16a34a;">Congratulations, ${userName || "User"}! 🎉</h1>
          <p>Your identity has been verified successfully.</p>
          
          <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #16a34a;">
            <h2 style="margin-top: 0; color: #16a34a;">You're All Set!</h2>
            <p>You now have full access to CarryMate's marketplace features:</p>
            <ul>
              <li>Log your flight capacity for others to book</li>
              <li>Send parcel requests to travelers</li>
              <li>Connect with verified users</li>
            </ul>
          </div>
          
          <p>Start using CarryMate to share luggage space and send parcels with trusted travelers.</p>
          
          <p style="color: #666; font-size: 14px; margin-top: 40px;">
            Thank you for choosing CarryMate!
          </p>
        </div>
      `
      : `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #dc2626;">Verification Update</h1>
          <p>Dear ${userName || "User"},</p>
          
          <div style="background: #fef2f2; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626;">
            <h2 style="margin-top: 0; color: #dc2626;">Verification Not Approved</h2>
            <p>Unfortunately, we were unable to verify your identity documents at this time.</p>
          </div>
          
          <p><strong>Common reasons for rejection:</strong></p>
          <ul>
            <li>Image quality is too low or blurry</li>
            <li>Document is expired or invalid</li>
            <li>Information doesn't match your profile</li>
            <li>Document type is not accepted</li>
          </ul>
          
          <p>Please update your profile with clearer documents and try again. If you believe this is an error, please contact support.</p>
          
          <p style="color: #666; font-size: 14px; margin-top: 40px;">
            The CarryMate Team
          </p>
        </div>
      `;

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "CarryMate <onboarding@resend.dev>",
        to: [email],
        subject,
        html: htmlContent,
      }),
    });

    const emailData = await emailResponse.json();
    console.log("Verification status email sent:", emailData);

    if (!emailResponse.ok) {
      throw new Error(emailData.message || "Failed to send email");
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending verification status email:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
