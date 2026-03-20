import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, Clock } from "lucide-react";
import { categories, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const Home = () => {
  const promoProducts = products.filter((p) => p.isPromo);
  const featuredProducts = products.filter((p) => p.inStock).slice(0, 6);

  // 🔥 SLIDER STATE
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % products.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      <AppHeader />

      {/* HERO */}
      <section className="gradient-hero px-4 py-10 lg:py-16 overflow-hidden">
        <div className="container grid lg:grid-cols-2 items-center gap-8">

          {/* ── Texte gauche ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <h1 className="text-3xl lg:text-5xl font-display font-bold text-primary-foreground leading-tight mb-3">
              Vos courses livrées à Divo
            </h1>
            <p className="text-primary-foreground/85 text-sm lg:text-base mb-6">
              Commandez vos produits préférés chez YAO&FILS et recevez-les à domicile ou retirez en magasin.
            </p>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2 bg-card text-foreground font-semibold text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Commander maintenant
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* ── SLIDER PRODUITS ── */}
          <div className="relative w-full max-w-[320px] mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                className="flex"
                animate={{ x: `-${index * 100}%` }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                {products.map((p) => (
                  <div key={p.id} className="min-w-full p-3">
                    <div className="bg-white rounded-xl shadow-md p-3 text-center hover:scale-105 transition-transform">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      <p className="text-sm font-semibold mt-2 truncate">{p.name}</p>
                      <p className="text-green-600 font-bold text-sm">
                        {p.price} FCFA
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* DOTS */}
            <div className="flex justify-center mt-3 gap-1">
              {products.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i === index ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="container px-4 -mt-5 relative z-10 mb-8">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Truck, label: "Livraison rapide" },
            { icon: ShieldCheck, label: "Qualité garantie" },
            { icon: Clock, label: "7j/7" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="bg-card rounded-lg p-3 shadow-card flex flex-col items-center gap-1.5 text-center"
            >
              <Icon className="w-5 h-5 text-primary" />
              <span className="text-xs font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container px-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-display font-bold text-foreground">Catégories</h2>
          <Link to="/catalogue" className="text-xs font-medium text-primary flex items-center gap-1">
            Tout voir <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalogue?category=${cat.id}`}
              className="bg-card rounded-lg p-3 shadow-card text-center hover:shadow-elevated transition-shadow"
            >
              <span className="text-2xl mb-1 block">{cat.icon}</span>
              <span className="text-xs font-medium text-foreground">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* PROMOS */}
      {promoProducts.length > 0 && (
        <section className="container px-4 mb-8">
          <h2 className="text-xl font-display font-bold text-foreground mb-4">🔥 Promotions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {promoProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* FEATURED */}
      <section className="container px-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-display font-bold text-foreground">Produits populaires</h2>
          <Link to="/catalogue" className="text-xs font-medium text-primary flex items-center gap-1">
            Tout voir <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <AppFooter />
    </div>
  );
};

export default Home;