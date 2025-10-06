import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SolutionsSection from "@/components/SolutionsSection";
import WhyUsSection from "@/components/WhyUsSection";
import HowWeHelpSection from "@/components/HowWeHelpSection";
import SafetySection from "@/components/SafetySection";
import UseCasesSection from "@/components/UseCasesSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <Hero />
      <SolutionsSection />
      <WhyUsSection />
      <HowWeHelpSection />
      <SafetySection />
      <UseCasesSection />
    </div>
  );
};

export default Index;
