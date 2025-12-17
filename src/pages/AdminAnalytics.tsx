import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Loader2, 
  Users, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Plane, 
  Package, 
  DollarSign,
  TrendingUp,
  BarChart3
} from "lucide-react";
import { format, subDays, startOfDay } from "date-fns";

interface AnalyticsData {
  totalUsers: number;
  verifiedUsers: number;
  pendingVerification: number;
  rejectedUsers: number;
  activeCapacity: number;
  totalParcelRequests: number;
  pendingParcels: number;
  matchedParcels: number;
  inTransitParcels: number;
  deliveredParcels: number;
  totalBookings: number;
  paidBookings: number;
  pendingBookings: number;
  estimatedRevenue: number;
  recentActivity: Array<{
    type: string;
    description: string;
    timestamp: string;
  }>;
}

const AdminAnalytics = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [
        profilesRes,
        capacityRes,
        parcelsRes,
        bookingsRes,
      ] = await Promise.all([
        supabase.from("profiles").select("verification_status"),
        supabase.from("traveler_capacity").select("is_active, created_at"),
        supabase.from("parcel_requests").select("status, created_at"),
        supabase.from("booking_requests").select("status, booking_data, created_at"),
      ]);

      const profiles = profilesRes.data || [];
      const capacities = capacityRes.data || [];
      const parcels = parcelsRes.data || [];
      const bookings = bookingsRes.data || [];

      // Calculate user stats
      const verifiedUsers = profiles.filter(p => p.verification_status === 'verified').length;
      const pendingVerification = profiles.filter(p => p.verification_status === 'pending' || !p.verification_status).length;
      const rejectedUsers = profiles.filter(p => p.verification_status === 'rejected').length;

      // Calculate capacity stats
      const activeCapacity = capacities.filter(c => c.is_active).length;

      // Calculate parcel stats
      const pendingParcels = parcels.filter(p => p.status === 'pending').length;
      const matchedParcels = parcels.filter(p => p.status === 'matched').length;
      const inTransitParcels = parcels.filter(p => p.status === 'in_transit').length;
      const deliveredParcels = parcels.filter(p => p.status === 'delivered').length;

      // Calculate booking stats
      const paidBookings = bookings.filter(b => b.status === 'paid').length;
      const pendingBookings = bookings.filter(b => b.status === 'pending').length;

      // Calculate revenue (from booking_data which contains price info)
      let estimatedRevenue = 0;
      bookings.forEach(b => {
        if (b.status === 'paid' && b.booking_data) {
          const bookingData = b.booking_data as any;
          if (bookingData.totalPrice) {
            estimatedRevenue += bookingData.totalPrice;
          }
        }
      });

      // Recent activity (last 7 days)
      const sevenDaysAgo = subDays(new Date(), 7);
      const recentActivity: Array<{ type: string; description: string; timestamp: string }> = [];

      bookings
        .filter(b => new Date(b.created_at) > sevenDaysAgo)
        .slice(0, 5)
        .forEach(b => {
          recentActivity.push({
            type: 'booking',
            description: `New booking request (${b.status})`,
            timestamp: b.created_at,
          });
        });

      parcels
        .filter(p => new Date(p.created_at) > sevenDaysAgo)
        .slice(0, 5)
        .forEach(p => {
          recentActivity.push({
            type: 'parcel',
            description: `New parcel request (${p.status})`,
            timestamp: p.created_at,
          });
        });

      recentActivity.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      setData({
        totalUsers: profiles.length,
        verifiedUsers,
        pendingVerification,
        rejectedUsers,
        activeCapacity,
        totalParcelRequests: parcels.length,
        pendingParcels,
        matchedParcels,
        inTransitParcels,
        deliveredParcels,
        totalBookings: bookings.length,
        paidBookings,
        pendingBookings,
        estimatedRevenue,
        recentActivity: recentActivity.slice(0, 10),
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8 pt-24 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8 pt-24">
          <p className="text-muted-foreground">Failed to load analytics</p>
        </main>
        <Footer />
      </div>
    );
  }

  const verificationRate = data.totalUsers > 0 
    ? Math.round((data.verifiedUsers / data.totalUsers) * 100) 
    : 0;

  const deliveryRate = data.totalParcelRequests > 0
    ? Math.round((data.deliveredParcels / data.totalParcelRequests) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Overview of platform metrics</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                {verificationRate}% verified
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Capacity</CardTitle>
              <Plane className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.activeCapacity}</div>
              <p className="text-xs text-muted-foreground">
                Available travelers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Parcel Requests</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.totalParcelRequests}</div>
              <p className="text-xs text-muted-foreground">
                {deliveryRate}% delivered
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Booking Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R{data.estimatedRevenue}</div>
              <p className="text-xs text-muted-foreground">
                From {data.paidBookings} paid bookings
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Verification Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                User Verification
              </CardTitle>
              <CardDescription>Breakdown by verification status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold">{data.verifiedUsers}</span>
                  <Badge variant="outline" className="bg-green-500/10 text-green-500">
                    {verificationRate}%
                  </Badge>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-500" />
                  <span>Pending</span>
                </div>
                <span className="font-bold">{data.pendingVerification}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-destructive" />
                  <span>Rejected</span>
                </div>
                <span className="font-bold">{data.rejectedUsers}</span>
              </div>
            </CardContent>
          </Card>

          {/* Parcel Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Parcel Requests
              </CardTitle>
              <CardDescription>Breakdown by status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Pending</span>
                <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500">
                  {data.pendingParcels}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Matched</span>
                <Badge variant="outline" className="bg-blue-500/10 text-blue-500">
                  {data.matchedParcels}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>In Transit</span>
                <Badge variant="outline" className="bg-purple-500/10 text-purple-500">
                  {data.inTransitParcels}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivered</span>
                <Badge variant="outline" className="bg-green-500/10 text-green-500">
                  {data.deliveredParcels}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Dummy Bookings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Dummy Bookings
              </CardTitle>
              <CardDescription>Immigration booking service</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Total Bookings</span>
                <span className="font-bold">{data.totalBookings}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Paid</span>
                <Badge variant="outline" className="bg-green-500/10 text-green-500">
                  {data.paidBookings}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Pending Payment</span>
                <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500">
                  {data.pendingBookings}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              {data.recentActivity.length === 0 ? (
                <p className="text-sm text-muted-foreground">No recent activity</p>
              ) : (
                <div className="space-y-3">
                  {data.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm">
                      {activity.type === 'booking' ? (
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <Package className="w-4 h-4 text-muted-foreground" />
                      )}
                      <div className="flex-1">
                        <p>{activity.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(activity.timestamp), "MMM d, HH:mm")}
                        </p>
                      </div>
                    </div>
                  ))}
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

export default AdminAnalytics;
