import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Package, MapPin, CheckCircle2, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Tracking = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Package</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Stay updated on your parcel's journey from pickup to delivery
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-card rounded-2xl p-8 shadow-card mb-8">
              <Package className="w-16 h-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-4">View Your Parcel Status</h2>
              <p className="text-muted-foreground mb-6">
                To track your packages, log in to your account and visit "My Parcel Requests" to see real-time status updates for all your shipments.
              </p>
              <Button asChild size="lg">
                <Link to="/my-parcel-requests">View My Parcels</Link>
              </Button>
            </div>
            
            <h3 className="text-xl font-semibold mb-6">Package Status Stages</h3>
            <div className="grid gap-4">
              <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Pending</p>
                  <p className="text-sm text-muted-foreground">Waiting for a traveler match</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Matched</p>
                  <p className="text-sm text-muted-foreground">Connected with a verified traveler</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Package className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <p className="font-medium">In Transit</p>
                  <p className="text-sm text-muted-foreground">Your package is on its way</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Delivered</p>
                  <p className="text-sm text-muted-foreground">Successfully delivered to destination</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Tracking;
