import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Globe, Heart, Zap } from "lucide-react";

const About = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About CarryMate</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Connecting travelers and senders worldwide for affordable, fast parcel delivery
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg mx-auto mb-12">
              <p className="text-lg text-muted-foreground leading-relaxed">
                CarryMate was born from a simple idea: travelers often have extra luggage space, while others need to send packages internationally at reasonable prices. We bridge this gap, creating a win-win marketplace that benefits everyone.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our platform enables travelers to monetize their unused luggage capacity while providing senders with faster, more affordable shipping options compared to traditional courier services.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Global Reach</h3>
                <p className="text-muted-foreground">
                  Our network spans 150+ countries, connecting communities across continents.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Trusted Community</h3>
                <p className="text-muted-foreground">
                  All users are verified with ID and passport checks for maximum security.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-muted-foreground">
                  Packages travel at the speed of flights, often arriving same-day or next-day.
                </p>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Community First</h3>
                <p className="text-muted-foreground">
                  We're building a community of trusted travelers and senders who help each other.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default About;
