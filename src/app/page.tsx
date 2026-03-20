import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import WhyGsapSection from "@/components/WhyGsapSection";
import SvgAnimSection from "@/components/SvgAnimSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import LearnSection from "@/components/LearnSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <WhyGsapSection />
      <SvgAnimSection />
      <ShowcaseSection />
      <LearnSection />
      <Footer />
    </main>
  );
}
