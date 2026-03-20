import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Smartphone, CheckCircle2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useOrders, PaymentMethod } from "@/contexts/OrderContext";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import { motion } from "framer-motion";

const paymentMethods: { id: PaymentMethod; label: string; color: string; icon: string }[] = [
  { id: "momo", label: "MTN MoMo", color: "hsl(48 100% 50%)", icon: "📱" },
  { id: "orange", label: "Orange Money", color: "hsl(28 100% 50%)", icon: "🟠" },
  { id: "wave", label: "Wave", color: "hsl(210 90% 50%)", icon: "🌊" },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { createOrder } = useOrders();

  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const deliveryFee = totalPrice > 10000 ? 0 : 1500;
  const total = totalPrice + deliveryFee;

  const canSubmit = selectedPayment && customerName.trim() && customerPhone.trim() && customerAddress.trim();

  const handleSubmit = async () => {
    if (!canSubmit || !selectedPayment) return;
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 2000));

    const order = createOrder({
      items: [...items],
      subtotal: totalPrice,
      deliveryFee,
      total,
      paymentMethod: selectedPayment,
      customerName,
      customerPhone,
      customerAddress,
    });

    clearCart();
    setIsProcessing(false);
    navigate(`/confirmation/${order.id}`);
  };

  if (items.length === 0) {
    navigate("/panier");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      <div className="container px-4 py-4 max-w-2xl mx-auto">
        <Link
          to="/panier"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Retour au panier
        </Link>

        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Paiement</h1>

        {/* Customer Info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-xl p-5 shadow-card mb-4"
        >
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">1</span>
            Informations de livraison
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Nom complet</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex: Kouadio Ama"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Téléphone</label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Ex: 07 08 09 10 11"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Adresse de livraison</label>
              <input
                type="text"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                placeholder="Ex: Divo, Quartier Commerce, près du marché"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-xl p-5 shadow-card mb-4"
        >
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">2</span>
            Moyen de paiement
          </h2>
          <div className="space-y-2">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all duration-200 ${
                  selectedPayment === method.id
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border hover:border-muted-foreground/30"
                }`}
              >
                <span className="text-2xl">{method.icon}</span>
                <span className="font-medium text-foreground text-sm">{method.label}</span>
                {selectedPayment === method.id && (
                  <CheckCircle2 className="w-5 h-5 text-primary ml-auto" />
                )}
              </button>
            ))}
          </div>
          {selectedPayment && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-3 p-3 rounded-lg bg-muted/50 flex items-start gap-2"
            >
              <Smartphone className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground">
                Après validation, vous recevrez une demande de paiement sur votre numéro {paymentMethods.find((m) => m.id === selectedPayment)?.label}. Composez votre code PIN pour confirmer.
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl p-5 shadow-card mb-6"
        >
          <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">3</span>
            Récapitulatif
          </h2>
          <div className="space-y-1.5 text-sm">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-muted-foreground">
                <span className="truncate mr-2">{product.name} × {quantity}</span>
                <span className="shrink-0">{(product.price * quantity).toLocaleString()} F</span>
              </div>
            ))}
            <div className="border-t border-border pt-2 mt-2 flex justify-between text-foreground">
              <span>Sous-total</span>
              <span className="font-medium">{totalPrice.toLocaleString()} F</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>Livraison</span>
              <span className="font-medium">
                {deliveryFee === 0 ? <span className="text-secondary">Gratuit</span> : `${deliveryFee.toLocaleString()} F`}
              </span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between text-foreground font-bold text-base">
              <span>Total</span>
              <span className="text-primary">{total.toLocaleString()} F</span>
            </div>
          </div>
        </motion.div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!canSubmit || isProcessing}
          className="w-full gradient-hero text-primary-foreground font-semibold py-3.5 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
              />
              Traitement en cours...
            </>
          ) : (
            `Payer ${total.toLocaleString()} F`
          )}
        </button>
      </div>

      <AppFooter />
    </div>
  );
};

export default Checkout;
