import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const DemoSection = () => {
  return (
    <section className="px-4 py-14 md:py-20 bg-section-alt">
      <div className="container mx-auto max-w-4xl">
        <AnimatedSection>
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl p-6 sm:p-12 md:p-20 text-center border border-primary/20">
            <p className="text-primary-light font-medium text-sm tracking-[0.2em] uppercase mb-4">Live Example</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-section-alt-foreground tracking-tight mb-6">
              Example of an International Salon Website
            </h2>
            <p className="text-section-alt-foreground/70 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              This is an example of a modern salon website with integrated appointment booking and WhatsApp contact integration.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-full px-10 py-6 text-base bg-section-alt-foreground text-section-alt hover:bg-section-alt-foreground/90 shadow-lg transition-all"
            >
              <a href="https://aurasalons.vercel.app" target="_blank" rel="noopener noreferrer">
                View Salon Demo <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default DemoSection;
