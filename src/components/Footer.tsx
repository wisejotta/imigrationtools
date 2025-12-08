import { Link } from "react-router-dom";
import { Plane } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <Plane className="w-5 h-5 text-accent-foreground" />
              </div>
              <span>CarryMate</span>
            </Link>
            <p className="text-primary-foreground/70">
              The trusted platform for peer-to-peer luggage sharing. Connect, carry, and earn worldwide.
            </p>
          </div>

          {/* For Travelers */}
          <div>
            <h4 className="font-semibold mb-4">For Travelers</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><Link to="/log-flight" className="hover:text-primary-foreground transition-colors">Log a Flight</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary-foreground transition-colors">How It Works</Link></li>
              <li><Link to="/earnings" className="hover:text-primary-foreground transition-colors">Earnings Guide</Link></li>
              <li><Link to="/safety" className="hover:text-primary-foreground transition-colors">Safety Tips</Link></li>
            </ul>
          </div>

          {/* For Senders */}
          <div>
            <h4 className="font-semibold mb-4">For Senders</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><Link to="/flights" className="hover:text-primary-foreground transition-colors">Browse Flights</Link></li>
              <li><Link to="/send-parcel" className="hover:text-primary-foreground transition-colors">Send a Parcel</Link></li>
              <li><Link to="/policies" className="hover:text-primary-foreground transition-colors">Item Policies</Link></li>
              <li><Link to="/tracking" className="hover:text-primary-foreground transition-colors">Track Package</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">About Us</Link></li>
              <li><Link to="/trust" className="hover:text-primary-foreground transition-colors">Trust & Safety</Link></li>
              <li><Link to="/support" className="hover:text-primary-foreground transition-colors">Support</Link></li>
              <li><Link to="/careers" className="hover:text-primary-foreground transition-colors">Careers</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            © 2024 CarryMate. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
