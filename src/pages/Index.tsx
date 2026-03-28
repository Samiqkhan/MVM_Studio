import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortfolioGallery from "@/components/PortfolioGallery";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <HeroSection />
      <PortfolioGallery />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
