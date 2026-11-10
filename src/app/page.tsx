import { Hero } from "@/components/site/hero";
import { DropSection, Features, FinalCTA, HowItWorks, Students, UseCases } from "@/components/site/sections";
import { Pricing } from "@/components/site/pricing";
import { FAQ } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Capabilities } from "@/components/site/capabilities";
import { ModelSection } from "@/components/site/model-section";
import { AppTour } from "@/components/site/app-tour";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* the draggable desk + headline + demo video */}
      <Hero />

      <main className="flex-1">
        <HowItWorks />
        <Features />
        <Capabilities />
        <ModelSection />
        <AppTour />
        <DropSection />
        <Students />
        <UseCases />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
