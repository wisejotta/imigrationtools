import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import FeaturedFlights from "@/components/FeaturedFlights";
import Categories from "@/components/Categories";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <FeaturedFlights />
      <Categories />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
