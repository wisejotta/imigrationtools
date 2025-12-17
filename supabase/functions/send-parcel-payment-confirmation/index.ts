import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ConfirmationRequest {
  senderName: string;
  senderEmail: string;
  route: string;
  itemDescription: string;
  amount: string;
  currency: string;
  isRelease?: boolean;
}

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { senderName, senderEmail, route, itemDescription, amount, currency, isRelease }: ConfirmationRequest = await req.json();
    
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY not configured');
    }

    const subject = isRelease 
      ? `Payment Released - ${currency} ${amount}` 
      : `Payment Confirmed - Your Parcel Delivery`;

    const htmlContent = isRelease ? `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #10B981;">Payment Released!</h1>
        <p>Hi ${senderName},</p>
        <p>Great news! Your payment has been released for the completed delivery.</p>
        
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Payment Details</h3>
          <p><strong>Amount:</strong> ${currency} ${amount}</p>
          <p><strong>Route:</strong> ${route}</p>
          <p><strong>Item:</strong> ${itemDescription}</p>
        </div>
        
        <p>Thank you for using CarryMate!</p>
        
        <p style="color: #6b7280; font-size: 12px; margin-top: 40px;">
          This is an automated message from CarryMate.
        </p>
      </div>
    ` : `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3B82F6;">Payment Confirmed!</h1>
        <p>Hi ${senderName},</p>
        <p>Your payment has been confirmed. Your parcel is now ready to be picked up by the traveler.</p>
        
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Delivery Details</h3>
          <p><strong>Amount Paid:</strong> ${currency} ${amount}</p>
          <p><strong>Route:</strong> ${route}</p>
          <p><strong>Item:</strong> ${itemDescription}</p>
        </div>
        
        <p>The payment is held securely until the delivery is confirmed. You can track your parcel status in your dashboard.</p>
        
        <a href="${Deno.env.get('SUPABASE_URL')?.replace('.supabase.co', '.lovable.app')}/my-parcel-requests" 
           style="display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 20px;">
          Track Your Parcel
        </a>
        
        <p style="color: #6b7280; font-size: 12px; margin-top: 40px;">
          This is an automated message from CarryMate.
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
        to: [senderEmail],
        subject,
        html: htmlContent,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('Resend API error:', errorText);
      throw new Error(`Failed to send email: ${errorText}`);
    }

    const data = await res.json();
    console.log('Email sent successfully:', data);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error sending confirmation email:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});