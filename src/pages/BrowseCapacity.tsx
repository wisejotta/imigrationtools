import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Loader2, Search, Plane, Luggage, Package, Calendar, MapPin, User } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';

interface TravelerCapacity {
  id: string;
  user_id: string;
  departure_airport: string;
  arrival_airport: string;
  departure_date: string;
  airline: string;
  flight_number: string | null;
  capacity_type: 'two_suitcases' | 'one_suitcase' | 'parcels_only';
  price_per_kg: number | null;
  max_weight_kg: number | null;
  notes: string | null;
  created_at: string;
}

const BrowseCapacity = () => {
  const { t } = useTranslation();
  const [capacities, setCapacities] = useState<TravelerCapacity[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');

  useEffect(() => {
    fetchCapacities();
  }, []);

  const fetchCapacities = async () => {
    try {
      const { data, error } = await supabase
        .from('traveler_capacity')
        .select('*')
        .eq('is_active', true)
        .gte('departure_date', new Date().toISOString().split('T')[0])
        .order('departure_date', { ascending: true });

      if (error) throw error;
      setCapacities(data || []);
    } catch (error) {
      console.error('Error fetching capacities:', error);
      toast.error('Failed to load available capacity');
    } finally {
      setLoading(false);
    }
  };

  const filteredCapacities = capacities.filter((cap) => {
    const matchFrom = !searchFrom || cap.departure_airport.toLowerCase().includes(searchFrom.toLowerCase());
    const matchTo = !searchTo || cap.arrival_airport.toLowerCase().includes(searchTo.toLowerCase());
    return matchFrom && matchTo;
  });

  const getCapacityLabel = (type: string) => {
    switch (type) {
      case 'two_suitcases': return t('capacity.twoSuitcases');
      case 'one_suitcase': return t('capacity.oneSuitcase');
      case 'parcels_only': return t('capacity.parcelsOnly');
      default: return type;
    }
  };

  const getCapacityIcon = (type: string) => {
    switch (type) {
      case 'two_suitcases':
      case 'one_suitcase':
        return Luggage;
      default:
        return Package;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
            <Plane className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">{t('capacity.browseCapacity')}</h1>
            <p className="text-muted-foreground">{t('capacity.findTravelers')}</p>
          </div>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="py-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="From (airport code or city)..."
                    value={searchFrom}
                    onChange={(e) => setSearchFrom(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="To (airport code or city)..."
                    value={searchTo}
                    onChange={(e) => setSearchTo(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredCapacities.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Plane className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">{t('capacity.noCapacity')}</h3>
              <p className="text-muted-foreground mb-4">
                {searchFrom || searchTo 
                  ? 'Try adjusting your search criteria'
                  : t('capacity.checkBack')}
              </p>
              <Button asChild variant="outline">
                <Link to="/send-parcel-request">Post a Parcel Request Instead</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCapacities.map((capacity) => {
              const CapacityIcon = getCapacityIcon(capacity.capacity_type);
              
              return (
                <Card key={capacity.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <Badge>
                      <CapacityIcon className="w-3 h-3 mr-1" />
                      {getCapacityLabel(capacity.capacity_type)}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{capacity.departure_airport}</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="font-medium">{capacity.arrival_airport}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {new Date(capacity.departure_date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      
                      <div className="text-sm">
                        <span className="text-muted-foreground">{capacity.airline}</span>
                        {capacity.flight_number && (
                          <span className="ml-2 font-medium">{capacity.flight_number}</span>
                        )}
                      </div>
                      
                      {(capacity.price_per_kg || capacity.max_weight_kg) && (
                        <div className="flex gap-4 text-sm">
                          {capacity.price_per_kg && (
                            <span className="text-primary font-bold">R{capacity.price_per_kg}/kg</span>
                          )}
                          {capacity.max_weight_kg && (
                            <span>Max: {capacity.max_weight_kg}kg</span>
                          )}
                        </div>
                      )}
                      
                      {capacity.notes && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{capacity.notes}</p>
                      )}
                      
                      <Button asChild className="w-full">
                        <Link to={`/send-parcel-request?from=${capacity.departure_airport}&to=${capacity.arrival_airport}&date=${capacity.departure_date}`}>
                          Request This Capacity
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BrowseCapacity;
