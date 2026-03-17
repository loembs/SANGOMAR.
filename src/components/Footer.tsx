const footerLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À Propos" },
  { href: "#produits", label: "Produits" },
  { href: "#qualite", label: "Qualité" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => {
  return (
    <footer className="bg-navy py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="text-center md:text-left">
            <img src="https://res.cloudinary.com/dlna2kuo1/image/upload/v1773743879/sangomar.logo-removebg-preview_zxjsmo.png" alt="logo" className="w-20 h-20" />
            <h3 className="font-display text-2xl font-bold text-secondary-foreground tracking-wider">
              SANGOMAR<span className="text-aqua">.</span>
            </h3>
            <p className="font-body text-sm text-secondary-foreground/50 mt-2">
              From the Atlantic, To the World
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm text-secondary-foreground/60 hover:text-aqua transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-secondary-foreground/40">
            © 2026 Sangomar Fishing SARL — Tous droits réservés
          </p>
          <p className="font-body text-xs text-secondary-foreground/30">
            Agréé CEE N°002/03/C
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
