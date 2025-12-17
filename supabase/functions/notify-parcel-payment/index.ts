import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface NotifyRequest {
  senderName: string;
  senderEmail: string;
  travelerName: string;
  route: string;
  itemDescription: string;
  itemCategory: string;
  weightKg: number;
  amount: string;
  currency: string;
}

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: NotifyRequest = await req.json();
    
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    const ADMIN_EMAIL = Deno.env.get('ADMIN_EMAIL');
    
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY not configured');
    }
    
    if (!ADMIN_EMAIL) {
      throw new Error('ADMIN_EMAIL not configured');
    }

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #F59E0B;">New Parcel Payment Request</h1>
        <p>A new parcel delivery payment request has been submitted and requires your attention.</p>
        
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Sender Details</h3>
          <p><strong>Name:</strong> ${data.senderName}</p>
          <p><strong>Email:</strong> ${data.senderEmail}</p>
        </div>
        
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Traveler</h3>
          <p><strong>Name:</strong> ${data.travelerName}</p>
        </div>
        
        <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Parcel Details</h3>
          <p><strong>Route:</strong> ${data.route}</p>
          <p><strong>Category:</strong> ${data.itemCategory}</p>
          <p><strong>Description:</strong> ${data.itemDescription}</p>
          <p><strong>Weight:</strong> ${data.weightKg}kg</p>
        </div>
        
        <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #F59E0B;">
          <h3 style="margin-top: 0; color: #B45309;">Amount to Collect</h3>
          <p style="font-size: 24px; font-weight: bold; color: #B45309; margin: 0;">
            ${data.currency} ${data.amount}
          </p>
        </div>
        
        <p><strong>Action Required:</strong></p>
        <ol>
          <li>Create a Yoco payment link for ${data.currency} ${data.amount}</li>
          <li>Send the payment link to the sender at ${data.senderEmail}</li>
          <li>Once paid, confirm the payment in the admin dashboard</li>
        </ol>
        
        <a href="${Deno.env.get('SUPABASE_URL')?.replace('.supabase.co', '.lovable.app')}/admin/parcel-payments" 
           style="display: inline-block; background: #F59E0B; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 20px;">
          Open Admin Dashboard
        </a>
        
        <p style="color: #6b7280; font-size: 12px; margin-top: 40px;">
          This is an automated notification from CarryMate.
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
        to: [ADMIN_EMAIL],
        subject: `New Parcel Payment Request - ${data.currency} ${data.amount}`,
        html: htmlContent,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('Resend API error:', errorText);
      throw new Error(`Failed to send email: ${errorText}`);
    }

    const result = await res.json();
    console.log('Admin notification sent successfully:', result);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error sending admin notification:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});