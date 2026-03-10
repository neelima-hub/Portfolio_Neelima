import { Smartphone, Zap, Layout, CalendarCheck } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: Smartphone,
    title: "Mobile-Friendly Design",
    description: "Websites designed to look perfect on phones and tablets.",
  },
  {
    icon: Zap,
    title: "Fast Loading Websites",
    description: "Optimized structure for quick loading and smooth browsing.",
  },
  {
    icon: Layout,
    title: "Clean Modern Layout",
    description: "Professional designs that represent your business clearly.",
  },
  {
    icon: CalendarCheck,
    title: "Online Booking Ready",
    description: "Websites built with appointment booking options for service businesses.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="px-4 py-14 md:py-20 bg-background">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-20">
          <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-4">Benefits</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight mb-6">
            Why Work With Me
          </h2>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card rounded-2xl border border-border p-8 text-center space-y-4 group hover:shadow-lg hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors duration-300">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
