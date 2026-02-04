import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Plane, Menu, X, User, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const { t } = useTranslation();

  const navLinks = [
    { to: "/browse-capacity", labelKey: "nav.browseCapacity" },
    { to: "/send-parcel-request", labelKey: "nav.sendParcel" },
    { to: "/dummy-booking", labelKey: "nav.dummyBooking" },
    { to: "/how-it-works", labelKey: "nav.howItWorks" },
  ];

  const userLinks = [
    { to: "/dashboard", labelKey: "nav.dashboard" },
    { to: "/messages", labelKey: "nav.messages" },
    { to: "/profile", labelKey: "nav.profile" },
    { to: "/log-capacity", label: "Log Capacity" },
    { to: "/my-capacity", label: "My Capacity" },
    { to: "/my-deliveries", label: "My Deliveries" },
    { to: "/my-parcel-requests", label: "My Parcel Requests" },
    { to: "/my-bookings", label: "My Bookings" },
  ];

  const adminLinks = [
    { to: "/admin", label: "Booking Requests" },
    { to: "/admin/parcel-payments", label: "Parcel Payments" },
    { to: "/admin/verification", label: "User Verification" },
    { to: "/admin/analytics", label: "Analytics" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
          <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
            <Plane className="w-5 h-5 text-primary-foreground" />
          </div>
          <span>CarryMate</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.to}
              to={link.to} 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <User className="w-4 h-4" />
                  <span className="max-w-[120px] truncate">{user.email}</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {userLinks.map((link) => (
                  <DropdownMenuItem key={link.to} asChild>
                    <Link to={link.to}>{link.labelKey ? t(link.labelKey) : link.label}</Link>
                  </DropdownMenuItem>
                ))}
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                      {t('nav.admin')}
                    </div>
                    {adminLinks.map((link) => (
                      <DropdownMenuItem key={link.to} asChild>
                        <Link to={link.to}>{link.label}</Link>
                      </DropdownMenuItem>
                    ))}
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  {t('common.signOut')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link to="/auth">{t('common.signIn')}</Link>
              </Button>
              <Button asChild>
                <Link to="/auth?mode=signup">{t('common.getStarted')}</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                className="text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(link.labelKey)}
              </Link>
            ))}
            
            <div className="py-2">
              <LanguageSwitcher />
            </div>
            
            {user && (
              <>
                <div className="h-px bg-border my-2" />
                <div className="text-xs font-semibold text-muted-foreground py-1">
                  My Account
                </div>
                {userLinks.map((link) => (
                  <Link 
                    key={link.to}
                    to={link.to} 
                    className="text-muted-foreground hover:text-foreground transition-colors py-2 pl-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.labelKey ? t(link.labelKey) : link.label}
                  </Link>
                ))}
                
                {isAdmin && (
                  <>
                    <div className="h-px bg-border my-2" />
                    <div className="text-xs font-semibold text-muted-foreground py-1">
                      Admin
                    </div>
                    {adminLinks.map((link) => (
                      <Link 
                        key={link.to}
                        to={link.to} 
                        className="text-muted-foreground hover:text-foreground transition-colors py-2 pl-2"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </>
                )}
              </>
            )}
            
            <div className="flex gap-3 pt-2">
              {user ? (
                <Button 
                  variant="destructive" 
                  className="flex-1"
                  onClick={() => {
                    signOut();
                    setIsMenuOpen(false);
                  }}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t('common.signOut')}
                </Button>
              ) : (
                <>
                  <Button variant="ghost" asChild className="flex-1">
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>{t('common.signIn')}</Link>
                  </Button>
                  <Button asChild className="flex-1">
                    <Link to="/auth?mode=signup" onClick={() => setIsMenuOpen(false)}>{t('common.getStarted')}</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
