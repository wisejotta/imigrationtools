import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Lock, UserCheck, FileCheck } from "lucide-react";

const Trust = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Trust & Safety</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Your security is our top priority. Learn how we protect our community.
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center mb-4">
                  <UserCheck className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Identity Verification</h3>
                <p className="text-muted-foreground">
                  All users must verify their identity with government-issued ID and passport before they can carry or send parcels.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                  <Lock className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
                <p className="text-muted-foreground">
                  Payments are held securely until delivery is confirmed. Funds are only released after successful handover.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-4">
                  <Shield className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">In-App Messaging</h3>
                <p className="text-muted-foreground">
                  All communication happens within our platform, creating a record and allowing us to assist if disputes arise.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                  <FileCheck className="w-7 h-7 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Review System</h3>
                <p className="text-muted-foreground">
                  After each delivery, users can rate their experience. This helps build trust and identify reliable community members.
                </p>
              </div>
            </div>
            
            <div className="bg-primary/5 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-semibold mb-2">Need to Report an Issue?</h3>
              <p className="text-muted-foreground mb-4">
                Our support team is available to help resolve any concerns or disputes.
              </p>
              <p className="text-primary font-medium">support@carrymate.com</p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Trust;
