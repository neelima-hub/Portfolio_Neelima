import heroImage from "@/assets/hero-illustration.png";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="min-h-[70vh] flex items-center px-4 py-10 md:py-14 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="order-1 md:order-1 space-y-8"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <motion.p 
                className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Web Designer
              </motion.p>
              <motion.h1 
                className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] text-foreground tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Modern Websites for Salons & Local Businesses
              </motion.h1>
            </div>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Designed by <span className="text-foreground font-semibold">Neelima Chhatwani</span> — helping salons and local businesses attract more customers with clean, modern, mobile-friendly websites.
            </motion.p>
            <motion.div 
              className="flex flex-wrap gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Button asChild size="lg" className="text-base px-8 py-6 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                <a href="#portfolio">View My Work</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-8 py-6 rounded-full border-2 border-foreground/20 text-foreground hover:bg-foreground hover:text-background transition-all">
                <a href="#contact">Get a Website</a>
              </Button>
            </motion.div>
          </motion.div>
          <motion.div 
            className="order-2 md:order-2 flex justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)]">
              <img
                src={heroImage}
                alt="Modern designer workspace with laptop showing website design"
                className="w-full max-w-md md:max-w-lg rounded-3xl transition-transform duration-500 ease-out hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-foreground/15 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-foreground/5 pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
