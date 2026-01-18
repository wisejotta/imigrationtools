import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Loader2, Check, X, ExternalLink, RefreshCw, Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface ParcelPayment {
  id: string;
  parcel_request_id: string;
  sender_id: string;
  traveler_id: string;
  amount_cents: number;
  currency: string;
  status: string;
  payment_link: string | null;
  paid_at: string | null;
  released_at: string | null;
  created_at: string;
  parcel_request?: {
    origin_airport: string;
    destination_airport: string;
    item_description: string;
    item_category: string;
    weight_kg: number;
  };
  sender_profile?: {
    full_name: string | null;
    email: string;
  };
  traveler_profile?: {
    full_name: string | null;
    email: string;
  };
}

const AdminParcelPayments = () => {
  const { user } = useAuth();
  const [payments, setPayments] = useState<ParcelPayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [paymentLinks, setPaymentLinks] = useState<Record<string, string>>({});
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('parcel_payments')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Fetch related data for each payment
      const paymentsWithDetails = await Promise.all(
        (data || []).map(async (payment) => {
          // Get parcel request details
          const { data: parcelData } = await supabase
            .from('parcel_requests')
            .select('origin_airport, destination_airport, item_description, item_category, weight_kg')
            .eq('id', payment.parcel_request_id)
            .single();

          // Get sender profile
          const { data: senderData } = await supabase
            .from('profiles')
            .select('full_name, email')
            .eq('id', payment.sender_id)
            .single();

          // Get traveler profile
          const { data: travelerData } = await supabase
            .from('profiles')
            .select('full_name, email')
            .eq('id', payment.traveler_id)
            .single();

          return {
            ...payment,
            parcel_request: parcelData || undefined,
            sender_profile: senderData || undefined,
            traveler_profile: travelerData || undefined,
          };
        })
      );

      setPayments(paymentsWithDetails);
    } catch (error) {
      console.error('Error fetching payments:', error);
      toast.error('Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  const updatePaymentLink = async (paymentId: string, payment: ParcelPayment) => {
    const link = paymentLinks[paymentId];
    if (!link) {
      toast.error('Please enter a payment link');
      return;
    }

    setProcessingId(paymentId);
    try {
      const { error } = await supabase
        .from('parcel_payments')
        .update({ payment_link: link })
        .eq('id', paymentId);

      if (error) throw error;

      // Send email to sender with payment link
      if (payment.sender_profile?.email) {
        await supabase.functions.invoke('send-payment-link', {
          body: {
            senderName: payment.sender_profile.full_name || 'Customer',
            senderEmail: payment.sender_profile.email,
            travelerName: payment.traveler_profile?.full_name || 'Traveler',
            route: payment.parcel_request 
              ? `${payment.parcel_request.origin_airport} → ${payment.parcel_request.destination_airport}`
              : 'N/A',
            itemDescription: payment.parcel_request?.item_description || 'Parcel',
            amount: (payment.amount_cents / 100).toFixed(2),
            currency: payment.currency.toUpperCase(),
            paymentLink: link,
          }
        });
        toast.success('Payment link saved and sender notified via email!');
      } else {
        toast.success('Payment link saved (no email sent - sender email not found)');
      }
      
      fetchPayments();
    } catch (error) {
      console.error('Error updating payment link:', error);
      toast.error('Failed to save payment link');
    } finally {
      setProcessingId(null);
    }
  };

  const confirmPayment = async (payment: ParcelPayment) => {
    setProcessingId(payment.id);
    try {
      // Update payment status
      const { error: updateError } = await supabase
        .from('parcel_payments')
        .update({ 
          status: 'paid',
          paid_at: new Date().toISOString()
        })
        .eq('id', payment.id);

      if (updateError) throw updateError;

      // Update parcel request status to matched if not already
      await supabase
        .from('parcel_requests')
        .update({ status: 'matched' })
        .eq('id', payment.parcel_request_id)
        .eq('status', 'pending');

      // Send confirmation email to sender
      if (payment.sender_profile?.email) {
        await supabase.functions.invoke('send-parcel-payment-confirmation', {
          body: {
            senderName: payment.sender_profile.full_name || 'Customer',
            senderEmail: payment.sender_profile.email,
            route: payment.parcel_request 
              ? `${payment.parcel_request.origin_airport} → ${payment.parcel_request.destination_airport}`
              : 'N/A',
            itemDescription: payment.parcel_request?.item_description || 'Parcel',
            amount: (payment.amount_cents / 100).toFixed(2),
            currency: payment.currency.toUpperCase(),
          }
        });
      }

      toast.success('Payment confirmed and sender notified');
      fetchPayments();
    } catch (error) {
      console.error('Error confirming payment:', error);
      toast.error('Failed to confirm payment');
    } finally {
      setProcessingId(null);
    }
  };

  const releasePaymentToTraveler = async (payment: ParcelPayment) => {
    setProcessingId(payment.id);
    try {
      const { error } = await supabase
        .from('parcel_payments')
        .update({ 
          status: 'released',
          released_at: new Date().toISOString()
        })
        .eq('id', payment.id);

      if (error) throw error;

      // Notify traveler of payment release
      if (payment.traveler_profile?.email) {
        await supabase.functions.invoke('send-parcel-payment-confirmation', {
          body: {
            senderName: payment.traveler_profile.full_name || 'Traveler',
            senderEmail: payment.traveler_profile.email,
            route: payment.parcel_request 
              ? `${payment.parcel_request.origin_airport} → ${payment.parcel_request.destination_airport}`
              : 'N/A',
            itemDescription: `Payment released for: ${payment.parcel_request?.item_description || 'Parcel'}`,
            amount: (payment.amount_cents / 100).toFixed(2),
            currency: payment.currency.toUpperCase(),
            isRelease: true,
          }
        });
      }

      toast.success('Payment released to traveler');
      fetchPayments();
    } catch (error) {
      console.error('Error releasing payment:', error);
      toast.error('Failed to release payment');
    } finally {
      setProcessingId(null);
    }
  };

  const cancelPayment = async (paymentId: string) => {
    try {
      const { error } = await supabase
        .from('parcel_payments')
        .update({ status: 'cancelled' })
        .eq('id', paymentId);

      if (error) throw error;
      
      toast.success('Payment cancelled');
      fetchPayments();
    } catch (error) {
      console.error('Error cancelling payment:', error);
      toast.error('Failed to cancel payment');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/30">Pending</Badge>;
      case 'paid':
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/30">Paid (Held)</Badge>;
      case 'released':
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">Released</Badge>;
      case 'cancelled':
        return <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-500/30">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Parcel Payments</h1>
              <p className="text-muted-foreground">Manage parcel delivery payments</p>
            </div>
          </div>
          <Button onClick={fetchPayments} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : payments.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No parcel payments yet
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {payments.map((payment) => (
              <Card key={payment.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">
                      {payment.parcel_request?.item_category || 'Parcel'} - {payment.parcel_request?.item_description?.substring(0, 30)}...
                    </CardTitle>
                    {getStatusBadge(payment.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Sender</p>
                      <p className="font-medium">{payment.sender_profile?.full_name || 'Unknown'}</p>
                      <p className="text-sm text-muted-foreground">{payment.sender_profile?.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Traveler</p>
                      <p className="font-medium">{payment.traveler_profile?.full_name || 'Unknown'}</p>
                      <p className="text-sm text-muted-foreground">{payment.traveler_profile?.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Route</p>
                      <p className="font-medium">
                        {payment.parcel_request?.origin_airport} → {payment.parcel_request?.destination_airport}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {payment.parcel_request?.weight_kg}kg
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Amount</p>
                      <p className="font-bold text-primary text-lg">
                        {payment.currency.toUpperCase()} {(payment.amount_cents / 100).toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Created: {new Date(payment.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {payment.status === 'pending' && (
                    <div className="space-y-3 pt-4 border-t">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Paste Yoco payment link..."
                          value={paymentLinks[payment.id] || payment.payment_link || ''}
                          onChange={(e) => setPaymentLinks({ ...paymentLinks, [payment.id]: e.target.value })}
                          className="flex-1"
                        />
                        <Button 
                          variant="outline" 
                          onClick={() => updatePaymentLink(payment.id, payment)}
                          disabled={processingId === payment.id}
                        >
                          {processingId === payment.id ? (
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          ) : null}
                          Save & Email Sender
                        </Button>
                      </div>
                      
                      {payment.payment_link && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Payment link:</span>
                          <a 
                            href={payment.payment_link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary hover:underline flex items-center gap-1"
                          >
                            Open <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button 
                          onClick={() => confirmPayment(payment)}
                          disabled={processingId === payment.id}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {processingId === payment.id ? (
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          ) : (
                            <Check className="h-4 w-4 mr-2" />
                          )}
                          Confirm Payment
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => cancelPayment(payment.id)}
                          className="text-red-600 hover:bg-red-50"
                        >
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {payment.status === 'paid' && (
                    <div className="space-y-3 pt-4 border-t">
                      <p className="text-sm text-blue-600">
                        ✅ Paid on {new Date(payment.paid_at!).toLocaleString()} - Payment held in escrow
                      </p>
                      <Button 
                        onClick={() => releasePaymentToTraveler(payment)}
                        disabled={processingId === payment.id}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {processingId === payment.id ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        ) : (
                          <Check className="h-4 w-4 mr-2" />
                        )}
                        Release to Traveler
                      </Button>
                    </div>
                  )}

                  {payment.status === 'released' && (
                    <p className="text-sm text-green-600 pt-4 border-t">
                      ✅ Released to traveler on {new Date(payment.released_at!).toLocaleString()}
                    </p>
                  )}

                  {payment.status === 'cancelled' && (
                    <p className="text-sm text-red-600 pt-4 border-t">
                      ❌ Payment cancelled
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default AdminParcelPayments;