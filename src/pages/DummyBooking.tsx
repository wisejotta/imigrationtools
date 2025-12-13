import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plane, Plus, Trash2, Eye, CreditCard, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import BookingPreview from "@/components/BookingPreview";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { 
  searchAirports, 
  searchAirlines, 
  popularTransitHubs,
  getAirlinesForRoute,
  suggestTransitAirports,
  extractAirportCode,
  Airport,
  Airline 
} from "@/data/flightData";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface FlightLeg {
  id: string;
  from: string;
  to: string;
  date: string;
  airline: string;
}

interface PassengerInfo {
  fullName: string;
  passportNumber: string;
  nationality: string;
}

const DummyBooking = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [passengerInfo, setPassengerInfo] = useState<PassengerInfo>({
    fullName: "",
    passportNumber: "",
    nationality: "",
  });

  const [flightLegs, setFlightLegs] = useState<FlightLeg[]>([
    { id: "1", from: "", to: "", date: "", airline: "" },
  ]);

  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  // Popover states for autocomplete
  const [openPopovers, setOpenPopovers] = useState<Record<string, boolean>>({});

  const addFlightLeg = () => {
    if (flightLegs.length >= 4) {
      toast.error("Maximum 4 flight legs allowed");
      return;
    }
    // Auto-fill 'from' with previous leg's destination
    const lastLeg = flightLegs[flightLegs.length - 1];
    const newFrom = lastLeg.to || "";
    const newDate = lastLeg.date || "";
    
    setFlightLegs([
      ...flightLegs,
      { id: Date.now().toString(), from: newFrom, to: "", date: newDate, airline: "" },
    ]);
    
    if (newFrom) {
      toast.success(`Connecting flight from ${newFrom.split('(')[0].trim()}`);
    }
  };

  const removeFlightLeg = (id: string) => {
    if (flightLegs.length === 1) {
      toast.error("At least one flight leg is required");
      return;
    }
    setFlightLegs(flightLegs.filter((leg) => leg.id !== id));
  };

  const updateFlightLeg = useCallback((id: string, field: keyof FlightLeg, value: string) => {
    setFlightLegs(prev =>
      prev.map((leg) =>
        leg.id === id ? { ...leg, [field]: value } : leg
      )
    );
  }, []);

  const formatAirportDisplay = (airport: Airport) => 
    `${airport.city} (${airport.code})`;

  const formatAirlineDisplay = (airline: Airline) => airline.name;

  // Get suggested airlines for a specific leg based on route
  const getSuggestedAirlines = (leg: FlightLeg): Airline[] => {
    if (!leg.from || !leg.to) return [];
    const fromCode = extractAirportCode(leg.from);
    const toCode = extractAirportCode(leg.to);
    return getAirlinesForRoute(fromCode, toCode);
  };

  // Get suggested transit airports based on origin and final destination
  const getSuggestedTransits = (): Airport[] => {
    const firstLeg = flightLegs[0];
    const lastLeg = flightLegs[flightLegs.length - 1];
    if (!firstLeg.from || !lastLeg.to) return popularTransitHubs.slice(0, 4);
    
    const fromCode = extractAirportCode(firstLeg.from);
    const toCode = extractAirportCode(lastLeg.to);
    return suggestTransitAirports(fromCode, toCode);
  };

  const isFormValid = () => {
    if (!passengerInfo.fullName || !passengerInfo.passportNumber || !passengerInfo.nationality) {
      return false;
    }
    return flightLegs.every(
      (leg) => leg.from && leg.to && leg.date && leg.airline
    );
  };

  const handlePreview = () => {
    if (!isFormValid()) {
      toast.error("Please fill in all required fields");
      return;
    }
    // Generate booking reference
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let ref = "";
    for (let i = 0; i < 6; i++) {
      ref += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setBookingRef(ref);
    setShowPreview(true);
  };

  const handleSubmitBooking = async () => {
    if (!user) {
      toast.error("Please sign in to submit a booking");
      return;
    }

    setIsSubmitting(true);
    try {
      const firstLeg = flightLegs[0];
      const transitAirports = flightLegs.length > 1 
        ? flightLegs.slice(1).map(leg => leg.from) 
        : null;

      const bookingData = {
        passengerInfo,
        flightLegs,
        passportNumber: passengerInfo.passportNumber,
        nationality: passengerInfo.nationality,
      };

      const { error } = await supabase.from('booking_requests').insert([{
        user_id: user.id,
        booking_reference: bookingRef,
        passenger_name: passengerInfo.fullName,
        passenger_email: user.email || '',
        passport_number: passengerInfo.passportNumber,
        nationality: passengerInfo.nationality,
        departure_airport: firstLeg.from,
        arrival_airport: flightLegs[flightLegs.length - 1].to,
        departure_date: firstLeg.date,
        airline: firstLeg.airline,
        flight_number: `${firstLeg.airline.substring(0, 2).toUpperCase()}${Math.floor(Math.random() * 9000) + 1000}`,
        transit_airports: transitAirports,
        booking_data: JSON.parse(JSON.stringify(bookingData)),
      }]);

      if (error) throw error;

      // Notify admin
      await supabase.functions.invoke('notify-admin', {
        body: {
          type: 'new_booking',
          bookingReference: bookingRef,
          passengerName: passengerInfo.fullName,
          passengerEmail: user.email,
          route: `${firstLeg.from} → ${flightLegs[flightLegs.length - 1].to}`,
          departureDate: firstLeg.date,
          legCount: flightLegs.length,
        }
      });

      toast.success("Booking request submitted! You'll receive a payment link via email shortly.");
      navigate('/my-bookings');
    } catch (error: any) {
      console.error('Error submitting booking:', error);
      toast.error(error.message || 'Failed to submit booking');
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePopover = (key: string, open: boolean) => {
    setOpenPopovers(prev => ({ ...prev, [key]: open }));
  };

  if (showPreview) {
    return (
      <BookingPreview
        passengerInfo={passengerInfo}
        flightLegs={flightLegs}
        bookingRef={bookingRef}
        onBack={() => setShowPreview(false)}
        onSubmit={handleSubmitBooking}
        isSubmitting={isSubmitting}
        onUpdateFlightLeg={updateFlightLeg}
        suggestedTransits={popularTransitHubs.map(h => formatAirportDisplay(h))}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-10 animate-fade-up">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
              Immigration Ready
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dummy Flight Booking
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Generate professional-looking flight itineraries for visa applications and immigration purposes. 
              Preview with watermark, make alterations, then pay to download the clean version.
            </p>
          </div>

          {/* Pricing Info */}
          <Card className="mb-8 bg-gradient-accent text-accent-foreground shadow-glow">
            <CardContent className="py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5" />
                <div className="flex flex-col">
                  <span className="font-medium">
                    Service Fee: R{230 + (flightLegs.length - 1) * 75}
                  </span>
                  <span className="text-xs opacity-80">
                    R230 base + R75 per additional leg ({flightLegs.length} leg{flightLegs.length > 1 ? 's' : ''})
                  </span>
                </div>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white border-0">
                Instant Delivery
              </Badge>
            </CardContent>
          </Card>

          {/* Passenger Information */}
          <Card className="mb-6 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                Passenger Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name (as on passport)</Label>
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    value={passengerInfo.fullName}
                    onChange={(e) =>
                      setPassengerInfo({ ...passengerInfo, fullName: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passportNumber">Passport Number</Label>
                  <Input
                    id="passportNumber"
                    placeholder="AB1234567"
                    value={passengerInfo.passportNumber}
                    onChange={(e) =>
                      setPassengerInfo({ ...passengerInfo, passportNumber: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nationality">Nationality</Label>
                  <Input
                    id="nationality"
                    placeholder="Nigerian"
                    value={passengerInfo.nationality}
                    onChange={(e) =>
                      setPassengerInfo({ ...passengerInfo, nationality: e.target.value })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Flight Legs */}
          <Card className="mb-6 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Flight Itinerary
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={addFlightLeg}
                disabled={flightLegs.length >= 4}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Leg
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              {flightLegs.map((leg, index) => (
                <div
                  key={leg.id}
                  className="p-4 rounded-lg border border-border bg-muted/30 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Plane className="w-4 h-4 text-primary" />
                      <span className="font-medium">Flight {index + 1}</span>
                      {index > 0 && (
                        <Badge variant="outline" className="text-xs">
                          Transit
                        </Badge>
                      )}
                    </div>
                    {flightLegs.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFlightLeg(leg.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* From Airport */}
                    <div className="space-y-2">
                      <Label>From</Label>
                      <Popover 
                        open={openPopovers[`from-${leg.id}`]} 
                        onOpenChange={(open) => togglePopover(`from-${leg.id}`, open)}
                      >
                        <PopoverTrigger asChild>
                          <Input
                            placeholder="Lagos (LOS)"
                            value={leg.from}
                            onChange={(e) => {
                              updateFlightLeg(leg.id, "from", e.target.value);
                              togglePopover(`from-${leg.id}`, true);
                            }}
                            className="cursor-text"
                          />
                        </PopoverTrigger>
                        <PopoverContent className="p-0 w-[280px]" align="start">
                          <Command>
                            <CommandInput placeholder="Search airports..." />
                            <CommandList>
                              <CommandEmpty>No airport found.</CommandEmpty>
                              <CommandGroup heading="Airports">
                                {searchAirports(leg.from || "").map((airport) => (
                                  <CommandItem
                                    key={airport.code}
                                    onSelect={() => {
                                      updateFlightLeg(leg.id, "from", formatAirportDisplay(airport));
                                      togglePopover(`from-${leg.id}`, false);
                                    }}
                                  >
                                    <div className="flex flex-col">
                                      <span className="font-medium">{airport.city} ({airport.code})</span>
                                      <span className="text-xs text-muted-foreground">{airport.name}</span>
                                    </div>
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* To Airport */}
                    <div className="space-y-2">
                      <Label>To</Label>
                      <Popover 
                        open={openPopovers[`to-${leg.id}`]} 
                        onOpenChange={(open) => togglePopover(`to-${leg.id}`, open)}
                      >
                        <PopoverTrigger asChild>
                          <Input
                            placeholder="London (LHR)"
                            value={leg.to}
                            onChange={(e) => {
                              updateFlightLeg(leg.id, "to", e.target.value);
                              togglePopover(`to-${leg.id}`, true);
                            }}
                            className="cursor-text"
                          />
                        </PopoverTrigger>
                        <PopoverContent className="p-0 w-[280px]" align="start">
                          <Command>
                            <CommandInput placeholder="Search airports..." />
                            <CommandList>
                              <CommandEmpty>No airport found.</CommandEmpty>
                              <CommandGroup heading="Airports">
                                {searchAirports(leg.to || "").map((airport) => (
                                  <CommandItem
                                    key={airport.code}
                                    onSelect={() => {
                                      updateFlightLeg(leg.id, "to", formatAirportDisplay(airport));
                                      togglePopover(`to-${leg.id}`, false);
                                    }}
                                  >
                                    <div className="flex flex-col">
                                      <span className="font-medium">{airport.city} ({airport.code})</span>
                                      <span className="text-xs text-muted-foreground">{airport.name}</span>
                                    </div>
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Date */}
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input
                        type="date"
                        value={leg.date}
                        onChange={(e) =>
                          updateFlightLeg(leg.id, "date", e.target.value)
                        }
                      />
                    </div>

                    {/* Airline */}
                    <div className="space-y-2">
                      <Label>Airline</Label>
                      <Popover 
                        open={openPopovers[`airline-${leg.id}`]} 
                        onOpenChange={(open) => togglePopover(`airline-${leg.id}`, open)}
                      >
                        <PopoverTrigger asChild>
                          <Input
                            placeholder="Emirates"
                            value={leg.airline}
                            onChange={(e) => {
                              updateFlightLeg(leg.id, "airline", e.target.value);
                              togglePopover(`airline-${leg.id}`, true);
                            }}
                            className="cursor-text"
                          />
                        </PopoverTrigger>
                        <PopoverContent className="p-0 w-[280px]" align="start">
                          <Command>
                            <CommandInput placeholder="Search airlines..." />
                            <CommandList>
                              <CommandEmpty>No airline found.</CommandEmpty>
                              {getSuggestedAirlines(leg).length > 0 && (
                                <CommandGroup heading="Recommended for this route">
                                  {getSuggestedAirlines(leg).map((airline) => (
                                    <CommandItem
                                      key={`suggested-${airline.code}`}
                                      onSelect={() => {
                                        updateFlightLeg(leg.id, "airline", formatAirlineDisplay(airline));
                                        togglePopover(`airline-${leg.id}`, false);
                                      }}
                                    >
                                      <div className="flex flex-col">
                                        <span className="font-medium">{airline.name}</span>
                                        <span className="text-xs text-muted-foreground">{airline.code} • {airline.country}</span>
                                      </div>
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              )}
                              <CommandGroup heading="All Airlines">
                                {searchAirlines(leg.airline || "").map((airline) => (
                                  <CommandItem
                                    key={airline.code}
                                    onSelect={() => {
                                      updateFlightLeg(leg.id, "airline", formatAirlineDisplay(airline));
                                      togglePopover(`airline-${leg.id}`, false);
                                    }}
                                  >
                                    <div className="flex flex-col">
                                      <span className="font-medium">{airline.name}</span>
                                      <span className="text-xs text-muted-foreground">{airline.code} • {airline.country}</span>
                                    </div>
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>
              ))}

              {/* Suggested Transits */}
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">
                  {flightLegs[0]?.from && flightLegs[flightLegs.length - 1]?.to 
                    ? "Recommended transit airports for your route:"
                    : "Popular transit airports (click to add as connection):"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {getSuggestedTransits().map((airport) => (
                    <Badge
                      key={airport.code}
                      variant="secondary"
                      className="cursor-pointer hover:bg-secondary/80 transition-colors"
                      onClick={() => {
                        if (flightLegs.length < 4) {
                          const lastLeg = flightLegs[flightLegs.length - 1];
                          if (lastLeg.to) {
                            const newLeg: FlightLeg = {
                              id: Date.now().toString(),
                              from: formatAirportDisplay(airport),
                              to: "",
                              date: "",
                              airline: "",
                            };
                            setFlightLegs([...flightLegs, newLeg]);
                            toast.success(`Added ${airport.city} as transit`);
                          } else {
                            updateFlightLeg(lastLeg.id, "to", formatAirportDisplay(airport));
                          }
                        }
                      }}
                    >
                      {airport.city} ({airport.code})
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preview Button */}
          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handlePreview}
              disabled={!isFormValid()}
              className="gap-2"
            >
              <Eye className="w-5 h-5" />
              Preview Booking
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DummyBooking;
