import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Plus, Minus, ShoppingCart } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Produit non trouvé</p>
          <Link to="/catalogue" className="text-primary font-medium text-sm">
            Retour au catalogue
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    toast.success(`${qty}x ${product.name} ajouté au panier`);
  };

  return (
    <div className="min-h-screen">
      <AppHeader />

      <div className="container px-4 py-4">
        <Link
          to="/catalogue"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Retour
        </Link>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid lg:grid-cols-2 gap-6"
        >
          {/* Image */}
          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.isPromo && discount > 0 && (
              <span className="absolute top-3 left-3 gradient-hero text-primary-foreground text-sm font-bold px-3 py-1 rounded-full">
                -{discount}%
              </span>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-xs text-muted-foreground capitalize mb-1">{product.category}</p>
            <h1 className="text-2xl font-display font-bold text-foreground mb-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm text-muted-foreground">{product.rating} / 5</span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="mb-6">
              <span className="text-3xl font-bold text-primary">
                {product.price.toLocaleString()} F
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through ml-2">
                  {product.originalPrice.toLocaleString()} F
                </span>
              )}
              <span className="text-xs text-muted-foreground ml-2">/ {product.unit}</span>
            </div>

            {product.inStock ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-bold text-foreground w-8 text-center">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="w-full gradient-hero text-primary-foreground font-semibold text-sm py-3 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Ajouter au panier — {(product.price * qty).toLocaleString()} F
                </button>
              </div>
            ) : (
              <div className="bg-muted rounded-lg p-4 text-center">
                <p className="text-sm font-medium text-muted-foreground">
                  Ce produit est actuellement en rupture de stock
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              Produits similaires
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <AppFooter />
    </div>
  );
};

export default ProductDetail;
