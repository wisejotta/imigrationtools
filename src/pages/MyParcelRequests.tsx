import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Loader2, Plus, Package, Trash2, Calendar, MapPin, Home, Plane } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface ParcelRequest {
  id: string;
  origin_airport: string;
  destination_airport: string;
  desired_date: string;
  item_description: string;
  item_category: string;
  weight_kg: number;
  dimensions: string | null;
  pickup_location: string;
  delivery_location: string;
  pickup_address: string | null;
  delivery_address: string | null;
  offered_price: number | null;
  status: 'pending' | 'matched' | 'in_transit' | 'delivered' | 'cancelled';
  notes: string | null;
  created_at: string;
}

const MyParcelRequests = () => {
  const { user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState<ParcelRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
      return;
    }
    if (user) {
      fetchRequests();
    }
  }, [user, authLoading, navigate]);

  const fetchRequests = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('parcel_requests')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error('Failed to load your requests');
    } finally {
      setLoading(false);
    }
  };

  const cancelRequest = async (id: string) => {
    try {
      const { error } = await supabase
        .from('parcel_requests')
        .update({ status: 'cancelled' })
        .eq('id', id);

      if (error) throw error;
      
      toast.success('Request cancelled');
      fetchRequests();
    } catch (error) {
      console.error('Error cancelling request:', error);
      toast.error('Failed to cancel request');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/30">Pending</Badge>;
      case 'matched':
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/30">Matched</Badge>;
      case 'in_transit':
        return <Badge variant="outline" className="bg-purple-500/10 text-purple-600 border-purple-500/30">In Transit</Badge>;
      case 'delivered':
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">Delivered</Badge>;
      case 'cancelled':
        return <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-500/30">Cancelled</Badge>;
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
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">My Parcel Requests</h1>
              <p className="text-muted-foreground">Track your delivery requests</p>
            </div>
          </div>
          <Button asChild>
            <Link to="/send-parcel-request">
              <Plus className="w-4 h-4 mr-2" />
              New Request
            </Link>
          </Button>
        </div>

        {requests.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No parcel requests yet</h3>
              <p className="text-muted-foreground mb-4">
                Send your first parcel with a trusted traveler
              </p>
              <Button asChild>
                <Link to="/send-parcel-request">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Request
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <Card key={request.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{request.item_category}</Badge>
                      {getStatusBadge(request.status)}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(request.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{request.origin_airport}</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="font-medium">{request.destination_airport}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {new Date(request.desired_date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <p className="font-medium line-clamp-1">{request.item_description}</p>
                      <p className="text-sm text-muted-foreground">
                        {request.weight_kg}kg {request.dimensions && `• ${request.dimensions}`}
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          {request.pickup_location === 'home' ? <Home className="w-3 h-3" /> : <Plane className="w-3 h-3" />}
                          Pickup: {request.pickup_location}
                        </span>
                        <span className="flex items-center gap-1">
                          {request.delivery_location === 'home' ? <Home className="w-3 h-3" /> : <Plane className="w-3 h-3" />}
                          Delivery: {request.delivery_location}
                        </span>
                      </div>
                      {request.offered_price && (
                        <p className="text-lg font-bold text-primary">R{request.offered_price}</p>
                      )}
                    </div>
                  </div>

                  {request.status === 'pending' && (
                    <div className="mt-4 pt-4 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:bg-red-50"
                        onClick={() => cancelRequest(request.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Cancel Request
                      </Button>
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

export default MyParcelRequests;
