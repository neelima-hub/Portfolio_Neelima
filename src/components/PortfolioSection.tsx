import projectShreenaa from "@/assets/project-shreenaa.jpg";
import projectMrglobal from "@/assets/project-mrglobal.jpg";
import projectAura from "@/assets/project-aura.jpg";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Aura Salons",
    type: "Salon Website Demo",
    description: "Example salon website with integrated appointment booking and WhatsApp contact to help salons manage customer bookings easily.",
    url: "https://aurasalons.vercel.app",
    image: projectAura,
  },
  {
    title: "House of Shreenaa",
    type: "Clothing E-commerce Website",
    description: "Full e-commerce website for a clothing brand with product pages and online shopping functionality.",
    url: "https://houseofshreenaa.com/",
    image: projectShreenaa,
  },
  {
    title: "MR Global Textiles",
    type: "Clothing Brand Landing Page",
    description: "Modern landing page website for a clothing brand designed to showcase products and brand identity.",
    url: "https://mrglobaltextile.vercel.app",
    image: projectMrglobal,
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="px-4 py-14 md:py-20 bg-section-alt text-section-alt-foreground">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-20">
          <p className="text-primary-light font-medium text-sm tracking-[0.2em] uppercase mb-4">Portfolio</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-section-alt-foreground tracking-tight mb-6">
            My Recent Projects
          </h2>
          <p className="text-section-alt-foreground/70 text-lg max-w-2xl mx-auto">
            Real websites built for real businesses — designed by Neelima Chhatwani.
          </p>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl overflow-hidden bg-section-alt-foreground/5 border-2 border-white/20 hover:border-white/40 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.type}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-8 space-y-4">
                <div>
                  <p className="text-primary-light text-xs font-medium tracking-[0.15em] uppercase mb-2">{project.type}</p>
                  <h3 className="font-display text-xl font-semibold text-section-alt-foreground">
                    {project.title}
                  </h3>
                </div>
                <p className="text-section-alt-foreground/60 text-sm leading-relaxed">
                  {project.description}
                </p>
                <Button asChild variant="outline" size="sm" className="rounded-full gap-2 mt-4 border-foreground/30 bg-section-alt-foreground text-section-alt hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    Visit Website <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
