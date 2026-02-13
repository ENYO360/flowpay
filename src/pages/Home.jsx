import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import FeatureSection from "../components/home/FeatureSection";
import TrustedSection from "../components/home/TrustedSection";
import CTASection from "../components/home/CTASection";
import FAQ from "../components/home/FAQ";
import Footer from "../components/home/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureSection />
      <TrustedSection />
      <CTASection />
      <FAQ />
      <Footer />
    </>
  );
}

