import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Last updated: February 2026
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <div className="bg-card rounded-2xl p-8 shadow-card space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
                <p className="text-muted-foreground">
                  We collect information you provide directly, including your name, email address, phone number, passport details, and ID documents for verification purposes. We also collect information about your flight itineraries and parcel delivery requests.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
                <p className="text-muted-foreground">
                  We use your information to facilitate connections between travelers and senders, verify user identities, process payments, and improve our services. We may also use your information to communicate important updates about your account or deliveries.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">3. Information Sharing</h2>
                <p className="text-muted-foreground">
                  We share limited information between matched users to facilitate parcel delivery (such as names and contact details). We do not sell your personal information to third parties. We may share information with payment processors and identity verification services.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement industry-standard security measures to protect your personal information. Sensitive data like passport images are encrypted and securely stored. We regularly review and update our security practices.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">5. Your Rights</h2>
                <p className="text-muted-foreground">
                  You have the right to access, correct, or delete your personal information. You can update your profile information at any time. To request data deletion, please contact our support team.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">6. Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have questions about this Privacy Policy, please contact us at privacy@carrymate.com.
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

export default Privacy;
