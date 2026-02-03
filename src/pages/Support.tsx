import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MessageCircle, HelpCircle, Clock } from "lucide-react";

const Support = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Support Center</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            We're here to help. Get in touch with our support team.
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="grid gap-6 mb-12">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Email Support</h3>
                    <p className="text-muted-foreground mb-2">
                      Send us an email and we'll respond within 24 hours.
                    </p>
                    <p className="text-primary font-medium">support@carrymate.com</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">In-App Messages</h3>
                    <p className="text-muted-foreground">
                      Use the messaging feature within the app to communicate with travelers or senders. All conversations are logged for your protection.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <HelpCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">FAQ</h3>
                    <p className="text-muted-foreground">
                      Check our How It Works page for answers to common questions about using the platform, payments, and delivery processes.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Response Times</h3>
                    <p className="text-muted-foreground">
                      We aim to respond to all inquiries within 24 hours. Urgent matters related to active deliveries are prioritized.
                    </p>
                  </div>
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

export default Support;
