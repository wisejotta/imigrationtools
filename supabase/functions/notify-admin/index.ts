const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const adminEmail = Deno.env.get("ADMIN_EMAIL");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface NotificationRequest {
  type: "new_booking" | "payment_confirmed";
  bookingReference: string;
  passengerName: string;
  passengerEmail: string;
  route: string;
  departureDate: string;
  legCount?: number;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, bookingReference, passengerName, passengerEmail, route, departureDate, legCount = 1 }: NotificationRequest = await req.json();

    console.log(`Processing ${type} notification for booking ${bookingReference}`);

    if (!adminEmail) {
      throw new Error("ADMIN_EMAIL not configured");
    }

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY not configured");
    }

    // Calculate pricing: R230 base + R75 per additional leg
    const totalPrice = 230 + (legCount - 1) * 75;

    let subject = "";
    let html = "";

    if (type === "new_booking") {
      subject = `🎫 New Booking Request: ${bookingReference}`;
      html = `
        <h1>New Dummy Booking Request</h1>
        <p>A user has submitted a new booking request.</p>
        <h2>Details:</h2>
        <ul>
          <li><strong>Reference:</strong> ${bookingReference}</li>
          <li><strong>Passenger:</strong> ${passengerName}</li>
          <li><strong>Email:</strong> ${passengerEmail}</li>
          <li><strong>Route:</strong> ${route}</li>
          <li><strong>Date:</strong> ${departureDate}</li>
          <li><strong>Flight Legs:</strong> ${legCount}</li>
          <li><strong>Amount to Charge:</strong> R${totalPrice} (R230 base + R${(legCount - 1) * 75} for ${legCount - 1} extra legs)</li>
        </ul>
        <p><strong>Action Required:</strong> Send a Yoco payment link for <strong>R${totalPrice}</strong> to ${passengerEmail} and then confirm the payment in the admin dashboard.</p>
      `;
    } else if (type === "payment_confirmed") {
      subject = `✅ Payment Confirmed: ${bookingReference}`;
      html = `
        <h1>Payment Confirmed</h1>
        <p>Payment has been confirmed for booking ${bookingReference}.</p>
        <p>The customer (${passengerName} - ${passengerEmail}) can now download their booking document.</p>
        <p><strong>Amount Paid:</strong> R${totalPrice}</p>
      `;
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "CarryMate <onboarding@resend.dev>",
        to: [adminEmail],
        subject,
        html,
      }),
    });

    const emailData = await emailResponse.json();
    console.log("Admin notification sent:", emailData);

    if (!emailResponse.ok) {
      throw new Error(emailData.message || "Failed to send email");
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending notification:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
