import { Button } from "@/components/ui/button";
import { ArrowRight, Luggage, Package } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
            Whether you're a traveler looking to earn extra income or someone who needs to send packages globally, CarryMate connects you.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/log-flight" className="group">
              <div className="bg-card rounded-2xl p-8 text-foreground shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                  <Luggage className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">I'm Traveling</h3>
                <p className="text-muted-foreground mb-4">Log your flight and earn money carrying parcels</p>
                <Button variant="hero" className="w-full">
                  Log a Flight
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Link>

            <Link to="/send-parcel" className="group">
              <div className="bg-card rounded-2xl p-8 text-foreground shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-16 h-16 rounded-2xl bg-gradient-accent flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">I Need to Send</h3>
                <p className="text-muted-foreground mb-4">Find travelers to carry your packages safely</p>
                <Button className="w-full">
                  Send a Parcel
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
