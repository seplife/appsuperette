import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Clock, Package, ArrowLeft, CreditCard } from "lucide-react";
import { useOrders, OrderStatus } from "@/contexts/OrderContext";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import { motion, AnimatePresence } from "framer-motion";

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: "En attente", color: "bg-accent/20 text-accent-foreground", icon: <Clock className="w-4 h-4" /> },
  confirmed: { label: "Confirmée", color: "bg-primary/10 text-primary", icon: <Package className="w-4 h-4" /> },
  paid: { label: "Payée", color: "bg-secondary/10 text-secondary", icon: <CheckCircle2 className="w-4 h-4" /> },
  delivered: { label: "Livrée", color: "bg-secondary/20 text-secondary", icon: <CheckCircle2 className="w-4 h-4" /> },
};

const paymentLabels = { momo: "MTN MoMo", orange: "Orange Money", wave: "Wave" };

const Admin = () => {
  const { orders, confirmPayment } = useOrders();
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const filteredOrders = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    paid: orders.filter((o) => o.status === "paid").length,
    revenue: orders.filter((o) => o.status === "paid").reduce((sum, o) => sum + o.total, 0),
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      <div className="container px-4 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Retour à la boutique
        </Link>

        <h1 className="text-2xl font-display font-bold text-foreground mb-6">
          Tableau de bord
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Commandes", value: stats.total, icon: <Package className="w-5 h-5" />, color: "text-primary" },
            { label: "En attente", value: stats.pending, icon: <Clock className="w-5 h-5" />, color: "text-accent-foreground" },
            { label: "Payées", value: stats.paid, icon: <CheckCircle2 className="w-5 h-5" />, color: "text-secondary" },
            { label: "Revenus", value: `${stats.revenue.toLocaleString()} F`, icon: <CreditCard className="w-5 h-5" />, color: "text-primary" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl p-4 shadow-card"
            >
              <div className={`${stat.color} mb-2`}>{stat.icon}</div>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {[
            { key: "all" as const, label: "Toutes" },
            { key: "pending" as const, label: "En attente" },
            { key: "paid" as const, label: "Payées" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">Aucune commande</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {filteredOrders.map((order) => {
                const config = statusConfig[order.status];
                return (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-card rounded-xl p-4 shadow-card"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-mono font-bold text-foreground text-sm">{order.id}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.createdAt.toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${config.color}`}>
                        {config.icon} {config.label}
                      </span>
                    </div>

                    <div className="text-sm space-y-1 mb-3">
                      <p className="text-foreground font-medium">{order.customerName}</p>
                      <p className="text-muted-foreground">{order.customerPhone}</p>
                      <p className="text-muted-foreground text-xs">{order.customerAddress}</p>
                    </div>

                    <div className="text-xs text-muted-foreground space-y-0.5 mb-3">
                      {order.items.map(({ product, quantity }) => (
                        <p key={product.id}>{product.name} × {quantity}</p>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-border pt-3">
                      <div>
                        <p className="text-xs text-muted-foreground">{paymentLabels[order.paymentMethod]}</p>
                        <p className="font-bold text-foreground">{order.total.toLocaleString()} F</p>
                      </div>
                      {order.status === "pending" && (
                        <button
                          onClick={() => confirmPayment(order.id)}
                          className="gradient-hero text-primary-foreground font-semibold text-xs px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
                        >
                          Confirmer le paiement
                        </button>
                      )}
                      {order.status === "paid" && (
                        <span className="text-xs text-secondary font-medium">
                          ✓ Payé le {order.paidAt?.toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AppFooter />
    </div>
  );
};

export default Admin;
