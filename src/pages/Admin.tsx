import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Loader2, Check, X, ExternalLink, RefreshCw } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface BookingRequest {
  id: string;
  booking_reference: string;
  passenger_name: string;
  passenger_email: string;
  departure_airport: string;
  arrival_airport: string;
  departure_date: string;
  airline: string;
  flight_number: string;
  transit_airports: string[] | null;
  status: 'pending' | 'paid' | 'cancelled';
  payment_link: string | null;
  created_at: string;
  paid_at: string | null;
}

const Admin = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [paymentLinks, setPaymentLinks] = useState<Record<string, string>>({});
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('booking_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const updatePaymentLink = async (bookingId: string) => {
    const link = paymentLinks[bookingId];
    if (!link) {
      toast.error('Please enter a payment link');
      return;
    }

    try {
      const { error } = await supabase
        .from('booking_requests')
        .update({ payment_link: link })
        .eq('id', bookingId);

      if (error) throw error;
      
      toast.success('Payment link saved');
      fetchBookings();
    } catch (error) {
      console.error('Error updating payment link:', error);
      toast.error('Failed to save payment link');
    }
  };

  const confirmPayment = async (booking: BookingRequest) => {
    setProcessingId(booking.id);
    try {
      // Update booking status
      const { error: updateError } = await supabase
        .from('booking_requests')
        .update({ 
          status: 'paid',
          paid_at: new Date().toISOString()
        })
        .eq('id', booking.id);

      if (updateError) throw updateError;

      // Calculate leg count from transit airports
      const legCount = (booking.transit_airports?.length || 0) + 1;

      // Send confirmation email to customer
      const { error: emailError } = await supabase.functions.invoke('send-booking-confirmation', {
        body: {
          passengerName: booking.passenger_name,
          passengerEmail: booking.passenger_email,
          bookingReference: booking.booking_reference,
          route: `${booking.departure_airport} → ${booking.arrival_airport}`,
          departureDate: booking.departure_date,
          downloadUrl: `${window.location.origin}/my-bookings`,
          legCount
        }
      });

      if (emailError) {
        console.error('Failed to send email:', emailError);
        toast.warning('Payment confirmed but email notification failed');
      } else {
        toast.success('Payment confirmed and customer notified');
      }

      fetchBookings();
    } catch (error) {
      console.error('Error confirming payment:', error);
      toast.error('Failed to confirm payment');
    } finally {
      setProcessingId(null);
    }
  };

  const cancelBooking = async (bookingId: string) => {
    try {
      const { error } = await supabase
        .from('booking_requests')
        .update({ status: 'cancelled' })
        .eq('id', bookingId);

      if (error) throw error;
      
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (error) {
      console.error('Error cancelling booking:', error);
      toast.error('Failed to cancel booking');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/30">Pending</Badge>;
      case 'paid':
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">Paid</Badge>;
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
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button onClick={fetchBookings} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : bookings.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No booking requests yet
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{booking.booking_reference}</CardTitle>
                    {getStatusBadge(booking.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Passenger</p>
                      <p className="font-medium">{booking.passenger_name}</p>
                      <p className="text-sm text-muted-foreground">{booking.passenger_email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Route</p>
                      <p className="font-medium">{booking.departure_airport} → {booking.arrival_airport}</p>
                      <p className="text-sm text-muted-foreground">{booking.airline} {booking.flight_number}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{new Date(booking.departure_date).toLocaleDateString()}</p>
                      <p className="text-sm text-muted-foreground">
                        Requested: {new Date(booking.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Amount to Charge</p>
                      <p className="font-bold text-primary text-lg">
                        R{230 + (booking.transit_airports?.length || 0) * 75}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(booking.transit_airports?.length || 0) + 1} leg(s)
                      </p>
                    </div>
                  </div>

                  {booking.status === 'pending' && (
                    <div className="space-y-3 pt-4 border-t">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Paste Yoco payment link..."
                          value={paymentLinks[booking.id] || booking.payment_link || ''}
                          onChange={(e) => setPaymentLinks({ ...paymentLinks, [booking.id]: e.target.value })}
                          className="flex-1"
                        />
                        <Button variant="outline" onClick={() => updatePaymentLink(booking.id)}>
                          Save Link
                        </Button>
                      </div>
                      
                      {booking.payment_link && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Payment link:</span>
                          <a 
                            href={booking.payment_link} 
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
                          onClick={() => confirmPayment(booking)}
                          disabled={processingId === booking.id}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {processingId === booking.id ? (
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          ) : (
                            <Check className="h-4 w-4 mr-2" />
                          )}
                          Confirm Payment
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => cancelBooking(booking.id)}
                          className="text-red-600 hover:bg-red-50"
                        >
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {booking.status === 'paid' && booking.paid_at && (
                    <p className="text-sm text-green-600 pt-4 border-t">
                      ✅ Paid on {new Date(booking.paid_at).toLocaleString()}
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

export default Admin;
