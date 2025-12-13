import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { toast } from 'sonner';
import { Loader2, Plane, Luggage, Package, Check, ChevronsUpDown, Calendar } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { airports, airlines } from '@/data/flightData';
import { cn } from '@/lib/utils';

type CapacityType = 'two_suitcases' | 'one_suitcase' | 'parcels_only';

const LogCapacity = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [departureAirport, setDepartureAirport] = useState('');
  const [arrivalAirport, setArrivalAirport] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [airline, setAirline] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [capacityType, setCapacityType] = useState<CapacityType>('one_suitcase');
  const [pricePerKg, setPricePerKg] = useState('');
  const [maxWeightKg, setMaxWeightKg] = useState('');
  const [notes, setNotes] = useState('');

  const [openDeparture, setOpenDeparture] = useState(false);
  const [openArrival, setOpenArrival] = useState(false);
  const [openAirline, setOpenAirline] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please sign in to log capacity');
      navigate('/auth');
      return;
    }

    if (!departureAirport || !arrivalAirport || !departureDate || !airline) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('traveler_capacity')
        .insert({
          user_id: user.id,
          departure_airport: departureAirport,
          arrival_airport: arrivalAirport,
          departure_date: departureDate,
          airline: airline,
          flight_number: flightNumber || null,
          capacity_type: capacityType,
          price_per_kg: pricePerKg ? parseFloat(pricePerKg) : null,
          max_weight_kg: maxWeightKg ? parseFloat(maxWeightKg) : null,
          notes: notes || null,
        });

      if (error) throw error;

      toast.success('Capacity logged successfully!');
      navigate('/my-capacity');
    } catch (error: any) {
      console.error('Error logging capacity:', error);
      toast.error(error.message || 'Failed to log capacity');
    } finally {
      setLoading(false);
    }
  };

  const capacityOptions = [
    { value: 'two_suitcases', label: '2 Suitcases', icon: Luggage, description: 'I can carry 2 full suitcases' },
    { value: 'one_suitcase', label: '1 Suitcase', icon: Luggage, description: 'I can carry 1 full suitcase' },
    { value: 'parcels_only', label: 'Parcels Only', icon: Package, description: 'Small items and documents only' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24 max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
            <Plane className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Log Flight Capacity</h1>
            <p className="text-muted-foreground">Share your available luggage space</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Flight Details</CardTitle>
              <CardDescription>Enter your upcoming flight information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Departure Airport */}
              <div className="space-y-2">
                <Label>Departure Airport *</Label>
                <Popover open={openDeparture} onOpenChange={setOpenDeparture}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" role="combobox" className="w-full justify-between">
                      {departureAirport || "Select airport..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Search airports..." />
                      <CommandList>
                        <CommandEmpty>No airport found.</CommandEmpty>
                        <CommandGroup>
                          {airports.map((airport) => (
                            <CommandItem
                              key={airport.code}
                              value={`${airport.code} ${airport.city} ${airport.name}`}
                              onSelect={() => {
                                setDepartureAirport(airport.code);
                                setOpenDeparture(false);
                              }}
                            >
                              <Check className={cn("mr-2 h-4 w-4", departureAirport === airport.code ? "opacity-100" : "opacity-0")} />
                              <span className="font-medium">{airport.code}</span>
                              <span className="ml-2 text-muted-foreground">{airport.city}, {airport.country}</span>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Arrival Airport */}
              <div className="space-y-2">
                <Label>Arrival Airport *</Label>
                <Popover open={openArrival} onOpenChange={setOpenArrival}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" role="combobox" className="w-full justify-between">
                      {arrivalAirport || "Select airport..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Search airports..." />
                      <CommandList>
                        <CommandEmpty>No airport found.</CommandEmpty>
                        <CommandGroup>
                          {airports.map((airport) => (
                            <CommandItem
                              key={airport.code}
                              value={`${airport.code} ${airport.city} ${airport.name}`}
                              onSelect={() => {
                                setArrivalAirport(airport.code);
                                setOpenArrival(false);
                              }}
                            >
                              <Check className={cn("mr-2 h-4 w-4", arrivalAirport === airport.code ? "opacity-100" : "opacity-0")} />
                              <span className="font-medium">{airport.code}</span>
                              <span className="ml-2 text-muted-foreground">{airport.city}, {airport.country}</span>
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
                <Label htmlFor="date">Departure Date *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="date"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="pl-10"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Airline */}
              <div className="space-y-2">
                <Label>Airline *</Label>
                <Popover open={openAirline} onOpenChange={setOpenAirline}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" role="combobox" className="w-full justify-between">
                      {airline || "Select airline..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Search airlines..." />
                      <CommandList>
                        <CommandEmpty>No airline found.</CommandEmpty>
                        <CommandGroup>
                          {airlines.map((a) => (
                            <CommandItem
                              key={a.code}
                              value={`${a.code} ${a.name}`}
                              onSelect={() => {
                                setAirline(a.name);
                                setOpenAirline(false);
                              }}
                            >
                              <Check className={cn("mr-2 h-4 w-4", airline === a.name ? "opacity-100" : "opacity-0")} />
                              <span className="font-medium">{a.code}</span>
                              <span className="ml-2 text-muted-foreground">{a.name}</span>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Flight Number (optional) */}
              <div className="space-y-2">
                <Label htmlFor="flightNumber">Flight Number (optional)</Label>
                <Input
                  id="flightNumber"
                  value={flightNumber}
                  onChange={(e) => setFlightNumber(e.target.value.toUpperCase())}
                  placeholder="e.g., SA234"
                />
              </div>

              {/* Capacity Type */}
              <div className="space-y-3">
                <Label>Available Capacity *</Label>
                <RadioGroup value={capacityType} onValueChange={(v) => setCapacityType(v as CapacityType)}>
                  <div className="grid gap-3">
                    {capacityOptions.map((option) => (
                      <label
                        key={option.value}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors",
                          capacityType === option.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                        )}
                      >
                        <RadioGroupItem value={option.value} />
                        <option.icon className="w-5 h-5 text-muted-foreground" />
                        <div className="flex-1">
                          <p className="font-medium">{option.label}</p>
                          <p className="text-sm text-muted-foreground">{option.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </RadioGroup>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pricePerKg">Price per kg (R)</Label>
                  <Input
                    id="pricePerKg"
                    type="number"
                    value={pricePerKg}
                    onChange={(e) => setPricePerKg(e.target.value)}
                    placeholder="e.g., 50"
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxWeight">Max Weight (kg)</Label>
                  <Input
                    id="maxWeight"
                    type="number"
                    value={maxWeightKg}
                    onChange={(e) => setMaxWeightKg(e.target.value)}
                    placeholder="e.g., 23"
                    min="0"
                    max="50"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any restrictions, preferences, or additional info..."
                  rows={3}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Log My Capacity
              </Button>
            </CardContent>
          </Card>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default LogCapacity;
