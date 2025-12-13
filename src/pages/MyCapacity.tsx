import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Loader2, Plus, Plane, Trash2, Luggage, Package, Calendar, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface TravelerCapacity {
  id: string;
  departure_airport: string;
  arrival_airport: string;
  departure_date: string;
  airline: string;
  flight_number: string | null;
  capacity_type: 'two_suitcases' | 'one_suitcase' | 'parcels_only';
  price_per_kg: number | null;
  max_weight_kg: number | null;
  notes: string | null;
  is_active: boolean;
  created_at: string;
}

const MyCapacity = () => {
  const { user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [capacities, setCapacities] = useState<TravelerCapacity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
      return;
    }
    if (user) {
      fetchCapacities();
    }
  }, [user, authLoading, navigate]);

  const fetchCapacities = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('traveler_capacity')
        .select('*')
        .eq('user_id', user.id)
        .order('departure_date', { ascending: true });

      if (error) throw error;
      setCapacities(data || []);
    } catch (error) {
      console.error('Error fetching capacities:', error);
      toast.error('Failed to load your capacities');
    } finally {
      setLoading(false);
    }
  };

  const deleteCapacity = async (id: string) => {
    try {
      const { error } = await supabase
        .from('traveler_capacity')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast.success('Capacity deleted');
      fetchCapacities();
    } catch (error) {
      console.error('Error deleting capacity:', error);
      toast.error('Failed to delete capacity');
    }
  };

  const getCapacityLabel = (type: string) => {
    switch (type) {
      case 'two_suitcases': return '2 Suitcases';
      case 'one_suitcase': return '1 Suitcase';
      case 'parcels_only': return 'Parcels Only';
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

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8 pt-24">
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <Plane className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">My Flight Capacity</h1>
              <p className="text-muted-foreground">Your logged travel capacity</p>
            </div>
          </div>
          <Button asChild>
            <Link to="/log-capacity">
              <Plus className="w-4 h-4 mr-2" />
              Log New Capacity
            </Link>
          </Button>
        </div>

        {capacities.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Plane className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No capacity logged yet</h3>
              <p className="text-muted-foreground mb-4">
                Log your upcoming flights to share your available luggage space
              </p>
              <Button asChild>
                <Link to="/log-capacity">
                  <Plus className="w-4 h-4 mr-2" />
                  Log Your First Flight
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {capacities.map((capacity) => {
              const CapacityIcon = getCapacityIcon(capacity.capacity_type);
              const isPast = new Date(capacity.departure_date) < new Date();
              
              return (
                <Card key={capacity.id} className={isPast ? 'opacity-60' : ''}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge variant={isPast ? 'secondary' : 'default'}>
                        <CapacityIcon className="w-3 h-3 mr-1" />
                        {getCapacityLabel(capacity.capacity_type)}
                      </Badge>
                      {isPast && <Badge variant="outline">Past</Badge>}
                    </div>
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
                            <span><strong>R{capacity.price_per_kg}</strong>/kg</span>
                          )}
                          {capacity.max_weight_kg && (
                            <span>Max: <strong>{capacity.max_weight_kg}kg</strong></span>
                          )}
                        </div>
                      )}
                      
                      {capacity.notes && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{capacity.notes}</p>
                      )}
                      
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-red-600 hover:bg-red-50"
                        onClick={() => deleteCapacity(capacity.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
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

export default MyCapacity;
