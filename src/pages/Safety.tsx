import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Eye, AlertTriangle, CheckCircle2 } from "lucide-react";

const Safety = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Safety Tips</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Your safety is our priority. Follow these guidelines for secure transactions.
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Verify User Profiles</h3>
                  <p className="text-muted-foreground">
                    Only work with verified users who have completed ID and passport verification. Look for the verified badge on profiles before agreeing to carry or send parcels.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Inspect All Packages</h3>
                  <p className="text-muted-foreground">
                    Always inspect packages before accepting them. Never carry sealed packages without knowing the contents. If something seems suspicious, decline the request.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Know What's Prohibited</h3>
                  <p className="text-muted-foreground">
                    Never carry illegal items, weapons, drugs, or anything prohibited by airline regulations. You are legally responsible for what you carry through customs.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Use Platform Payments</h3>
                  <p className="text-muted-foreground">
                    Always use CarryMate's payment system. Never accept cash payments outside the platform. This protects both parties and provides a record of transactions.
                  </p>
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

export default Safety;
