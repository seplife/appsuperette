import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import { motion, AnimatePresence } from "framer-motion";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const deliveryFee = totalPrice > 10000 ? 0 : 1500;

  return (
    <div className="min-h-screen">
      <AppHeader />

      <div className="container px-4 py-4">
        <Link
          to="/catalogue"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Continuer les achats
        </Link>

        <h1 className="text-2xl font-display font-bold text-foreground mb-6">
          Mon Panier
        </h1>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">Votre panier est vide</p>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2 gradient-hero text-primary-foreground font-semibold text-sm px-6 py-3 rounded-full"
            >
              Découvrir nos produits
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-3">
              <AnimatePresence>
                {items.map(({ product, quantity }) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-card rounded-lg p-3 shadow-card flex gap-3"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-foreground truncate">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{product.unit}</p>
                      <p className="text-sm font-bold text-primary mt-1">
                        {product.price.toLocaleString()} F
                      </p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-foreground"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-bold text-foreground w-5 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-foreground"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="bg-card rounded-lg p-5 shadow-card h-fit sticky top-20">
              <h2 className="font-display font-bold text-lg text-foreground mb-4">Résumé</h2>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-foreground">
                  <span>Sous-total</span>
                  <span className="font-medium">{totalPrice.toLocaleString()} F</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span>Livraison</span>
                  <span className="font-medium">
                    {deliveryFee === 0 ? (
                      <span className="text-secondary">Gratuit</span>
                    ) : (
                      `${deliveryFee.toLocaleString()} F`
                    )}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Livraison gratuite dès 10 000 F d'achat
                  </p>
                )}
                <div className="border-t border-border pt-2 flex justify-between text-foreground font-bold text-base">
                  <span>Total</span>
                  <span className="text-primary">
                    {(totalPrice + deliveryFee).toLocaleString()} F
                  </span>
                </div>
              </div>
              <Link
                to="/checkout"
                className="w-full gradient-hero text-primary-foreground font-semibold text-sm py-3 rounded-full hover:opacity-90 transition-opacity mb-2 block text-center"
              >
                Valider la commande
              </Link>
              <button
                onClick={clearCart}
                className="w-full text-sm text-muted-foreground hover:text-destructive transition-colors py-2"
              >
                Vider le panier
              </button>
            </div>
          </div>
        )}
      </div>

      <AppFooter />
    </div>
  );
};

export default Cart;
