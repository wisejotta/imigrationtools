import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plane, Plus, Trash2, Eye, Download, CreditCard, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import BookingPreview from "@/components/BookingPreview";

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
  const [passengerInfo, setPassengerInfo] = useState<PassengerInfo>({
    fullName: "",
    passportNumber: "",
    nationality: "",
  });

  const [flightLegs, setFlightLegs] = useState<FlightLeg[]>([
    { id: "1", from: "", to: "", date: "", airline: "" },
  ]);

  const [showPreview, setShowPreview] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const addFlightLeg = () => {
    if (flightLegs.length >= 4) {
      toast.error("Maximum 4 flight legs allowed");
      return;
    }
    setFlightLegs([
      ...flightLegs,
      { id: Date.now().toString(), from: "", to: "", date: "", airline: "" },
    ]);
  };

  const removeFlightLeg = (id: string) => {
    if (flightLegs.length === 1) {
      toast.error("At least one flight leg is required");
      return;
    }
    setFlightLegs(flightLegs.filter((leg) => leg.id !== id));
  };

  const updateFlightLeg = (id: string, field: keyof FlightLeg, value: string) => {
    setFlightLegs(
      flightLegs.map((leg) =>
        leg.id === id ? { ...leg, [field]: value } : leg
      )
    );
  };

  const suggestedTransits = ["Dubai (DXB)", "Istanbul (IST)", "Doha (DOH)", "Amsterdam (AMS)", "Frankfurt (FRA)"];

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
    setShowPreview(true);
  };

  const handlePayment = () => {
    toast.success("Payment instructions sent! Check the details below.", {
      description: "Once payment is confirmed, you can download your booking.",
    });
    setIsPaid(true);
  };

  const handleDownload = () => {
    toast.success("Your booking document is ready for download!");
    // In production, this would generate a PDF
  };

  if (showPreview) {
    return (
      <BookingPreview
        passengerInfo={passengerInfo}
        flightLegs={flightLegs}
        isPaid={isPaid}
        onBack={() => setShowPreview(false)}
        onPayment={handlePayment}
        onDownload={handleDownload}
        onUpdateFlightLeg={updateFlightLeg}
        suggestedTransits={suggestedTransits}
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
                <span className="font-medium">Service Fee: $15 per booking</span>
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
                    <div className="space-y-2">
                      <Label>From</Label>
                      <Input
                        placeholder="Lagos (LOS)"
                        value={leg.from}
                        onChange={(e) =>
                          updateFlightLeg(leg.id, "from", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>To</Label>
                      <Input
                        placeholder="London (LHR)"
                        value={leg.to}
                        onChange={(e) =>
                          updateFlightLeg(leg.id, "to", e.target.value)
                        }
                      />
                    </div>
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
                    <div className="space-y-2">
                      <Label>Airline</Label>
                      <Input
                        placeholder="Emirates"
                        value={leg.airline}
                        onChange={(e) =>
                          updateFlightLeg(leg.id, "airline", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* Suggested Transits */}
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">
                  Popular transit airports:
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedTransits.map((transit) => (
                    <Badge
                      key={transit}
                      variant="secondary"
                      className="cursor-pointer hover:bg-secondary/80 transition-colors"
                      onClick={() => {
                        if (flightLegs.length < 4) {
                          const lastLeg = flightLegs[flightLegs.length - 1];
                          if (lastLeg.to) {
                            addFlightLeg();
                            setTimeout(() => {
                              const newLegs = [...flightLegs];
                              const newLeg = {
                                id: Date.now().toString(),
                                from: transit,
                                to: "",
                                date: "",
                                airline: "",
                              };
                              setFlightLegs([...flightLegs, newLeg]);
                            }, 0);
                          }
                        }
                      }}
                    >
                      {transit}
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
