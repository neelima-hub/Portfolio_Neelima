import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const DARK_SECTIONS = ["services", "portfolio", "demo", "footer"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const checkSection = () => {
      const navBottom = 56;
      const elements = document.elementsFromPoint(window.innerWidth / 2, navBottom);
      const isDark = elements.some((el) => {
        if (el.closest("header")) return false;
        return el.classList.contains("bg-section-alt") || 
               el.closest(".bg-section-alt") !== null;
      });
      setOnDark(isDark);
    };

    window.addEventListener("scroll", checkSection, { passive: true });
    checkSection();
    return () => window.removeEventListener("scroll", checkSection);
  }, []);

  const textClass = onDark ? "text-white" : "text-foreground";
  const textMutedClass = onDark ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-primary";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-2xl backdrop-saturate-150 shadow-lg rounded-b-2xl transition-all duration-300 ${onDark ? "bg-gradient-to-b from-black/25 to-white/[0.07] border-b border-white/10" : "bg-background/30 border-b border-border/20"}`}>
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between h-14">
        <a href="#" className={`font-display text-xl font-semibold tracking-tight transition-colors duration-300 ${textClass}`}>
          Neelima Chhatwani
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a 
              key={l.href} 
              href={l.href} 
              className={`transition-colors duration-300 text-sm font-medium relative group ${textMutedClass}`}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Get a Website
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className={`md:hidden transition-colors duration-300 ${textClass}`} aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden px-4 pb-6 overflow-hidden"
          >
            <div className="space-y-4 pt-4">
              {links.map((l) => (
                <a 
                  key={l.href} 
                  href={l.href} 
                  onClick={() => setOpen(false)} 
                  className={`block py-2 text-sm font-medium transition-colors duration-300 ${textMutedClass}`}
                >
                  {l.label}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setOpen(false)} 
                className="block bg-primary text-primary-foreground text-center px-6 py-3 rounded-full text-sm font-medium"
              >
                Get a Website
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
