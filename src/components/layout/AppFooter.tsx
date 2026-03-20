import { Home, Grid3X3, ShoppingCart, User, MapPin, Phone, Mail, Clock, Truck, ShieldCheck, CreditCard } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { categories } from "@/data/products";

const AppFooter = () => {
  const { totalItems } = useCart();
  const location = useLocation();

  const mobileLinks = [
    { to: "/", icon: Home, label: "Accueil" },
    { to: "/catalogue", icon: Grid3X3, label: "Catalogue" },
    { to: "/panier", icon: ShoppingCart, label: "Panier", badge: totalItems },
    { to: "/profil", icon: User, label: "Profil" },
  ];

  return (
    <>
      {/* Desktop footer */}
      <footer className="hidden lg:block bg-[hsl(30,10%,13%)] text-white mt-12">
        {/* Trust bar */}
        <div className="border-b border-white/10">
          <div className="container px-4 py-6">
            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: Truck, title: "Livraison rapide", desc: "Partout à Divo et environs" },
                { icon: ShieldCheck, title: "Qualité garantie", desc: "Produits frais et certifiés" },
                { icon: CreditCard, title: "Paiement sécurisé", desc: "Mobile Money & espèces" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[hsl(28,85%,60%)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="text-xs text-white/60">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main footer content */}
        <div className="container px-4 py-10">
          <div className="grid grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded gradient-hero flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm font-display">Y</span>
                </div>
                <span className="font-display font-bold text-lg">YAO&FILS</span>
              </Link>
              <p className="text-sm text-white/60 leading-relaxed mb-4">
                Votre supermarché de confiance à Divo. Produits de qualité, prix compétitifs et livraison à domicile.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Divo, Côte d'Ivoire</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>+225 07 00 00 00 00</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>contact@yaoetfils.ci</span>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-sm font-bold mb-4 text-white/90">Catégories</h4>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/catalogue?category=${cat.id}`}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Liens utiles */}
            <div>
              <h4 className="text-sm font-bold mb-4 text-white/90">Liens utiles</h4>
              <ul className="space-y-2">
                {[
                  { to: "/profil", label: "Mon compte" },
                  { to: "/panier", label: "Mon panier" },
                  { to: "/catalogue", label: "Nos produits" },
                  { to: "/catalogue?category=promos", label: "Promotions" },
                ].map(({ to, label }) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-white/50 hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Horaires */}
            <div>
              <h4 className="text-sm font-bold mb-4 text-white/90">Horaires d'ouverture</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-white/50">
                  <Clock className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <div>
                    <p>Lun – Sam : 7h30 – 21h00</p>
                    <p>Dimanche : 8h00 – 14h00</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="text-sm font-bold mb-3 text-white/90">Modes de paiement</h4>
                <div className="flex gap-2">
                  {["MoMo", "OM", "Wave"].map((m) => (
                    <span
                      key={m}
                      className="text-[10px] font-bold px-2.5 py-1 rounded bg-white/10 text-white/70"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="container px-4 py-4 flex items-center justify-between">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} YAO&FILS SARL. Tous droits réservés.
            </p>
            <div className="flex items-center gap-4 text-xs text-white/40">
              <span className="hover:text-white/60 cursor-pointer transition-colors">Conditions générales</span>
              <span className="hover:text-white/60 cursor-pointer transition-colors">Politique de confidentialité</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border lg:hidden">
        <div className="flex items-center justify-around h-16 px-2">
          {mobileLinks.map(({ to, icon: Icon, label, badge }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors relative ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {badge ? (
                    <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full gradient-hero text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                      {badge}
                    </span>
                  ) : null}
                </div>
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default AppFooter;
