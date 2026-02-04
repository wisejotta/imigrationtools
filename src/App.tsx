import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { NotificationProvider } from "@/components/NotificationProvider";
import ProtectedRoute from "@/components/ProtectedRoute";
import ErrorBoundary from "@/components/ErrorBoundary";
import Index from "./pages/Index";
import Flights from "./pages/Flights";
import LogFlight from "./pages/LogFlight";
import SendParcel from "./pages/SendParcel";
import DummyBooking from "./pages/DummyBooking";
import MyBookings from "./pages/MyBookings";
import Admin from "./pages/Admin";
import AdminVerification from "./pages/AdminVerification";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminParcelPayments from "./pages/AdminParcelPayments";
import Auth from "./pages/Auth";
import HowItWorksPage from "./pages/HowItWorksPage";
import Profile from "./pages/Profile";
import LogCapacity from "./pages/LogCapacity";
import MyCapacity from "./pages/MyCapacity";
import BrowseCapacity from "./pages/BrowseCapacity";
import SendParcelRequest from "./pages/SendParcelRequest";
import MyParcelRequests from "./pages/MyParcelRequests";
import MyDeliveries from "./pages/MyDeliveries";
import Dashboard from "./pages/Dashboard";
import Messages from "./pages/Messages";
import NotFound from "./pages/NotFound";
import Earnings from "./pages/Earnings";
import Safety from "./pages/Safety";
import Policies from "./pages/Policies";
import Tracking from "./pages/Tracking";
import About from "./pages/About";
import Trust from "./pages/Trust";
import Support from "./pages/Support";
import Careers from "./pages/Careers";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NotificationProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
          <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/log-flight" element={
              <ProtectedRoute>
                <LogFlight />
              </ProtectedRoute>
            } />
            <Route path="/send-parcel" element={
              <ProtectedRoute>
                <SendParcel />
              </ProtectedRoute>
            } />
            <Route path="/dummy-booking" element={
              <ProtectedRoute>
                <DummyBooking />
              </ProtectedRoute>
            } />
            <Route path="/my-bookings" element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute requireAdmin>
                <Admin />
              </ProtectedRoute>
            } />
            <Route path="/admin/verification" element={
              <ProtectedRoute requireAdmin>
                <AdminVerification />
              </ProtectedRoute>
            } />
            <Route path="/admin/analytics" element={
              <ProtectedRoute requireAdmin>
                <AdminAnalytics />
              </ProtectedRoute>
            } />
            <Route path="/admin/parcel-payments" element={
              <ProtectedRoute requireAdmin>
                <AdminParcelPayments />
              </ProtectedRoute>
            } />
            <Route path="/auth" element={<Auth />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/log-capacity" element={
              <ProtectedRoute>
                <LogCapacity />
              </ProtectedRoute>
            } />
            <Route path="/my-capacity" element={
              <ProtectedRoute>
                <MyCapacity />
              </ProtectedRoute>
            } />
            <Route path="/browse-capacity" element={<BrowseCapacity />} />
            <Route path="/send-parcel-request" element={
              <ProtectedRoute>
                <SendParcelRequest />
              </ProtectedRoute>
            } />
            <Route path="/my-parcel-requests" element={
              <ProtectedRoute>
                <MyParcelRequests />
              </ProtectedRoute>
            } />
            <Route path="/my-deliveries" element={
              <ProtectedRoute>
                <MyDeliveries />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/messages" element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            } />
            {/* Informational Pages */}
            <Route path="/earnings" element={<Earnings />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/about" element={<About />} />
            <Route path="/trust" element={<Trust />} />
            <Route path="/support" element={<Support />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </NotificationProvider>
    </AuthProvider>
  </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
