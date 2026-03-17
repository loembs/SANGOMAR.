import { motion } from "framer-motion";
import WaveDivider from "./WaveDivider";

const WorldMapConnections = () => (
  <svg viewBox="0 0 900 400" className="w-full absolute inset-0 h-full opacity-20" preserveAspectRatio="xMidYMid slice">
    {/* Simplified continent outlines */}
    {/* Africa */}
    <path d="M350 100 L420 80 L460 100 L470 150 L480 200 L470 260 L440 300 L400 330 L360 320 L340 280 L330 230 L335 170 Z" fill="hsl(var(--teal))" opacity="0.15" />
    {/* Europe */}
    <path d="M360 30 L420 20 L480 35 L490 60 L470 80 L420 75 L370 70 L350 50 Z" fill="hsl(var(--teal))" opacity="0.1" />
    {/* Asia */}
    <path d="M500 30 L650 20 L750 50 L780 100 L760 160 L700 180 L640 150 L580 120 L520 80 L500 50 Z" fill="hsl(var(--teal))" opacity="0.1" />

    {/* Senegal position */}
    <circle cx="340" cy="160" r="4" fill="hsl(var(--aqua))" />

    {/* Animated connection lines */}
    {[
      { to: "380 220", label: "Côte d'Ivoire" },
      { to: "400 195", label: "Togo" },
      { to: "720 110", label: "China" },
    ].map((conn, i) => (
      <g key={conn.label}>
        <motion.line
          x1="340" y1="160"
          x2={conn.to.split(" ")[0]} y2={conn.to.split(" ")[1]}
          stroke="hsl(var(--aqua))"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.3, duration: 1.2 }}
        />
        <motion.circle
          cx={conn.to.split(" ")[0]}
          cy={conn.to.split(" ")[1]}
          r="3"
          fill="hsl(var(--sand))"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 + i * 0.3 }}
        />
      </g>
    ))}
  </svg>
);

const SuppliersClientsSection = () => {
  return (
    <section id="fournisseurs" className="relative">
      {/* FOURNISSEURS */}
      <div className="bg-cream py-20 md:py-28">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-foreground text-center mb-4"
          >
            Un Réseau d'Approvisionnement{" "}
            <span className="italic text-teal">National</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-muted-foreground text-center max-w-2xl mx-auto mb-12"
          >
            Fort de plus de 20 ans d'expertise, notre directeur général entretient
            des relations de confiance solides avec les pêcheurs artisanaux et
            mareyeurs à travers les principales zones de pêche du Sénégal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative w-full max-w-3xl mx-auto">
              <iframe
                title="Réseau d'approvisionnement national - carte"
                src="https://www.google.com/maps/d/embed?mid=12MFCKnav8GHvZqQRafxZCG59eJN502o&ehbc=2E312F&noprof=1"
                style={{
                  width: "100%",
                  height: "480px",
                  borderRadius: "16px",
                  border: "1px solid rgba(14,124,134,0.3)",
                  boxShadow: "0 0 60px rgba(0,212,232,0.08)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute left-0 bottom-0 w-64 h-24 bg-cream rounded-bl-[16px]" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* CLIENTS */}
      <WaveDivider flip color="navy" />
      <div className="bg-navy py-20 md:py-28 relative overflow-hidden">
        <WorldMapConnections />

        <div className="container mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-secondary-foreground text-center mb-4"
          >
            Nos Marchés —{" "}
            <span className="italic text-aqua">De l'Afrique à l'Asie</span>
          </motion.h2>

          {/* Stat badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mb-14"
          >
            <div className="inline-flex items-center gap-3 border border-sand/30 rounded-full px-6 py-3 mt-6">
              <span className="font-display text-3xl md:text-4xl font-bold text-sand animate-[pulse_3s_ease-in-out_infinite]">
                6 500 T/an
              </span>
              <span className="font-body text-sm text-secondary-foreground/60">
                Capacité d'absorption
              </span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* African Market */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border border-teal/20 bg-secondary/50 backdrop-blur-sm p-8"
            >
              <div className="text-3xl mb-3">🌍</div>
              <h3 className="font-display text-xl font-bold text-secondary-foreground mb-5">
                Marché Africain
              </h3>
              <ul className="space-y-4 font-body text-sm text-secondary-foreground/70">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-aqua mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-secondary-foreground">Côte d'Ivoire</strong> — 1 point
                    de vente + 4 grands clients
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-aqua mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-secondary-foreground">Togo</strong> — 1 client
                    partenaire
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Asian Market */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="rounded-2xl border border-teal/20 bg-secondary/50 backdrop-blur-sm p-8"
            >
              <div className="text-3xl mb-3">🌏</div>
              <h3 className="font-display text-xl font-bold text-secondary-foreground mb-5">
                Marché Asiatique
              </h3>
              <ul className="space-y-4 font-body text-sm text-secondary-foreground/70">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-sand mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-secondary-foreground">
                      China National Township Enterprises Co., Ltd
                    </strong>{" "}
                    (Chine)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-sand mt-1.5 shrink-0" />
                  <span>
                    Capacité d'absorption :{" "}
                    <strong className="text-sand">6 500 T/an</strong>
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
      <WaveDivider color="cream" />
    </section>
  );
};

export default SuppliersClientsSection;
