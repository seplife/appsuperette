import { useParams, Link } from "react-router-dom";
import { CheckCircle2, MessageCircle, ArrowLeft, Package } from "lucide-react";
import { useOrders } from "@/contexts/OrderContext";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "2250700000000"; // Numéro WhatsApp du vendeur

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const { getOrder } = useOrders();
  const order = orderId ? getOrder(orderId) : undefined;

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="container px-4 py-16 text-center">
          <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">Commande introuvable</p>
          <Link to="/" className="text-primary font-medium hover:underline">
            Retour à l'accueil
          </Link>
        </div>
        <AppFooter />
      </div>
    );
  }

  const paymentLabels = { momo: "MTN MoMo", orange: "Orange Money", wave: "Wave" };

  const whatsappMessage = encodeURIComponent(
    `Bonjour ! Je confirme ma commande *${order.id}*.\n\n` +
    `📦 Articles :\n` +
    order.items.map((i) => `- ${i.product.name} × ${i.quantity} = ${(i.product.price * i.quantity).toLocaleString()} F`).join("\n") +
    `\n\n💰 Total : *${order.total.toLocaleString()} F*` +
    `\n💳 Paiement : ${paymentLabels[order.paymentMethod]}` +
    `\n📍 Adresse : ${order.customerAddress}` +
    `\n📞 Tél : ${order.customerPhone}` +
    `\n\nMerci !`
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      <div className="container px-4 py-6 max-w-lg mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground mb-2">
            Commande enregistrée !
          </h1>
          <p className="text-muted-foreground text-sm">
            Référence : <span className="font-mono font-bold text-foreground">{order.id}</span>
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl p-5 shadow-card mb-4"
        >
          <h2 className="font-semibold text-foreground mb-3">Détails de la commande</h2>
          <div className="space-y-1.5 text-sm">
            {order.items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-muted-foreground">
                <span className="truncate mr-2">{product.name} × {quantity}</span>
                <span className="shrink-0">{(product.price * quantity).toLocaleString()} F</span>
              </div>
            ))}
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex justify-between text-foreground">
                <span>Livraison</span>
                <span>{order.deliveryFee === 0 ? <span className="text-secondary">Gratuit</span> : `${order.deliveryFee.toLocaleString()} F`}</span>
              </div>
              <div className="flex justify-between text-foreground font-bold text-base mt-1">
                <span>Total</span>
                <span className="text-primary">{order.total.toLocaleString()} F</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Status */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-xl p-5 shadow-card mb-4"
        >
          <h2 className="font-semibold text-foreground mb-3">Statut</h2>
          <div className="flex items-center gap-2 text-sm">
            <div className={`w-2.5 h-2.5 rounded-full ${order.status === "paid" ? "bg-secondary" : "bg-accent animate-pulse"}`} />
            <span className="text-foreground">
              {order.status === "pending" && "En attente de confirmation du paiement"}
              {order.status === "paid" && "Paiement confirmé ✓"}
              {order.status === "confirmed" && "Commande confirmée"}
              {order.status === "delivered" && "Livrée"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Paiement via {paymentLabels[order.paymentMethod]}
          </p>
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-[hsl(142_70%_40%)] hover:bg-[hsl(142_70%_35%)] text-white font-semibold py-3.5 rounded-full transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Confirmer sur WhatsApp
          </a>
          <p className="text-xs text-muted-foreground text-center">
            Envoyez les détails de votre commande au vendeur pour finaliser
          </p>

          <Link
            to="/"
            className="w-full flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground py-2"
          >
            <ArrowLeft className="w-4 h-4" /> Retour à l'accueil
          </Link>
        </motion.div>
      </div>

      <AppFooter />
    </div>
  );
};

export default OrderConfirmation;
