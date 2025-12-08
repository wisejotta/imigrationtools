import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Download, CreditCard, Plane, ArrowRight, Edit2, Check } from "lucide-react";
import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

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

interface BookingPreviewProps {
  passengerInfo: PassengerInfo;
  flightLegs: FlightLeg[];
  isPaid: boolean;
  onBack: () => void;
  onPayment: () => void;
  onDownload: () => void;
  onUpdateFlightLeg: (id: string, field: keyof FlightLeg, value: string) => void;
  suggestedTransits: string[];
}

const BookingPreview = ({
  passengerInfo,
  flightLegs,
  isPaid,
  onBack,
  onPayment,
  onDownload,
  onUpdateFlightLeg,
  suggestedTransits,
}: BookingPreviewProps) => {
  const [editingLeg, setEditingLeg] = useState<string | null>(null);

  const generateBookingRef = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const bookingRef = generateBookingRef();

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Edit
            </Button>
            <Badge variant={isPaid ? "default" : "secondary"} className="text-sm">
              {isPaid ? "Payment Confirmed" : "Preview Mode"}
            </Badge>
          </div>

          {/* Booking Document */}
          <div className="relative">
            {/* Watermark Overlay */}
            {!isPaid && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                <div className="rotate-[-30deg] opacity-20">
                  <p className="text-6xl md:text-8xl font-bold text-primary tracking-widest">
                    SAMPLE
                  </p>
                  <p className="text-2xl md:text-3xl font-medium text-primary text-center">
                    NOT VALID FOR TRAVEL
                  </p>
                </div>
              </div>
            )}

            <Card className={`shadow-card overflow-hidden ${!isPaid ? "select-none" : ""}`}>
              {/* Document Header */}
              <div className="bg-gradient-hero p-6 text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <Plane className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Flight Itinerary</h2>
                      <p className="text-sm opacity-80">E-Ticket Confirmation</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-80">Booking Reference</p>
                    <p className="text-2xl font-mono font-bold">{bookingRef}</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 space-y-6">
                {/* Passenger Details */}
                <div className="grid md:grid-cols-3 gap-4 pb-6 border-b border-border">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                      Passenger Name
                    </p>
                    <p className="font-semibold text-foreground">{passengerInfo.fullName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                      Passport Number
                    </p>
                    <p className="font-semibold text-foreground">{passengerInfo.passportNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                      Nationality
                    </p>
                    <p className="font-semibold text-foreground">{passengerInfo.nationality}</p>
                  </div>
                </div>

                {/* Flight Segments */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Flight Details</h3>
                  
                  {flightLegs.map((leg, index) => (
                    <div key={leg.id} className="relative">
                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              Flight {index + 1}
                            </Badge>
                            {index > 0 && (
                              <Badge className="text-xs bg-accent/10 text-accent border-accent/20">
                                Connection
                              </Badge>
                            )}
                          </div>
                          {!isPaid && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setEditingLeg(editingLeg === leg.id ? null : leg.id)}
                              className="h-8 px-2"
                            >
                              {editingLeg === leg.id ? (
                                <Check className="w-4 h-4 text-green-600" />
                              ) : (
                                <Edit2 className="w-4 h-4" />
                              )}
                            </Button>
                          )}
                        </div>

                        {editingLeg === leg.id && !isPaid ? (
                          <div className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label className="text-xs">From</Label>
                                <Input
                                  value={leg.from}
                                  onChange={(e) => onUpdateFlightLeg(leg.id, "from", e.target.value)}
                                  className="h-9"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-xs">To</Label>
                                <Input
                                  value={leg.to}
                                  onChange={(e) => onUpdateFlightLeg(leg.id, "to", e.target.value)}
                                  className="h-9"
                                />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label className="text-xs">Quick Transit Change</Label>
                              <div className="flex flex-wrap gap-2">
                                {suggestedTransits.map((transit) => (
                                  <Badge
                                    key={transit}
                                    variant="secondary"
                                    className="cursor-pointer hover:bg-secondary/80"
                                    onClick={() => {
                                      if (index > 0) {
                                        onUpdateFlightLeg(leg.id, "from", transit);
                                      } else {
                                        onUpdateFlightLeg(leg.id, "to", transit);
                                      }
                                    }}
                                  >
                                    {transit}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <p className="text-xs text-muted-foreground mb-1">Departure</p>
                              <p className="font-semibold text-lg text-foreground">{leg.from}</p>
                              <p className="text-sm text-muted-foreground">{formatDate(leg.date)}</p>
                            </div>
                            <div className="flex flex-col items-center px-4">
                              <Plane className="w-5 h-5 text-primary rotate-90 mb-1" />
                              <div className="w-16 h-px bg-border" />
                              <p className="text-xs text-muted-foreground mt-1">{leg.airline}</p>
                            </div>
                            <div className="flex-1 text-right">
                              <p className="text-xs text-muted-foreground mb-1">Arrival</p>
                              <p className="font-semibold text-lg text-foreground">{leg.to}</p>
                              <p className="text-sm text-muted-foreground">{formatDate(leg.date)}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Connection Arrow */}
                      {index < flightLegs.length - 1 && (
                        <div className="flex justify-center py-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-px h-4 bg-border" />
                            <ArrowRight className="w-4 h-4" />
                            <div className="w-px h-4 bg-border" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Terms Notice */}
                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    This document is for immigration and visa application purposes only. 
                    It is not a valid ticket for travel. Actual bookings must be made through 
                    the respective airline or authorized travel agent.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Section */}
          <Card className="mt-8 shadow-card">
            <CardContent className="p-6">
              {!isPaid ? (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    Payment Instructions
                  </h3>
                  <div className="p-4 rounded-lg bg-muted/50 border border-border">
                    <p className="text-sm text-muted-foreground mb-3">
                      To receive your clean booking document without watermark, please make payment of 
                      <span className="font-bold text-foreground"> $15 </span> 
                      to the following account:
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bank Name:</span>
                        <span className="font-medium text-foreground">First Bank Nigeria</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Account Name:</span>
                        <span className="font-medium text-foreground">CarryMate Services</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Account Number:</span>
                        <span className="font-mono font-medium text-foreground">1234567890</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-4">
                      After payment, click the button below or contact support with your booking reference.
                    </p>
                  </div>
                  <Button onClick={onPayment} className="w-full gap-2">
                    <CreditCard className="w-4 h-4" />
                    I Have Made Payment
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Payment Confirmed!</h3>
                    <p className="text-sm text-muted-foreground">
                      Your booking document is ready for download.
                    </p>
                  </div>
                  <Button onClick={onDownload} size="lg" className="gap-2">
                    <Download className="w-5 h-5" />
                    Download Booking PDF
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BookingPreview;
