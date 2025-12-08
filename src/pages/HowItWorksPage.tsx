import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Plane, Package, Handshake, CheckCircle, Shield, Star, CreditCard } from "lucide-react";

const steps = [
  {
    icon: Plane,
    title: "1. Log Your Flight",
    description: "Travelers add their upcoming flight details including departure city, destination, date, and available luggage capacity (1-2 suitcases or parcels only).",
    details: [
      "Specify pickup/delivery preferences (airport or home)",
      "Set your price per kilogram",
      "Add any restrictions or requirements",
    ],
  },
  {
    icon: Package,
    title: "2. Create Parcel Request",
    description: "Senders describe what they want to ship, including category, weight, dimensions, and photos of the items.",
    details: [
      "Choose from allowed categories (gifts, documents, clothing, etc.)",
      "Set your delivery timeline and budget",
      "Upload clear photos for transparency",
    ],
  },
  {
    icon: Handshake,
    title: "3. Connect & Agree",
    description: "Travelers and senders browse matches, chat to discuss details, and agree on terms before confirming the booking.",
    details: [
      "View verified profiles and ratings",
      "Negotiate price and logistics",
      "Confirm booking through the platform",
    ],
  },
  {
    icon: CheckCircle,
    title: "4. Meet & Exchange",
    description: "Meet at the agreed location (airport or home), verify the parcel, and complete the handover with photo documentation.",
    details: [
      "Meet at airport or arrange home pickup/delivery",
      "Verify contents match description",
      "Document handover with photos",
    ],
  },
];

const trustFeatures = [
  {
    icon: Shield,
    title: "Verified Users",
    description: "All users must verify their identity with government ID and passport photos. We verify documents before allowing transactions.",
  },
  {
    icon: Star,
    title: "Rating System",
    description: "Both travelers and senders rate each other after each transaction. Build your reputation and choose trusted partners.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Payments are held in escrow until delivery is confirmed. Both parties are protected against fraud.",
  },
];

const HowItWorksPage = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              How CarryMate Works
            </h1>
            <p className="text-lg text-muted-foreground">
              A simple, secure way to connect travelers with extra luggage space to people who need to send packages worldwide.
            </p>
          </div>

          {/* Steps */}
          <div className="max-w-4xl mx-auto space-y-12 mb-24">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`flex flex-col md:flex-row gap-8 items-start ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-hero flex items-center justify-center">
                    <step.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Trust & Safety */}
          <div className="bg-muted rounded-3xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Your Safety is Our Priority
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {trustFeatures.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-accent flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default HowItWorksPage;
