import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import BenefitsSection from "@/components/BenefitsSection";
import DemoSection from "@/components/DemoSection";
import PerfectForSection from "@/components/PerfectForSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <div className="pt-14">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <PortfolioSection />
        <BenefitsSection />
        <DemoSection />
        <PerfectForSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
