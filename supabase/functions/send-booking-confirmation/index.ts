const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ConfirmationRequest {
  passengerName: string;
  passengerEmail: string;
  bookingReference: string;
  route: string;
  departureDate: string;
  downloadUrl: string;
  legCount?: number;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { passengerName, passengerEmail, bookingReference, route, departureDate, downloadUrl, legCount = 1 }: ConfirmationRequest = await req.json();

    console.log(`Sending booking confirmation to ${passengerEmail} for ${bookingReference}`);

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY not configured");
    }

    // Calculate pricing: R230 base + R75 per additional leg
    const totalPrice = 230 + (legCount - 1) * 75;

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "CarryMate <onboarding@resend.dev>",
        to: [passengerEmail],
        subject: `Your Booking is Ready: ${bookingReference}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #1a1a2e;">Your Booking is Ready! ✈️</h1>
            <p>Dear ${passengerName},</p>
            <p>Your payment has been confirmed and your booking document is now ready for download.</p>
            
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h2 style="margin-top: 0;">Booking Details</h2>
              <p><strong>Reference:</strong> ${bookingReference}</p>
              <p><strong>Route:</strong> ${route}</p>
              <p><strong>Date:</strong> ${departureDate}</p>
              <p><strong>Flight Legs:</strong> ${legCount}</p>
              <p><strong>Amount Paid:</strong> R${totalPrice}</p>
            </div>
            
            <p>You can download your booking document by logging into your CarryMate account.</p>
            
            <p style="margin-top: 30px;">
              <a href="${downloadUrl}" style="background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
                View Your Booking
              </a>
            </p>
            
            <p style="color: #666; font-size: 14px; margin-top: 40px;">
              Thank you for using CarryMate!
            </p>
          </div>
        `,
      }),
    });

    const emailData = await emailResponse.json();
    console.log("Confirmation email sent:", emailData);

    if (!emailResponse.ok) {
      throw new Error(emailData.message || "Failed to send email");
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending confirmation:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
