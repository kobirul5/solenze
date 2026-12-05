import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "./HeroSection";
import SignatureCollections from "./SignatureCollections";
import FeaturedProducts from "./FeaturedProducts";
import LifestyleBanner from "./LifestyleBanner";
import CraftsmanshipSection from "./CraftsmanshipSection";

export default function HomePage() {
  return (
    <div className="watch-home">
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
  );
}