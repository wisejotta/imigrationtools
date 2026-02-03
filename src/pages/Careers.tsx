import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Briefcase, Rocket, Users, Heart } from "lucide-react";

const Careers = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Careers at CarryMate</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Join our team and help revolutionize global parcel delivery
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Rocket className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Innovation First</h3>
                <p className="text-muted-foreground">
                  We're building the future of peer-to-peer logistics with cutting-edge technology.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Great Team</h3>
                <p className="text-muted-foreground">
                  Work with passionate people who care about making a difference.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Remote Friendly</h3>
                <p className="text-muted-foreground">
                  Work from anywhere in the world. We believe in flexibility.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Impact</h3>
                <p className="text-muted-foreground">
                  Help connect communities worldwide and create economic opportunities.
                </p>
              </div>
            </div>
            
            <div className="bg-muted rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">No Open Positions Currently</h3>
              <p className="text-muted-foreground mb-4">
                We don't have any open positions at the moment, but we're always interested in hearing from talented people.
              </p>
              <p className="text-primary font-medium">careers@carrymate.com</p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Careers;
