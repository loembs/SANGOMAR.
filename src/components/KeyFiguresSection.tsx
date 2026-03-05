import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import WaveDivider from "./WaveDivider";

const figures = [
  { value: 20, suffix: "+", label: "Ans d'expérience", prefix: "" },
  { value: 70, suffix: "", label: "Employés permanents", prefix: "" },
  { value: 300, suffix: "", label: "Saisonniers max", prefix: "" },
  { value: 5, suffix: "", label: "Familles de produits", prefix: "" },
];

const KeyFiguresSection = () => {
  return (
    <section className="relative">
      <WaveDivider flip color="navy" />
      <div className="bg-navy py-20 md:py-28">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-secondary-foreground text-center mb-16"
          >
            Chiffres <span className="italic text-aqua">Clés</span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {figures.map((fig, i) => (
              <motion.div
                key={fig.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-6xl font-bold text-aqua">
                  <AnimatedCounter end={fig.value} suffix={fig.suffix} prefix={fig.prefix} />
                </div>
                <p className="font-body text-sm text-secondary-foreground/60 mt-3">{fig.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <WaveDivider color="cream" />
    </section>
  );
};

export default KeyFiguresSection;
