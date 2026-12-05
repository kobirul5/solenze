import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "./motion/MotionProvider";
import HeroSection from "./HeroSection";
import SignatureCollections from "./SignatureCollections";
import FeaturedProducts from "./FeaturedProducts";
import LifestyleBanner from "./LifestyleBanner";
import CraftsmanshipSection from "./CraftsmanshipSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen overflow-hidden bg-[#000000] text-[#f5f1eb]">
        <Navbar />
        <main>
          <HeroSection />
          <SignatureCollections />
          <FeaturedProducts />
          <LifestyleBanner />
          <CraftsmanshipSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
