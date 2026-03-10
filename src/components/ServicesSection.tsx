import { Globe, CalendarCheck, MapPin } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const services = [
  {
    icon: Globe,
    title: "Website Design",
    description: "Professional, modern websites designed to represent your business and attract customers online.",
  },
  {
    icon: CalendarCheck,
    title: "Online Appointment Booking",
    description: "Allow customers to easily book appointments online anytime without needing to call.",
  },
  {
    icon: MapPin,
    title: "Google & WhatsApp Integration",
    description: "Integration with Google Maps, WhatsApp chat, and contact forms so customers can reach your business easily.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="px-4 py-8 md:py-20 bg-section-alt text-section-alt-foreground">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-10 md:mb-20">
          <p className="text-primary-light font-medium text-sm tracking-[0.2em] uppercase mb-4">Services</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
            What I Offer
          </h2>
          <p className="text-section-alt-foreground/70 text-lg max-w-2xl mx-auto">
            Everything your business needs to stand out online.
          </p>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-section-alt-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-section-alt-foreground/10 hover:bg-section-alt-foreground/10 hover:border-section-alt-foreground/20 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-4">
                {service.title}
              </h3>
              <p className="text-section-alt-foreground/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
