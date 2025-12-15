import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, Plane, Calendar, Weight, MessageCircle } from "lucide-react";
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
  onSelect?: (capacity: TravelerCapacity) => void;
}

const MatchingTravelers = ({ 
  originAirport, 
  destinationAirport, 
  desiredDate,
  parcelRequestId,
  onSelect 
}: MatchingTravelersProps) => {
  const [travelers, setTravelers] = useState<TravelerCapacity[]>([]);
  const [loading, setLoading] = useState(true);
  const [openChatId, setOpenChatId] = useState<string | null>(null);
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
      setTravelers(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to find matching travelers",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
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
                  </p>
                )}

                {traveler.notes && (
                  <p className="text-sm text-muted-foreground mt-2 italic">
                    "{traveler.notes}"
                  </p>
                )}
              </div>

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
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MatchingTravelers;
