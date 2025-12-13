import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Loader2, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Plane, 
  Package, 
  User, 
  Plus,
  ArrowRight,
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";

interface Profile {
  full_name: string | null;
  verification_status: "pending" | "verified" | "rejected" | null;
  id_document_url: string | null;
  passport_url: string | null;
}

interface Capacity {
  id: string;
  departure_airport: string;
  arrival_airport: string;
  departure_date: string;
  capacity_type: string;
  is_active: boolean;
}

interface ParcelRequest {
  id: string;
  origin_airport: string;
  destination_airport: string;
  desired_date: string;
  status: string | null;
  item_category: string;
}

const Dashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [capacities, setCapacities] = useState<Capacity[]>([]);
  const [parcelRequests, setParcelRequests] = useState<ParcelRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const [profileRes, capacitiesRes, parcelsRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user!.id).single(),
        supabase.from("traveler_capacity").select("*").eq("user_id", user!.id).order("departure_date", { ascending: true }).limit(5),
        supabase.from("parcel_requests").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(5),
      ]);

      if (profileRes.error) throw profileRes.error;
      setProfile(profileRes.data);
      setCapacities(capacitiesRes.data || []);
      setParcelRequests(parcelsRes.data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getVerificationBadge = () => {
    if (!profile) return null;
    
    switch (profile.verification_status) {
      case "verified":
        return (
          <Badge className="bg-green-500/10 text-green-500 border-green-500/20 gap-1">
            <CheckCircle className="w-3 h-3" />
            Verified
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
            <XCircle className="w-3 h-3" />
            Rejected
          </Badge>
        );
      default:
        return (
          <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 gap-1">
            <Clock className="w-3 h-3" />
            Pending
          </Badge>
        );
    }
  };

  const getCapacityTypeLabel = (type: string) => {
    switch (type) {
      case "two_suitcases": return "2 Suitcases";
      case "one_suitcase": return "1 Suitcase";
      case "parcels_only": return "Parcels Only";
      default: return type;
    }
  };

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case "matched":
        return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">Matched</Badge>;
      case "in_transit":
        return <Badge className="bg-purple-500/10 text-purple-500 border-purple-500/20">In Transit</Badge>;
      case "delivered":
        return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Delivered</Badge>;
      case "cancelled":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Cancelled</Badge>;
      default:
        return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pending</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-24 pb-12 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  const needsDocuments = !profile?.id_document_url && !profile?.passport_url;
  const isPending = profile?.verification_status === "pending" || !profile?.verification_status;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-2">
            {getVerificationBadge()}
          </div>
        </div>

        {/* Verification Status Card */}
        {(needsDocuments || isPending || profile?.verification_status === "rejected") && (
          <Card className="mb-6 border-yellow-500/20 bg-yellow-500/5">
            <CardContent className="py-4">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                <div className="flex-1">
                  {needsDocuments ? (
                    <>
                      <p className="font-medium">Complete Your Verification</p>
                      <p className="text-sm text-muted-foreground">
                        Upload your ID and passport to unlock all marketplace features.
                      </p>
                    </>
                  ) : profile?.verification_status === "rejected" ? (
                    <>
                      <p className="font-medium">Verification Rejected</p>
                      <p className="text-sm text-muted-foreground">
                        Please update your documents and try again.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-medium">Verification Pending</p>
                      <p className="text-sm text-muted-foreground">
                        Your documents are being reviewed. This usually takes 1-2 business days.
                      </p>
                    </>
                  )}
                </div>
                <Button asChild size="sm">
                  <Link to="/profile">Update Profile</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Active Capacity Listings */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Plane className="w-5 h-5" />
                    My Capacity
                  </CardTitle>
                  <CardDescription>Your active travel capacity listings</CardDescription>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link to="/log-capacity">
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {capacities.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Plane className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No capacity listings yet</p>
                  <Button asChild variant="link" className="mt-2">
                    <Link to="/log-capacity">Log your first flight</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {capacities.map((capacity) => (
                    <div 
                      key={capacity.id} 
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div>
                        <p className="font-medium">
                          {capacity.departure_airport} → {capacity.arrival_airport}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(capacity.departure_date), "MMM d, yyyy")} • {getCapacityTypeLabel(capacity.capacity_type)}
                        </p>
                      </div>
                      <Badge variant={capacity.is_active ? "default" : "secondary"}>
                        {capacity.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  ))}
                  {capacities.length >= 5 && (
                    <Button asChild variant="ghost" className="w-full">
                      <Link to="/my-capacity">
                        View All <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Parcel Requests */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    My Parcel Requests
                  </CardTitle>
                  <CardDescription>Your parcel shipping requests</CardDescription>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link to="/send-parcel-request">
                    <Plus className="w-4 h-4 mr-1" />
                    New
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {parcelRequests.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No parcel requests yet</p>
                  <Button asChild variant="link" className="mt-2">
                    <Link to="/send-parcel-request">Create your first request</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {parcelRequests.map((request) => (
                    <div 
                      key={request.id} 
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div>
                        <p className="font-medium">
                          {request.origin_airport} → {request.destination_airport}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(request.desired_date), "MMM d, yyyy")} • {request.item_category}
                        </p>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  ))}
                  {parcelRequests.length >= 5 && (
                    <Button asChild variant="ghost" className="w-full">
                      <Link to="/my-parcel-requests">
                        View All <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2">
                <Link to="/browse-capacity">
                  <Plane className="w-5 h-5" />
                  <span>Browse Travelers</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2">
                <Link to="/send-parcel-request">
                  <Package className="w-5 h-5" />
                  <span>Send Parcel</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2">
                <Link to="/log-capacity">
                  <Plus className="w-5 h-5" />
                  <span>Log Capacity</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto py-4 flex-col gap-2">
                <Link to="/profile">
                  <User className="w-5 h-5" />
                  <span>Edit Profile</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
