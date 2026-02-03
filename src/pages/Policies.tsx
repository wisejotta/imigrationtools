import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Package, Ban, CheckCircle, AlertCircle } from "lucide-react";

const Policies = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Item Policies</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Understand what items can and cannot be sent through CarryMate
          </p>
        </div>
      </div>
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold">Allowed Items</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Package className="w-4 h-4 text-green-600" />
                  Documents and paperwork
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Package className="w-4 h-4 text-green-600" />
                  Clothing and textiles
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Package className="w-4 h-4 text-green-600" />
                  Electronics (non-battery)
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Package className="w-4 h-4 text-green-600" />
                  Gifts and personal items
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Package className="w-4 h-4 text-green-600" />
                  Books and printed materials
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Package className="w-4 h-4 text-green-600" />
                  Non-perishable food items
                </li>
              </ul>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                  <Ban className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold">Prohibited Items</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Illegal drugs or substances
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Weapons or explosives
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Hazardous materials
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Counterfeit goods
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Live animals
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Perishable food items
                </li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-3xl mx-auto mt-8">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-800 mb-1">Important Note</h4>
                  <p className="text-amber-700">
                    Travelers are legally responsible for all items they carry. Always verify package contents before accepting. When in doubt, decline the request.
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

export default Policies;
