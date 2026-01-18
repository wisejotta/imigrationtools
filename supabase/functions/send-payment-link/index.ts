import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface PaymentLinkRequest {
  senderName: string;
  senderEmail: string;
  travelerName: string;
  route: string;
  itemDescription: string;
  amount: string;
  currency: string;
  paymentLink: string;
}

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: PaymentLinkRequest = await req.json();
    
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY not configured');
    }

    console.log('Sending payment link email to:', data.senderEmail);

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3B82F6;">Payment Required for Your Parcel Delivery</h1>
        <p>Hi ${data.senderName},</p>
        <p>Great news! A traveler has been matched for your parcel delivery. Please complete the payment to confirm your booking.</p>
        
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Delivery Details</h3>
          <p><strong>Route:</strong> ${data.route}</p>
          <p><strong>Item:</strong> ${data.itemDescription}</p>
          <p><strong>Traveler:</strong> ${data.travelerName}</p>
        </div>
        
        <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #F59E0B;">
          <h3 style="margin-top: 0; color: #B45309;">Amount to Pay</h3>
          <p style="font-size: 28px; font-weight: bold; color: #B45309; margin: 0;">
            ${data.currency} ${data.amount}
          </p>
        </div>
        
        <a href="${data.paymentLink}" 
           style="display: inline-block; background: #10B981; color: white; padding: 16px 32px; text-decoration: none; border-radius: 8px; font-size: 18px; font-weight: bold; margin: 20px 0;">
          💳 Pay Now
        </a>
        
        <p style="margin-top: 20px;">
          <strong>Important:</strong> Your payment is held securely until the parcel is delivered. 
          Once delivery is confirmed, the traveler will receive the payment.
        </p>
        
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
        
        <p style="color: #6b7280; font-size: 14px;">
          <strong>What happens next?</strong>
        </p>
        <ol style="color: #6b7280; font-size: 14px;">
          <li>Complete the payment using the link above</li>
          <li>Arrange pickup with the traveler via our messaging system</li>
          <li>Track your parcel status in your dashboard</li>
          <li>Confirm delivery when your parcel arrives</li>
        </ol>
        
        <a href="${Deno.env.get('SUPABASE_URL')?.replace('.supabase.co', '.lovable.app')}/my-parcel-requests" 
           style="display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 20px;">
          View My Parcels
        </a>
        
        <p style="color: #9ca3af; font-size: 12px; margin-top: 40px;">
          This is an automated message from CarryMate. If you did not request this delivery, please contact support.
        </p>
      </div>
    `;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'CarryMate <onboarding@resend.dev>',
        to: [data.senderEmail],
        subject: `Payment Required: ${data.currency} ${data.amount} for ${data.route} delivery`,
        html: htmlContent,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('Resend API error:', errorText);
      throw new Error(`Failed to send email: ${errorText}`);
    }

    const result = await res.json();
    console.log('Payment link email sent successfully:', result);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error sending payment link email:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
