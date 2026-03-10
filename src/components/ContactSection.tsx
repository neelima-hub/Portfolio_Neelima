import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hi, I'm ${formData.name} from ${formData.business}. ${formData.message}`;
    window.open(`https://wa.me/918735088619?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
    toast({
      title: "Redirecting to WhatsApp",
      description: "Your message is ready to send!",
    });
  };

  return (
    <section id="contact" className="px-4 py-14 md:py-20 bg-background">
      <div className="container mx-auto max-w-5xl">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-4">Contact</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight mb-6">
            Need a Website for Your Business?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Send a message to discuss your business website.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-start w-full max-w-sm mx-auto md:max-w-none">
          <AnimatedSection delay={0.1}>
            <div className="space-y-6 w-full max-w-[320px] mx-auto md:max-w-none md:mx-0">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">Get in Touch Directly</h3>
              <motion.a
                href="https://wa.me/918735088619"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 min-w-12 shrink-0 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">WhatsApp</p>
                  <p className="font-medium text-foreground">+91 873 508 8619</p>
                </div>
              </motion.a>
              <motion.a
                href="mailto:chhatwanineelima@gmail.com"
                className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 min-w-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground break-all sm:break-normal md:max-lg:break-all">chhatwanineelima@gmail.com</p>
                </div>
              </motion.a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-5 bg-card p-8 rounded-2xl border border-border w-full max-w-[320px] mx-auto md:max-w-none md:mx-0">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Send a Message</h3>
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12 rounded-xl bg-background border-border"
              />
              <Input
                placeholder="Business Name"
                value={formData.business}
                onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                required
                className="h-12 rounded-xl bg-background border-border"
              />
              <Input
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12 rounded-xl bg-background border-border"
              />
              <Textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="rounded-xl bg-background border-border resize-none"
              />
              <Button type="submit" size="lg" className="w-full rounded-full h-12 text-base shadow-lg shadow-primary/20">
                Send via WhatsApp
              </Button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
