import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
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
                <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By using CarryMate, you agree to these Terms of Service. If you do not agree to these terms, please do not use our platform.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">2. User Responsibilities</h2>
                <p className="text-muted-foreground">
                  Users are responsible for providing accurate information, complying with all applicable laws, and ensuring that items carried comply with airline regulations and customs laws. Travelers are legally responsible for all items they carry.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">3. Prohibited Items</h2>
                <p className="text-muted-foreground">
                  Users may not use CarryMate to transport illegal substances, weapons, hazardous materials, counterfeit goods, or any items prohibited by law or airline regulations. Violation of this policy will result in immediate account termination.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">4. Payments</h2>
                <p className="text-muted-foreground">
                  Payments are processed through our secure payment system. Funds are held until delivery is confirmed by both parties. CarryMate charges a service fee for facilitating transactions.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">5. Liability</h2>
                <p className="text-muted-foreground">
                  CarryMate acts as a marketplace connecting users and is not liable for the actions of travelers or senders. We encourage users to verify package contents and maintain open communication.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">6. Disputes</h2>
                <p className="text-muted-foreground">
                  In case of disputes, users should first attempt to resolve issues through our in-app messaging system. CarryMate may assist in mediation but is not responsible for resolving all disputes.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">7. Account Termination</h2>
                <p className="text-muted-foreground">
                  We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or pose a risk to other users.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">8. Contact</h2>
                <p className="text-muted-foreground">
                  For questions about these Terms of Service, please contact us at legal@carrymate.com.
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

export default Terms;
