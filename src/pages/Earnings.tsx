import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DollarSign, TrendingUp, Calculator, Wallet } from "lucide-react";

const Earnings = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Earnings Guide</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Learn how to maximize your earnings as a CarryMate traveler
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <DollarSign className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Set Your Price</h3>
              <p className="text-muted-foreground">
                You control your earnings by setting your price per kilogram. Research typical rates for your route to stay competitive.
              </p>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Popular Routes Pay More</h3>
              <p className="text-muted-foreground">
                High-demand routes between major cities often command premium prices. Consider this when logging your flights.
              </p>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Calculator className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Typical Earnings</h3>
              <p className="text-muted-foreground">
                Travelers typically earn R50-R150 per kilogram depending on the route. A full suitcase can earn R1,000-R3,000 per trip.
              </p>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Wallet className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Getting Paid</h3>
              <p className="text-muted-foreground">
                Payments are held securely until delivery is confirmed, then released to you. This protects both parties.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Earnings;
