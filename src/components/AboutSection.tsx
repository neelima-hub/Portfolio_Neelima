import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import workspaceImg from "@/assets/workspace.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="pt-4 pb-8 md:py-14 bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image Side */}
          <AnimatedSection>
            <div className="relative hidden md:block">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              <motion.div 
                className="relative overflow-hidden rounded-3xl border border-primary/20"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={workspaceImg} 
                  alt="Modern web designer workspace" 
                  className="w-full h-full object-cover aspect-square"
                />
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content Side */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              <div>
                <span className="text-primary text-base font-semibold tracking-[0.2em] uppercase">
                  About Me
                </span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 leading-tight">
                  Meet <span className="text-primary">Neelima</span>
                </h2>
              </div>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm Neelima Chhatwani, a web designer focused on helping salons and local businesses build a strong online presence.
                </p>
                <p>
                  I design clean, modern, mobile-friendly websites that make it easier for customers to discover your business, learn about your services, and book appointments online.
                </p>
                <p>
                  My goal is simple — to create websites that not only look professional but also help businesses attract more customers and grow online.
                </p>
                <p>
                  I work closely with each project to ensure the final website reflects the brand and provides a smooth experience for visitors.
                </p>
              </div>

              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors mt-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Work Together
              </motion.a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
