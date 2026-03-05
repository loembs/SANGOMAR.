import { motion } from "framer-motion";
import WaveDivider from "./WaveDivider";

const products = [
  {
    image: "https://res.cloudinary.com/dlna2kuo1/image/upload/v1772717907/Gemini_Generated_Image_4oy2js4oy2js4oy2_1_jvdu2x.png",
    name: "Thon frais & congelé",
    desc: "Thon de qualité premium pêché dans les eaux de l'Atlantique, disponible frais ou congelé selon vos besoins.",
  },
  {
    image: "https://res.cloudinary.com/dlna2kuo1/image/upload/v1772717909/Gemini_Generated_Image_qslrreqslrreqslr_zvuysq.png",
    name: "Poissons tropicaux",
    desc: "Large sélection de poissons tropicaux entiers et en filets, préparés selon les standards européens.",
  },
  {
    image: "https://res.cloudinary.com/dlna2kuo1/image/upload/v1772717908/Gemini_Generated_Image_b019rdb019rdb019_vc954f.png",
    name: "Céphalopodes",
    desc: "Seiches et poulpes de l'Atlantique Ouest-Africain, traités et conditionnés avec le plus grand soin.",
  },
  {
    image: "https://res.cloudinary.com/dlna2kuo1/image/upload/v1772717907/Gemini_Generated_Image_j3cdlej3cdlej3cd_lwbvyg.png",
    name: "Coquillages",
    desc: "Cymbium, Murex, Albalone et Ceinture — des trésors de la côte sénégalaise pour les marchés exigeants.",
  },
  {
    image: "https://res.cloudinary.com/dlna2kuo1/image/upload/v1772717907/Gemini_Generated_Image_csnchrcsnchrcsnc_xgftf5.png",
    name: "Sardinelle & Chinchard",
    desc: "Poissons pélagiques en grande quantité, idéaux pour la transformation et la distribution à grande échelle.",
  },
];

const ProductsSection = () => {
  return (
    <section id="produits" className="relative">
      <WaveDivider flip color="navy" />
      <div className="bg-navy py-20 md:py-32 relative overflow-hidden">
        {/* Subtle particle dots */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-aqua"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold text-secondary-foreground mb-4">
              Nos <span className="italic text-aqua">Produits</span>
            </h2>
            <p className="font-body text-secondary-foreground/60 max-w-lg mx-auto">
              Une gamme complète de produits de la mer, pêchés et traités au Sénégal, 
              exportés vers les marchés les plus exigeants du monde.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="group relative bg-secondary/10 backdrop-blur-sm border border-secondary-foreground/10 rounded-xl p-6 cursor-pointer transition-shadow duration-500 hover:shadow-[0_0_40px_hsl(var(--aqua)/0.15)]"
              >
                <div className="mb-5 overflow-hidden rounded-xl border border-secondary-foreground/10 bg-navy/40">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-secondary-foreground mb-3">
                  {product.name}
                </h3>
                <p className="font-body text-sm text-secondary-foreground/60 leading-relaxed">
                  {product.desc}
                </p>
                <div className="mt-4 font-body text-xs text-aqua opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wider uppercase">
                  En savoir plus →
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <WaveDivider color="sand" />
    </section>
  );
};

export default ProductsSection;
