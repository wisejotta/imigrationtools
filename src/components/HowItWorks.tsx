import { Plane, Package, Handshake, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Plane,
    title: "Log Your Flight",
    description: "Add your upcoming flight details and specify how much luggage space you can offer.",
  },
  {
    icon: Package,
    title: "Connect with Senders",
    description: "Senders browse available flights and request to book your spare luggage capacity.",
  },
  {
    icon: Handshake,
    title: "Meet & Exchange",
    description: "Choose to meet at the airport or arrange home pickup/delivery for convenience.",
  },
  {
    icon: CheckCircle,
    title: "Deliver & Earn",
    description: "Complete the delivery, get verified confirmation, and earn money for your service.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How CarryMate Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Simple, secure, and straightforward. Start earning or sending in minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-accent to-transparent" />
              )}
              
              <div className="relative bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                {/* Step Number */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-accent text-accent-foreground flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-primary-foreground" />
                </div>

                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
