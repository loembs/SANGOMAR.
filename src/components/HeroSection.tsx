import { motion } from "framer-motion";
import heroImage from "@/assets/hero-ocean.jpg";
import WaveDivider from "./WaveDivider";

const HeroSection = () => {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy/70" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* CEE Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="hidden md:inline-block mb-8 px-5 py-2 border border-aqua/40 rounded-full bg-navy/50 backdrop-blur-sm"
        >
          <span className="font-body text-xs md:text-sm tracking-wider text-aqua">
            Agréé CEE N°002/03/C — Conforme Directive 91/493
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-secondary-foreground leading-tight mb-6"
        >
          From the Atlantic,
          <br />
          <span className="italic text-aqua">To the World</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="font-body text-base md:text-xl text-secondary-foreground/70 max-w-2xl mx-auto mb-10"
        >
          Spécialiste sénégalais du traitement et de l'exportation de produits de la mer depuis 2002
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#produits"
            className="px-8 py-4 bg-teal font-body font-semibold text-primary-foreground rounded-lg hover:bg-aqua transition-colors duration-300 text-sm tracking-wide"
          >
            Découvrir nos produits
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-secondary-foreground/30 font-body font-semibold text-secondary-foreground rounded-lg hover:border-aqua hover:text-aqua transition-colors duration-300 text-sm tracking-wide"
          >
            Nous contacter
          </a>
        </motion.div>
      </div>

      {/* Wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <WaveDivider color="cream" />
      </div>
    </section>
  );
};

export default HeroSection;
