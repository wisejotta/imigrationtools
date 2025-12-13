import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, Download, Clock, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { generateBookingPDF } from '@/lib/pdfGenerator';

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
  booking_data: any;
  status: 'pending' | 'paid' | 'cancelled';
  created_at: string;
  paid_at: string | null;
}

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('booking_requests')
        .select('*')
        .eq('user_id', user?.id)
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

  const handleDownload = (booking: BookingRequest) => {
    if (booking.status !== 'paid') {
      toast.error('Payment required to download');
      return;
    }

    try {
      const bookingData = booking.booking_data;
      const passengerInfo = {
        fullName: booking.passenger_name,
        passportNumber: bookingData.passportNumber || '',
        nationality: bookingData.nationality || '',
      };
      const flightLegs = bookingData.flightLegs || [];
      const doc = generateBookingPDF(passengerInfo, flightLegs, booking.booking_reference, true);
      doc.save(`booking-${booking.booking_reference}.pdf`);
      toast.success('PDF downloaded successfully');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'paid':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/30">Awaiting Payment</Badge>;
      case 'paid':
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">Paid - Ready</Badge>;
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
        <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : bookings.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">You haven't made any booking requests yet</p>
              <Button asChild>
                <a href="/dummy-booking">Create a Booking</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(booking.status)}
                      <CardTitle className="text-lg">{booking.booking_reference}</CardTitle>
                    </div>
                    {getStatusBadge(booking.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Route</p>
                      <p className="font-medium">{booking.departure_airport} → {booking.arrival_airport}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Flight</p>
                      <p className="font-medium">{booking.airline} {booking.flight_number}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{new Date(booking.departure_date).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {booking.status === 'pending' && (
                    <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        Your booking request has been received. You will receive a payment link shortly via email.
                        Once payment is confirmed, you can download your booking document.
                      </p>
                    </div>
                  )}

                  {booking.status === 'paid' && (
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-green-600">
                        ✅ Payment confirmed on {booking.paid_at ? new Date(booking.paid_at).toLocaleDateString() : 'N/A'}
                      </p>
                      <Button onClick={() => handleDownload(booking)}>
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  )}

                  {booking.status === 'cancelled' && (
                    <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <p className="text-sm text-red-800 dark:text-red-200">
                        This booking has been cancelled.
                      </p>
                    </div>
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

export default MyBookings;
