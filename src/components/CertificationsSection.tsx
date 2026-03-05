import { motion } from "framer-motion";
import { Award, FileCheck, ShieldCheck } from "lucide-react";

const badges = [
  {
    icon: Award,
    title: "Agrément CEE N°002/03/C",
    desc: "Certification européenne attestant de la conformité de nos installations et procédés.",
  },
  {
    icon: FileCheck,
    title: "Directive 91/493",
    desc: "Respect intégral de la directive européenne fixant les règles sanitaires pour les produits de la pêche.",
  },
  {
    icon: ShieldCheck,
    title: "Standards internationaux",
    desc: "Nos processus d'export répondent aux exigences des marchés internationaux les plus stricts.",
  },
];

const CertificationsSection = () => {
  return (
    <section id="qualite" className="py-20 md:py-28 bg-sand-light">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Excellence & <span className="italic text-sand">Conformité Européenne</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Notre engagement qualité se traduit par des certifications reconnues 
            à l'international, garantissant la sécurité et la traçabilité de nos produits.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center p-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sand/20 mb-6">
                <badge.icon className="w-8 h-8 text-sand" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                {badge.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {badge.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="net-divider mt-16" />
    </section>
  );
};

export default CertificationsSection;
