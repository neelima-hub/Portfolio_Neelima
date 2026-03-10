import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const audiences = [
  "Hair Salons",
  "Beauty Salons",
  "Barbershops",
  "Nail Studios",
  "Beauty Clinics",
  "Small to Medium Sized Local Businesses",
];

const PerfectForSection = () => {
  return (
    <section className="px-4 py-8 md:py-12 bg-card">
      <div className="container mx-auto max-w-4xl text-center">
        <AnimatedSection>
          <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-4">Ideal Clients</p>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground tracking-tight mb-12">
            Perfect For
          </h2>
        </AnimatedSection>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 items-center">
          {audiences.map((item, index) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="px-6 py-3 rounded-full bg-background border border-border text-foreground font-medium text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PerfectForSection;
