import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Stats from "@/components/sections/stats";
import Features from "@/components/sections/features";
import Screenshots from "@/components/sections/screenshots";
import WhyIndia from "@/components/sections/why-india";
import CitizenBenefits from "@/components/sections/citizen-benefits";
import GovernmentBenefits from "@/components/sections/government-benefits";
import HowItWorks from "@/components/sections/how-it-works";
import Cta from "@/components/sections/cta";
import Footer from "@/components/sections/footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Screenshots />
        <WhyIndia />
        <CitizenBenefits />
        <GovernmentBenefits />
        <HowItWorks />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
