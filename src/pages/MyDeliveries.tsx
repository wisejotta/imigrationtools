import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Loader2, Package, Calendar, MapPin, MessageCircle, Truck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParcelStatusWorkflow from '@/components/ParcelStatusWorkflow';
import MessageThread from '@/components/MessageThread';

interface MatchedParcel {
  id: string;
  origin_airport: string;
  destination_airport: string;
  desired_date: string;
  item_description: string;
  item_category: string;
  weight_kg: number;
  status: string | null;
  user_id: string;
  picked_up_at: string | null;
  in_transit_at: string | null;
  delivered_at: string | null;
  traveler_capacity_id: string;
}

const MyDeliveries = () => {
  const { user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState<MatchedParcel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
      return;
    }
    if (user) {
      fetchMatchedParcels();
    }
  }, [user, authLoading, navigate]);

  const fetchMatchedParcels = async () => {
    if (!user) return;
    
    try {
      // First get user's capacity IDs
      const { data: capacities, error: capacityError } = await supabase
        .from('traveler_capacity')
        .select('id')
        .eq('user_id', user.id);

      if (capacityError) throw capacityError;

      if (!capacities || capacities.length === 0) {
        setParcels([]);
        setLoading(false);
        return;
      }

      const capacityIds = capacities.map(c => c.id);

      // Get parcels matched to user's capacity
      const { data, error } = await supabase
        .from('parcel_requests')
        .select('*')
        .in('traveler_capacity_id', capacityIds)
        .in('status', ['matched', 'in_transit', 'delivered'])
        .order('created_at', { ascending: false });

      if (error) throw error;
      setParcels((data as MatchedParcel[]) || []);
    } catch (error) {
      console.error('Error fetching matched parcels:', error);
      toast.error('Failed to load deliveries');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case 'matched':
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/30">Awaiting Pickup</Badge>;
      case 'in_transit':
        return <Badge variant="outline" className="bg-purple-500/10 text-purple-600 border-purple-500/30">In Transit</Badge>;
      case 'delivered':
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">Delivered</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8 pt-24">
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Truck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">My Deliveries</h1>
            <p className="text-muted-foreground">Parcels you're carrying for others</p>
          </div>
        </div>

        {parcels.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Truck className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No deliveries yet</h3>
              <p className="text-muted-foreground mb-4">
                When senders match with your capacity, their parcels will appear here
              </p>
              <Button asChild variant="outline">
                <Link to="/my-capacity">View My Capacity</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {parcels.map((parcel) => (
              <Card key={parcel.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{parcel.item_category}</Badge>
                      {getStatusBadge(parcel.status)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{parcel.origin_airport}</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="font-medium">{parcel.destination_airport}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {new Date(parcel.desired_date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <p className="font-medium">{parcel.item_description}</p>
                      <p className="text-sm text-muted-foreground">{parcel.weight_kg}kg</p>
                    </div>
                  </div>

                  {/* Status Workflow - Traveler can update */}
                  <ParcelStatusWorkflow
                    parcelId={parcel.id}
                    currentStatus={parcel.status}
                    pickedUpAt={parcel.picked_up_at}
                    inTransitAt={parcel.in_transit_at}
                    deliveredAt={parcel.delivered_at}
                    isTraveler={true}
                    onStatusUpdate={fetchMatchedParcels}
                  />

                  {/* Message Sender */}
                  <div className="mt-4 pt-4 border-t">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Message Sender
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md p-0">
                        <MessageThread
                          parcelRequestId={parcel.id}
                          recipientId={parcel.user_id}
                          recipientName="Sender"
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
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

export default MyDeliveries;
