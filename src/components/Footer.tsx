import { Link } from "react-router-dom";
import { Plane } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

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
              {t('footer.description')}
            </p>
          </div>

          {/* For Travelers */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.forTravelers')}</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><Link to="/log-flight" className="hover:text-primary-foreground transition-colors">{t('footer.logFlight')}</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary-foreground transition-colors">{t('nav.howItWorks')}</Link></li>
              <li><Link to="/earnings" className="hover:text-primary-foreground transition-colors">{t('footer.earningsGuide')}</Link></li>
              <li><Link to="/safety" className="hover:text-primary-foreground transition-colors">{t('footer.safetyTips')}</Link></li>
            </ul>
          </div>

          {/* For Senders */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.forSenders')}</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><Link to="/flights" className="hover:text-primary-foreground transition-colors">{t('footer.browseFlights')}</Link></li>
              <li><Link to="/send-parcel" className="hover:text-primary-foreground transition-colors">{t('footer.sendParcel')}</Link></li>
              <li><Link to="/policies" className="hover:text-primary-foreground transition-colors">{t('footer.itemPolicies')}</Link></li>
              <li><Link to="/tracking" className="hover:text-primary-foreground transition-colors">{t('footer.trackPackage')}</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.company')}</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">{t('footer.aboutUs')}</Link></li>
              <li><Link to="/trust" className="hover:text-primary-foreground transition-colors">{t('footer.trustSafety')}</Link></li>
              <li><Link to="/support" className="hover:text-primary-foreground transition-colors">{t('footer.support')}</Link></li>
              <li><Link to="/careers" className="hover:text-primary-foreground transition-colors">{t('footer.careers')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            {t('footer.copyright')}
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <Link to="/privacy" className="hover:text-primary-foreground transition-colors">{t('footer.privacy')}</Link>
            <Link to="/terms" className="hover:text-primary-foreground transition-colors">{t('footer.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
