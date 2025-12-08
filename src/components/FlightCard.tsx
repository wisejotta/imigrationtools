import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plane, Calendar, Luggage, MapPin, User } from "lucide-react";

interface FlightCardProps {
  id: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  date: string;
  availableSuitcases: number;
  acceptsParcels: boolean;
  price: number;
  travelerName: string;
  travelerRating: number;
  pickupOptions: string[];
}

const FlightCard = ({
  from,
  fromCode,
  to,
  toCode,
  date,
  availableSuitcases,
  acceptsParcels,
  price,
  travelerName,
  travelerRating,
  pickupOptions,
}: FlightCardProps) => {
  return (
    <Card variant="elevated" className="overflow-hidden">
      <CardContent className="p-0">
        {/* Route Header */}
        <div className="bg-gradient-hero p-6 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{fromCode}</p>
                <p className="text-sm text-primary-foreground/70">{from}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-0.5 bg-primary-foreground/30" />
                <Plane className="w-5 h-5 rotate-90" />
                <div className="w-12 h-0.5 bg-primary-foreground/30" />
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{toCode}</p>
                <p className="text-sm text-primary-foreground/70">{to}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-primary-foreground/70">From</p>
              <p className="text-2xl font-bold">${price}</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-4">
          {/* Date & Availability */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Luggage className="w-4 h-4" />
              <span>{availableSuitcases} suitcase{availableSuitcases > 1 ? 's' : ''} available</span>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            {acceptsParcels && (
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                Accepts Parcels
              </Badge>
            )}
            {pickupOptions.map((option) => (
              <Badge key={option} variant="outline">
                <MapPin className="w-3 h-3 mr-1" />
                {option}
              </Badge>
            ))}
          </div>

          {/* Traveler Info */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <User className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium">{travelerName}</p>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-accent">★ {travelerRating}</span>
                  <span className="text-sm text-muted-foreground">verified</span>
                </div>
              </div>
            </div>
            <Button>Book Now</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FlightCard;
