import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortfolioGallery from "@/components/PortfolioGallery";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ReviewSection from "@/components/ReviewSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <HeroSection />
      <PortfolioGallery />
      <AboutSection />
      <ServicesSection />
      <ReviewSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
