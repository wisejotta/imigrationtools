import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Loader2, Plus, Package, Trash2, Calendar, MapPin, Home, Plane, MessageCircle, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParcelStatusWorkflow from '@/components/ParcelStatusWorkflow';
import ReviewForm from '@/components/ReviewForm';
import MessageThread from '@/components/MessageThread';
import MatchingTravelers from '@/components/MatchingTravelers';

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
  picked_up_at: string | null;
  in_transit_at: string | null;
  delivered_at: string | null;
  traveler_capacity_id: string | null;
}

interface TravelerInfo {
  user_id: string;
}

const MyParcelRequests = () => {
  const { user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState<ParcelRequest[]>([]);
  const [travelerInfo, setTravelerInfo] = useState<Record<string, TravelerInfo>>({});
  const [loading, setLoading] = useState(true);
  const [reviewedParcels, setReviewedParcels] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
      return;
    }
    if (user) {
      fetchRequests();
      fetchReviewedParcels();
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
      setRequests((data as ParcelRequest[]) || []);

      // Fetch traveler info for matched parcels
      const matchedParcels = data?.filter(p => p.traveler_capacity_id) || [];
      if (matchedParcels.length > 0) {
        const capacityIds = matchedParcels.map(p => p.traveler_capacity_id!);
        const { data: capacities } = await supabase
          .from('traveler_capacity')
          .select('id, user_id')
          .in('id', capacityIds);

        const infoMap: Record<string, TravelerInfo> = {};
        capacities?.forEach(c => {
          infoMap[c.id] = { user_id: c.user_id };
        });
        setTravelerInfo(infoMap);
      }
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error('Failed to load your requests');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviewedParcels = async () => {
    if (!user) return;
    
    try {
      const { data } = await supabase
        .from('reviews')
        .select('parcel_request_id')
        .eq('reviewer_id', user.id);

      setReviewedParcels(new Set(data?.map(r => r.parcel_request_id) || []));
    } catch (error) {
      console.error('Error fetching reviews:', error);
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
            {requests.map((request) => {
              const traveler = request.traveler_capacity_id 
                ? travelerInfo[request.traveler_capacity_id] 
                : null;
              const canReview = request.status === 'delivered' && traveler && !reviewedParcels.has(request.id);

              return (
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

                    {/* Status Workflow for matched/in_transit/delivered */}
                    {['matched', 'in_transit', 'delivered'].includes(request.status) && (
                      <div className="mt-4 pt-4 border-t">
                        <ParcelStatusWorkflow
                          parcelId={request.id}
                          currentStatus={request.status}
                          pickedUpAt={request.picked_up_at}
                          inTransitAt={request.in_transit_at}
                          deliveredAt={request.delivered_at}
                          isTraveler={false}
                          onStatusUpdate={fetchRequests}
                        />
                      </div>
                    )}

                    {/* Find Travelers for pending requests */}
                    {request.status === 'pending' && !request.traveler_capacity_id && (
                      <div className="mt-4 pt-4 border-t">
                        <h4 className="font-medium mb-3">Find a Traveler</h4>
                        <MatchingTravelers
                          originAirport={request.origin_airport}
                          destinationAirport={request.destination_airport}
                          desiredDate={request.desired_date}
                          parcelRequestId={request.id}
                          parcelWeight={request.weight_kg}
                          parcelDescription={request.item_description}
                          parcelCategory={request.item_category}
                          onPaymentRequested={fetchRequests}
                        />
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-4 pt-4 border-t flex gap-2 flex-wrap">
                      {request.status === 'pending' && !request.traveler_capacity_id && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:bg-red-50"
                          onClick={() => cancelRequest(request.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Cancel Request
                        </Button>
                      )}

                      {/* Message Traveler */}
                      {traveler && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Message Traveler
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md p-0">
                            <MessageThread
                              parcelRequestId={request.id}
                              recipientId={traveler.user_id}
                              recipientName="Traveler"
                            />
                          </DialogContent>
                        </Dialog>
                      )}

                      {/* Review */}
                      {canReview && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Star className="w-4 h-4 mr-2" />
                              Leave Review
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <ReviewForm
                              parcelRequestId={request.id}
                              visitorUserId={traveler.user_id}
                              onReviewSubmitted={() => {
                                fetchReviewedParcels();
                                toast.success("Thank you for your review!");
                              }}
                            />
                          </DialogContent>
                        </Dialog>
                      )}

                      {reviewedParcels.has(request.id) && (
                        <Badge variant="outline" className="bg-green-500/10 text-green-600">
                          <Star className="w-3 h-3 mr-1" />
                          Reviewed
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyParcelRequests;
