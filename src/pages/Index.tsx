import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import CertificationsSection from "@/components/CertificationsSection";
import FactorySection from "@/components/FactorySection";
import SuppliersClientsSection from "@/components/SuppliersClientsSection";
import KeyFiguresSection from "@/components/KeyFiguresSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <div className={loaded ? "opacity-100" : "opacity-0"}>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <CertificationsSection />
        <FactorySection />
        <SuppliersClientsSection />
        <KeyFiguresSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
};

export default Index;
