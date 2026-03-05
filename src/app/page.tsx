import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AgitationSection } from "./components/AgitationSection";
import { InfrastructureUpgrade } from "./components/InfrastructureUpgrade";
import { ValidatedOutcomes } from "./components/ValidatedOutcomes";
import { ProcessSection } from "./components/ProcessSection";
import { FinalCTASection } from "./components/FinalCTASection";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-[#00CF34]/30">
      <div className="fixed inset-0 tech-grid opacity-60 pointer-events-none z-0" />
      <Navbar />
      <div className="relative z-10">
        <HeroSection />
        <AgitationSection />
        <InfrastructureUpgrade />
        <ValidatedOutcomes />
        <ProcessSection />
        <FinalCTASection />
      </div>
      <Footer />
    </main>
  );
}
