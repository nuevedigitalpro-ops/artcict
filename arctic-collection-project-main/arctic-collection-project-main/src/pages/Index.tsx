import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import NewCollection from "@/components/NewCollection";
import BrandSection from "@/components/BrandSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <NewCollection />
      <BrandSection />
      <FooterSection />
    </div>
  );
};

export default Index;
