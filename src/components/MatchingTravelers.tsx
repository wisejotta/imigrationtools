import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Loader2, Plane, Calendar, Weight, MessageCircle, CreditCard } from "lucide-react";
import { format, parseISO, differenceInDays } from "date-fns";
import MessageThread from "./MessageThread";

interface TravelerCapacity {
  id: string;
  user_id: string;
  departure_airport: string;
  arrival_airport: string;
  departure_date: string;
  capacity_type: string;
  max_weight_kg: number | null;
  price_per_kg: number | null;
  airline: string;
  notes: string | null;
}

interface MatchingTravelersProps {
  originAirport: string;
  destinationAirport: string;
  desiredDate: string;
  parcelRequestId?: string;
  parcelWeight?: number;
  parcelDescription?: string;
  parcelCategory?: string;
  onSelect?: (capacity: TravelerCapacity) => void;
  onPaymentRequested?: () => void;
}

const MatchingTravelers = ({ 
  originAirport, 
  destinationAirport, 
  desiredDate,
  parcelRequestId,
  parcelWeight,
  parcelDescription,
  parcelCategory,
  onSelect,
  onPaymentRequested 
}: MatchingTravelersProps) => {
  const { user } = useAuth();
  const [travelers, setTravelers] = useState<TravelerCapacity[]>([]);
  const [loading, setLoading] = useState(true);
  const [openChatId, setOpenChatId] = useState<string | null>(null);
  const [bookingTravelerId, setBookingTravelerId] = useState<string | null>(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (originAirport && destinationAirport && desiredDate) {
      fetchMatchingTravelers();
    }
  }, [originAirport, destinationAirport, desiredDate]);

  const fetchMatchingTravelers = async () => {
    setLoading(true);
    try {
      // Find travelers with matching routes within ±7 days of desired date
      const desiredDateObj = parseISO(desiredDate);
      const minDate = new Date(desiredDateObj);
      minDate.setDate(minDate.getDate() - 7);
      const maxDate = new Date(desiredDateObj);
      maxDate.setDate(maxDate.getDate() + 7);

      // Use the public view to find matching travelers (respects RLS)
      const { data, error } = await supabase
        .from("traveler_capacity")
        .select("*")
        .eq("departure_airport", originAirport)
        .eq("arrival_airport", destinationAirport)
        .eq("is_active", true)
        .gte("departure_date", minDate.toISOString().split("T")[0])
        .lte("departure_date", maxDate.toISOString().split("T")[0])
        .order("departure_date", { ascending: true });

      if (error) throw error;
      
      // Filter out current user's own capacity
      const filteredData = (data || []).filter(t => t.user_id !== user?.id);
      setTravelers(filteredData);
    } catch (error: any) {
      console.error("Error fetching travelers:", error);
      toast({
        title: "Error",
        description: "Failed to find matching travelers",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculatePrice = (traveler: TravelerCapacity) => {
    if (traveler.price_per_kg && parcelWeight) {
      return Math.round(traveler.price_per_kg * parcelWeight * 100); // cents
    }
    // Default minimum price
    return 15000; // R150 in cents
  };

  const handleBookAndPay = async (traveler: TravelerCapacity) => {
    if (!user || !parcelRequestId) {
      toast({
        title: "Error",
        description: "Please sign in and create a parcel request first",
        variant: "destructive",
      });
      return;
    }

    setProcessingPayment(true);
    try {
      const amountCents = calculatePrice(traveler);

      // Get sender profile for notification
      const { data: senderProfile } = await supabase
        .from('profiles')
        .select('full_name, email')
        .eq('id', user.id)
        .single();

      // Get traveler profile for notification
      const { data: travelerProfile } = await supabase
        .from('profiles')
        .select('full_name, email')
        .eq('id', traveler.user_id)
        .single();

      // Create payment record
      const { error: paymentError } = await supabase
        .from('parcel_payments')
        .insert({
          parcel_request_id: parcelRequestId,
          sender_id: user.id,
          traveler_id: traveler.user_id,
          amount_cents: amountCents,
          currency: 'zar',
          status: 'pending',
        });

      if (paymentError) throw paymentError;

      // Update parcel request with traveler capacity
      const { error: updateError } = await supabase
        .from('parcel_requests')
        .update({ traveler_capacity_id: traveler.id })
        .eq('id', parcelRequestId);

      if (updateError) throw updateError;

      // Notify admin
      await supabase.functions.invoke('notify-parcel-payment', {
        body: {
          senderName: senderProfile?.full_name || 'Unknown Sender',
          senderEmail: senderProfile?.email || user.email,
          travelerName: travelerProfile?.full_name || 'Unknown Traveler',
          route: `${originAirport} → ${destinationAirport}`,
          itemDescription: parcelDescription || 'Parcel',
          itemCategory: parcelCategory || 'Other',
          weightKg: parcelWeight || 0,
          amount: (amountCents / 100).toFixed(2),
          currency: 'ZAR',
        }
      });

      toast({
        title: "Booking Request Sent!",
        description: "Admin will send you a payment link shortly. Check your email.",
      });

      setBookingTravelerId(null);
      onPaymentRequested?.();
    } catch (error: any) {
      console.error('Error creating payment:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to create booking request",
        variant: "destructive",
      });
    } finally {
      setProcessingPayment(false);
    }
  };

  const getCapacityTypeLabel = (type: string) => {
    switch (type) {
      case "two_suitcases": return "2 Suitcases";
      case "one_suitcase": return "1 Suitcase";
      case "parcels_only": return "Parcels Only";
      default: return type;
    }
  };

  const getDateDifference = (travelDate: string) => {
    const diff = differenceInDays(parseISO(travelDate), parseISO(desiredDate));
    if (diff === 0) return "Same day";
    if (diff > 0) return `${diff} day${diff > 1 ? "s" : ""} later`;
    return `${Math.abs(diff)} day${Math.abs(diff) > 1 ? "s" : ""} earlier`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!originAirport || !destinationAirport || !desiredDate) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          <Plane className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Enter route and date to find matching travelers</p>
        </CardContent>
      </Card>
    );
  }

  if (travelers.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          <Plane className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No travelers found for this route</p>
          <p className="text-sm mt-2">Try adjusting your dates or check back later</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">
          {travelers.length} Traveler{travelers.length !== 1 ? "s" : ""} Found
        </h3>
        <Badge variant="secondary">
          Within ±7 days
        </Badge>
      </div>

      {travelers.map((traveler) => (
        <Card key={traveler.id} className="hover:border-primary/50 transition-colors">
          <CardContent className="pt-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Plane className="w-4 h-4 text-primary" />
                  <span className="font-medium">{traveler.airline}</span>
                  <Badge variant="outline" className="ml-auto">
                    {getCapacityTypeLabel(traveler.capacity_type)}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{format(parseISO(traveler.departure_date), "MMM d, yyyy")}</span>
                    <Badge variant="secondary" className="text-xs">
                      {getDateDifference(traveler.departure_date)}
                    </Badge>
                  </div>

                  {traveler.max_weight_kg && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Weight className="w-4 h-4" />
                      <span>Up to {traveler.max_weight_kg}kg</span>
                    </div>
                  )}
                </div>

                {traveler.price_per_kg && (
                  <p className="text-sm mt-2">
                    <span className="text-muted-foreground">Price:</span>{" "}
                    <span className="font-medium">R{traveler.price_per_kg}/kg</span>
                    {parcelWeight && (
                      <span className="text-primary font-bold ml-2">
                        = R{(traveler.price_per_kg * parcelWeight).toFixed(0)} total
                      </span>
                    )}
                  </p>
                )}

                {traveler.notes && (
                  <p className="text-sm text-muted-foreground mt-2 italic">
                    "{traveler.notes}"
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                {onSelect && (
                  <Button 
                    size="sm" 
                    onClick={() => onSelect(traveler)}
                  >
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Select
                  </Button>
                )}

                {parcelRequestId && (
                  <>
                    <Dialog open={openChatId === traveler.id} onOpenChange={(open) => setOpenChatId(open ? traveler.id : null)}>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          Message
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md p-0">
                        <MessageThread
                          parcelRequestId={parcelRequestId}
                          recipientId={traveler.user_id}
                          recipientName={traveler.airline + " Traveler"}
                        />
                      </DialogContent>
                    </Dialog>

                    <Dialog open={bookingTravelerId === traveler.id} onOpenChange={(open) => setBookingTravelerId(open ? traveler.id : null)}>
                      <DialogTrigger asChild>
                        <Button size="sm">
                          <CreditCard className="w-4 h-4 mr-1" />
                          Book & Pay
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Confirm Booking</DialogTitle>
                          <DialogDescription>
                            You're about to request a booking with this traveler
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="bg-muted rounded-lg p-4">
                            <p className="font-medium">{traveler.airline}</p>
                            <p className="text-sm text-muted-foreground">
                              {originAirport} → {destinationAirport}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {format(parseISO(traveler.departure_date), "MMMM d, yyyy")}
                            </p>
                          </div>
                          <div className="bg-primary/10 rounded-lg p-4">
                            <p className="text-sm text-muted-foreground">Total Amount</p>
                            <p className="text-2xl font-bold text-primary">
                              R{(calculatePrice(traveler) / 100).toFixed(2)}
                            </p>
                            {parcelWeight && traveler.price_per_kg && (
                              <p className="text-xs text-muted-foreground">
                                {parcelWeight}kg × R{traveler.price_per_kg}/kg
                              </p>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            After submitting, you'll receive a payment link via email. Payment is held securely until delivery is confirmed.
                          </p>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setBookingTravelerId(null)}>
                            Cancel
                          </Button>
                          <Button onClick={() => handleBookAndPay(traveler)} disabled={processingPayment}>
                            {processingPayment && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            Request Booking
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MatchingTravelers;