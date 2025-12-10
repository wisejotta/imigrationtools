import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Download, CreditCard, Plane, ArrowRight, Edit2, Check, FileText, Clock, Luggage, MapPin } from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { generateBookingPDF } from "@/lib/pdfGenerator";
import { getAirlineByName, generateFlightNumber, generateDepartureTime, estimateFlightDuration } from "@/data/flightData";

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

interface EnhancedFlightDetails {
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  aircraft: string;
  seatNumber: string;
  terminal: string;
  gate: string;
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

  // Generate booking reference once
  const bookingRef = useMemo(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }, []);

  // Generate enhanced flight details for paid version
  const enhancedDetails = useMemo(() => {
    const aircraftTypes = [
      "Boeing 777-300ER",
      "Boeing 787-9 Dreamliner",
      "Airbus A380-800",
      "Airbus A350-900",
    ];

    return flightLegs.map(leg => {
      const airline = getAirlineByName(leg.airline);
      const airlineCode = airline?.code || leg.airline.substring(0, 2).toUpperCase();
      const departureTime = generateDepartureTime();
      const fromCode = leg.from.split('(')[1]?.replace(')', '') || leg.from;
      const toCode = leg.to.split('(')[1]?.replace(')', '') || leg.to;
      const duration = estimateFlightDuration(fromCode, toCode);
      
      const durationHours = parseInt(duration.split('h')[0]) || 3;
      const durationMinutes = parseInt(duration.split('h')[1]?.replace('m', '').trim()) || 0;
      const [depHour, depMin] = departureTime.split(':').map(Number);
      let arrHour = (depHour + durationHours) % 24;
      let arrMin = (depMin + durationMinutes) % 60;
      if (depMin + durationMinutes >= 60) arrHour = (arrHour + 1) % 24;
      const arrivalTime = `${arrHour.toString().padStart(2, '0')}:${arrMin.toString().padStart(2, '0')}`;

      const seatRow = Math.floor(Math.random() * 40) + 1;
      const seatLetter = ['A', 'B', 'C', 'D', 'E', 'F'][Math.floor(Math.random() * 6)];

      return {
        flightNumber: generateFlightNumber(airlineCode),
        departureTime,
        arrivalTime,
        duration,
        aircraft: aircraftTypes[Math.floor(Math.random() * aircraftTypes.length)],
        seatNumber: `${seatRow}${seatLetter}`,
        terminal: `T${Math.floor(Math.random() * 4) + 1}`,
        gate: `${String.fromCharCode(65 + Math.floor(Math.random() * 10))}${Math.floor(Math.random() * 50) + 1}`,
      };
    });
  }, [flightLegs]);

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

  const handleDownloadPDF = () => {
    try {
      generateBookingPDF(passengerInfo, flightLegs, bookingRef, isPaid);
      toast.success(isPaid ? "Your booking PDF has been downloaded!" : "Preview PDF downloaded with watermark");
      onDownload();
    } catch (error) {
      console.error("PDF generation error:", error);
      toast.error("Failed to generate PDF. Please try again.");
    }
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
            <div className="flex items-center gap-2">
              <Badge variant={isPaid ? "default" : "secondary"} className="text-sm">
                {isPaid ? "Payment Confirmed" : "Preview Mode"}
              </Badge>
              <Button variant="outline" size="sm" onClick={handleDownloadPDF} className="gap-2">
                <FileText className="w-4 h-4" />
                {isPaid ? "Download PDF" : "Preview PDF"}
              </Button>
            </div>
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
                  
                  {flightLegs.map((leg, index) => {
                    const details = enhancedDetails[index];
                    
                    return (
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
                              {isPaid && (
                                <Badge variant="secondary" className="text-xs font-mono">
                                  {details.flightNumber}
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
                            <>
                              <div className="flex items-center gap-4">
                                <div className="flex-1">
                                  <p className="text-xs text-muted-foreground mb-1">Departure</p>
                                  <p className="font-semibold text-lg text-foreground">{leg.from}</p>
                                  <p className="text-sm text-muted-foreground">{formatDate(leg.date)}</p>
                                  {isPaid && (
                                    <p className="text-primary font-bold text-lg mt-1">{details.departureTime}</p>
                                  )}
                                </div>
                                <div className="flex flex-col items-center px-4">
                                  <Plane className="w-5 h-5 text-primary rotate-90 mb-1" />
                                  <div className="w-16 h-px bg-border" />
                                  <p className="text-xs text-muted-foreground mt-1">{leg.airline}</p>
                                  {isPaid && (
                                    <p className="text-xs text-muted-foreground">{details.duration}</p>
                                  )}
                                </div>
                                <div className="flex-1 text-right">
                                  <p className="text-xs text-muted-foreground mb-1">Arrival</p>
                                  <p className="font-semibold text-lg text-foreground">{leg.to}</p>
                                  <p className="text-sm text-muted-foreground">{formatDate(leg.date)}</p>
                                  {isPaid && (
                                    <p className="text-primary font-bold text-lg mt-1">{details.arrivalTime}</p>
                                  )}
                                </div>
                              </div>

                              {/* Enhanced details for paid version */}
                              {isPaid && (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-border/50">
                                  <div className="flex items-center gap-2">
                                    <Plane className="w-4 h-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-xs text-muted-foreground">Aircraft</p>
                                      <p className="text-sm font-medium">{details.aircraft}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-xs text-muted-foreground">Terminal/Gate</p>
                                      <p className="text-sm font-medium">{details.terminal} / {details.gate}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-xs text-muted-foreground">Seat</p>
                                      <p className="text-sm font-medium">{details.seatNumber}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Luggage className="w-4 h-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-xs text-muted-foreground">Baggage</p>
                                      <p className="text-sm font-medium">23kg + 7kg</p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </>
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
                    );
                  })}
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
                      To receive your clean booking document without watermark 
                      <span className="font-bold text-foreground"> (includes flight times, seat numbers, terminals & more)</span>, 
                      please make payment of 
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
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={handleDownloadPDF} className="flex-1 gap-2">
                      <FileText className="w-4 h-4" />
                      Download Preview (with watermark)
                    </Button>
                    <Button onClick={onPayment} className="flex-1 gap-2">
                      <CreditCard className="w-4 h-4" />
                      I Have Made Payment
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Payment Confirmed!</h3>
                    <p className="text-sm text-muted-foreground">
                      Your full booking document with all details is ready for download.
                    </p>
                  </div>
                  <Button onClick={handleDownloadPDF} size="lg" className="gap-2">
                    <Download className="w-5 h-5" />
                    Download Full Booking PDF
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
