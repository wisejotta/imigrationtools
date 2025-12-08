import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Calendar, Plane, Luggage, MapPin, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const LogFlight = () => {
  const [formData, setFormData] = useState({
    fromCity: "",
    toCity: "",
    flightDate: "",
    flightTime: "",
    suitcases: "1",
    acceptsParcels: true,
    pricePerKg: "",
    airportPickup: true,
    airportDelivery: true,
    homePickup: false,
    homeDelivery: false,
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Flight Logged Successfully!",
      description: "Your flight is now visible to potential senders.",
    });
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Log Your Flight</h1>
            <p className="text-muted-foreground">Share your available luggage space and start earning</p>
          </div>

          <Card variant="default">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plane className="w-5 h-5 text-accent" />
                Flight Details
              </CardTitle>
              <CardDescription>Enter your upcoming flight information</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Route */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fromCity">Departure City</Label>
                    <Input 
                      id="fromCity" 
                      placeholder="e.g., New York (JFK)"
                      value={formData.fromCity}
                      onChange={(e) => setFormData({...formData, fromCity: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="toCity">Arrival City</Label>
                    <Input 
                      id="toCity" 
                      placeholder="e.g., London (LHR)"
                      value={formData.toCity}
                      onChange={(e) => setFormData({...formData, toCity: e.target.value})}
                    />
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="flightDate">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Flight Date
                    </Label>
                    <Input 
                      id="flightDate" 
                      type="date"
                      value={formData.flightDate}
                      onChange={(e) => setFormData({...formData, flightDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="flightTime">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Departure Time
                    </Label>
                    <Input 
                      id="flightTime" 
                      type="time"
                      value={formData.flightTime}
                      onChange={(e) => setFormData({...formData, flightTime: e.target.value})}
                    />
                  </div>
                </div>

                {/* Luggage Availability */}
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center gap-2">
                    <Luggage className="w-5 h-5 text-accent" />
                    Luggage Availability
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="suitcases">Available Suitcases</Label>
                      <Select 
                        value={formData.suitcases}
                        onValueChange={(value) => setFormData({...formData, suitcases: value})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Parcels Only</SelectItem>
                          <SelectItem value="1">1 Suitcase</SelectItem>
                          <SelectItem value="2">2 Suitcases</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pricePerKg">Price per kg ($)</Label>
                      <Input 
                        id="pricePerKg" 
                        type="number"
                        placeholder="e.g., 5"
                        value={formData.pricePerKg}
                        onChange={(e) => setFormData({...formData, pricePerKg: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <Label htmlFor="acceptsParcels" className="font-medium">Accept Small Parcels</Label>
                      <p className="text-sm text-muted-foreground">In addition to suitcases, accept small packages</p>
                    </div>
                    <Switch 
                      id="acceptsParcels"
                      checked={formData.acceptsParcels}
                      onCheckedChange={(checked) => setFormData({...formData, acceptsParcels: checked})}
                    />
                  </div>
                </div>

                {/* Pickup/Delivery Options */}
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-accent" />
                    Pickup & Delivery Options
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <Label htmlFor="airportPickup">Pickup at Airport</Label>
                      <Switch 
                        id="airportPickup"
                        checked={formData.airportPickup}
                        onCheckedChange={(checked) => setFormData({...formData, airportPickup: checked})}
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <Label htmlFor="airportDelivery">Deliver at Airport</Label>
                      <Switch 
                        id="airportDelivery"
                        checked={formData.airportDelivery}
                        onCheckedChange={(checked) => setFormData({...formData, airportDelivery: checked})}
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <Label htmlFor="homePickup">Home Pickup</Label>
                      <Switch 
                        id="homePickup"
                        checked={formData.homePickup}
                        onCheckedChange={(checked) => setFormData({...formData, homePickup: checked})}
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <Label htmlFor="homeDelivery">Home Delivery</Label>
                      <Switch 
                        id="homeDelivery"
                        checked={formData.homeDelivery}
                        onCheckedChange={(checked) => setFormData({...formData, homeDelivery: checked})}
                      />
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea 
                    id="notes"
                    placeholder="Any specific requirements or restrictions..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Publish Flight
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default LogFlight;
