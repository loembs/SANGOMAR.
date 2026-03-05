import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.7 },
  }),
};

const stats = [
  { value: 2002, label: "Année de création" },
  { value: 70, label: "Employés permanents" },
  { value: 300, label: "Saisonniers en pic", suffix: "+" },
  { value: 1, label: "Agrément européen CEE" },
];

const AboutSection = () => {
  return (
    <section id="apropos" className="py-20 md:py-32 bg-cream fish-pattern">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Stats side */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="text-center md:text-left"
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-teal">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-body text-sm text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Story side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Une expertise <span className="italic text-teal">atlantique</span>
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                Implantée dans la Zone Industrielle de Mballing à Mbour, Sénégal, 
                <strong className="text-foreground"> Sangomar Fishing SARL</strong> est un acteur majeur 
                du traitement et de l'exportation de produits de la mer depuis 2002.
              </p>
              <p>
                Notre usine de production, adossée à une usine de glace performante, 
                emploie 70 permanents et jusqu'à 300 saisonniers en période de haute activité. 
                Notre agrément CEE N°002/03/C atteste de notre conformité aux normes 
                européennes les plus exigeantes.
              </p>
              <p>
                Du thon frais aux céphalopodes, en passant par les poissons tropicaux 
                et les coquillages, nous offrons une gamme complète de produits de la mer 
                destinés aux marchés internationaux.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
