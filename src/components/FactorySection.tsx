import { motion } from "framer-motion";
import factoryImage from "@/assets/factory.jpg";

const FactorySection = () => {
  return (
    <section className="py-20 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src={factoryImage}
              alt="Usine de traitement Sangomar Fishing"
              className="w-full h-[400px] object-cover"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Notre <span className="italic text-teal">Usine</span>
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                Notre complexe industriel situé dans la Zone Industrielle de Mballing 
                comprend une <strong className="text-foreground">usine de production moderne</strong> et 
                une <strong className="text-foreground">usine de glace</strong> intégrée, 
                garantissant la chaîne du froid de la réception à l'expédition.
              </p>
              <p>
                Avec une capacité de traitement significative et une équipe de 70 
                employés permanents — pouvant atteindre 300 en haute saison — nous 
                assurons un volume et une régularité d'approvisionnement adaptés 
                aux marchés européens et internationaux.
              </p>
              <p>
                Chaque étape de notre processus est contrôlée pour répondre aux 
                exigences de l'agrément CEE et de la Directive 91/493.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FactorySection;
