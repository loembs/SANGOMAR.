import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [form, setForm] = useState({ nom: "", email: "", societe: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form handling placeholder
    alert("Message envoyé ! Nous vous répondrons dans les plus brefs délais.");
    setForm({ nom: "", email: "", societe: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Contactez-<span className="italic text-teal">nous</span>
          </h2>
          <p className="font-body text-muted-foreground">
            N'hésitez pas à nous écrire pour toute demande commerciale ou de partenariat.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">Nos coordonnées</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-teal mt-1 flex-shrink-0" />
                  <div className="font-body text-sm text-muted-foreground">
                    Zone Industrielle de Mballing<br />
                    Mbour, Sénégal
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-teal flex-shrink-0" />
                  <span className="font-body text-sm text-muted-foreground">+221 33 957 XX XX</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-teal flex-shrink-0" />
                  <span className="font-body text-sm text-muted-foreground">contact@sangomar-fishing.sn</span>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden h-48 bg-muted flex items-center justify-center border border-border">
              <iframe
                title="Localisation Sangomar Fishing"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15413.0!2d-16.95!3d14.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDI0JzAwLjAiTiAxNsKwNTcnMDAuMCJX!5e0!3m2!1sfr!2ssn!4v1"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 shadow-lg border border-border space-y-5"
          >
            <div>
              <label className="font-body text-sm font-medium text-foreground block mb-2">Nom</label>
              <input
                type="text"
                required
                value={form.nom}
                onChange={e => setForm({ ...form, nom: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-teal/50 transition"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label className="font-body text-sm font-medium text-foreground block mb-2">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-teal/50 transition"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label className="font-body text-sm font-medium text-foreground block mb-2">Société</label>
              <input
                type="text"
                value={form.societe}
                onChange={e => setForm({ ...form, societe: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-teal/50 transition"
                placeholder="Nom de votre société"
              />
            </div>
            <div>
              <label className="font-body text-sm font-medium text-foreground block mb-2">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-teal/50 transition resize-none"
                placeholder="Votre message..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-teal font-body font-semibold text-primary-foreground rounded-lg hover:bg-navy transition-colors duration-300 text-sm tracking-wide"
            >
              Envoyer
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
