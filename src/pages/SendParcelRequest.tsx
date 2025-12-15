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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { toast } from 'sonner';
import { Loader2, Package, Check, ChevronsUpDown, Calendar, Home, Plane } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MatchingTravelers from '@/components/MatchingTravelers';
import { airports } from '@/data/flightData';
import { cn } from '@/lib/utils';

const itemCategories = [
  'Documents',
  'Electronics',
  'Clothing',
  'Food Items',
  'Medicine',
  'Gifts',
  'Personal Items',
  'Other'
];

const SendParcelRequest = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [originAirport, setOriginAirport] = useState('');
  const [destinationAirport, setDestinationAirport] = useState('');
  const [desiredDate, setDesiredDate] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [itemCategory, setItemCategory] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [pickupLocation, setPickupLocation] = useState<'home' | 'airport'>('home');
  const [deliveryLocation, setDeliveryLocation] = useState<'home' | 'airport'>('home');
  const [pickupAddress, setPickupAddress] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [offeredPrice, setOfferedPrice] = useState('');
  const [notes, setNotes] = useState('');

  const [openOrigin, setOpenOrigin] = useState(false);
  const [openDestination, setOpenDestination] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please sign in to request parcel delivery');
      navigate('/auth');
      return;
    }

    if (!originAirport || !destinationAirport || !desiredDate || !itemDescription || !itemCategory || !weightKg) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (pickupLocation === 'home' && !pickupAddress) {
      toast.error('Please enter a pickup address');
      return;
    }

    if (deliveryLocation === 'home' && !deliveryAddress) {
      toast.error('Please enter a delivery address');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('parcel_requests')
        .insert({
          user_id: user.id,
          origin_airport: originAirport,
          destination_airport: destinationAirport,
          desired_date: desiredDate,
          item_description: itemDescription,
          item_category: itemCategory,
          weight_kg: parseFloat(weightKg),
          dimensions: dimensions || null,
          pickup_location: pickupLocation,
          delivery_location: deliveryLocation,
          pickup_address: pickupLocation === 'home' ? pickupAddress : null,
          delivery_address: deliveryLocation === 'home' ? deliveryAddress : null,
          offered_price: offeredPrice ? parseFloat(offeredPrice) : null,
          notes: notes || null,
        });

      if (error) throw error;

      toast.success('Parcel request submitted!');
      navigate('/my-parcel-requests');
    } catch (error: any) {
      console.error('Error submitting request:', error);
      toast.error(error.message || 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24 max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Package className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Send a Parcel</h1>
            <p className="text-muted-foreground">Find a traveler to carry your items</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Route Details</CardTitle>
                <CardDescription>Where should your parcel go?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Origin Airport */}
                <div className="space-y-2">
                  <Label>From (Origin Airport) *</Label>
                  <Popover open={openOrigin} onOpenChange={setOpenOrigin}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" role="combobox" className="w-full justify-between">
                        {originAirport || "Select airport..."}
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
                                  setOriginAirport(airport.code);
                                  setOpenOrigin(false);
                                }}
                              >
                                <Check className={cn("mr-2 h-4 w-4", originAirport === airport.code ? "opacity-100" : "opacity-0")} />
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

                {/* Destination Airport */}
                <div className="space-y-2">
                  <Label>To (Destination Airport) *</Label>
                  <Popover open={openDestination} onOpenChange={setOpenDestination}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" role="combobox" className="w-full justify-between">
                        {destinationAirport || "Select airport..."}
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
                                  setDestinationAirport(airport.code);
                                  setOpenDestination(false);
                                }}
                              >
                                <Check className={cn("mr-2 h-4 w-4", destinationAirport === airport.code ? "opacity-100" : "opacity-0")} />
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

                {/* Desired Date */}
                <div className="space-y-2">
                  <Label htmlFor="date">Desired Delivery Date *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="date"
                      type="date"
                      value={desiredDate}
                      onChange={(e) => setDesiredDate(e.target.value)}
                      className="pl-10"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                {/* Matching Travelers */}
                {originAirport && destinationAirport && desiredDate && (
                  <div className="pt-4 border-t">
                    <MatchingTravelers
                      originAirport={originAirport}
                      destinationAirport={destinationAirport}
                      desiredDate={desiredDate}
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Item Details</CardTitle>
                <CardDescription>Describe what you're sending</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Category */}
                <div className="space-y-2">
                  <Label>Item Category *</Label>
                  <Select value={itemCategory} onValueChange={setItemCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category..." />
                    </SelectTrigger>
                    <SelectContent>
                      {itemCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Item Description *</Label>
                  <Textarea
                    id="description"
                    value={itemDescription}
                    onChange={(e) => setItemDescription(e.target.value)}
                    placeholder="Describe your item(s) in detail..."
                    rows={3}
                  />
                </div>

                {/* Weight & Dimensions */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg) *</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      placeholder="e.g., 2.5"
                      min="0.1"
                      step="0.1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dimensions">Dimensions (cm)</Label>
                    <Input
                      id="dimensions"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="e.g., 30x20x10"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pickup & Delivery</CardTitle>
                <CardDescription>Where should we collect and deliver?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Pickup */}
                <div className="space-y-3">
                  <Label>Pickup Location *</Label>
                  <RadioGroup value={pickupLocation} onValueChange={(v) => setPickupLocation(v as 'home' | 'airport')}>
                    <div className="grid grid-cols-2 gap-3">
                      <label className={cn(
                        "flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors",
                        pickupLocation === 'home' ? "border-primary bg-primary/5" : "border-border"
                      )}>
                        <RadioGroupItem value="home" />
                        <Home className="w-5 h-5" />
                        <span>From Home</span>
                      </label>
                      <label className={cn(
                        "flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors",
                        pickupLocation === 'airport' ? "border-primary bg-primary/5" : "border-border"
                      )}>
                        <RadioGroupItem value="airport" />
                        <Plane className="w-5 h-5" />
                        <span>At Airport</span>
                      </label>
                    </div>
                  </RadioGroup>
                  {pickupLocation === 'home' && (
                    <Input
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      placeholder="Enter pickup address..."
                    />
                  )}
                </div>

                {/* Delivery */}
                <div className="space-y-3">
                  <Label>Delivery Location *</Label>
                  <RadioGroup value={deliveryLocation} onValueChange={(v) => setDeliveryLocation(v as 'home' | 'airport')}>
                    <div className="grid grid-cols-2 gap-3">
                      <label className={cn(
                        "flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors",
                        deliveryLocation === 'home' ? "border-primary bg-primary/5" : "border-border"
                      )}>
                        <RadioGroupItem value="home" />
                        <Home className="w-5 h-5" />
                        <span>To Home</span>
                      </label>
                      <label className={cn(
                        "flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors",
                        deliveryLocation === 'airport' ? "border-primary bg-primary/5" : "border-border"
                      )}>
                        <RadioGroupItem value="airport" />
                        <Plane className="w-5 h-5" />
                        <span>At Airport</span>
                      </label>
                    </div>
                  </RadioGroup>
                  {deliveryLocation === 'home' && (
                    <Input
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Enter delivery address..."
                    />
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment</CardTitle>
                <CardDescription>How much are you willing to pay?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Offered Price (R)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={offeredPrice}
                    onChange={(e) => setOfferedPrice(e.target.value)}
                    placeholder="e.g., 200"
                    min="0"
                  />
                  <p className="text-xs text-muted-foreground">Leave blank to negotiate with travelers</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special instructions or requirements..."
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Submit Parcel Request
            </Button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default SendParcelRequest;
