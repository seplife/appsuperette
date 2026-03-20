import React, { createContext, useContext, useState, useCallback } from "react";
import { CartItem } from "./CartContext";

export type PaymentMethod = "momo" | "orange" | "wave";
export type OrderStatus = "pending" | "confirmed" | "paid" | "delivered";

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  status: OrderStatus;
  createdAt: Date;
  paidAt?: Date;
}

interface OrderContextType {
  orders: Order[];
  createOrder: (order: Omit<Order, "id" | "status" | "createdAt">) => Order;
  confirmPayment: (orderId: string) => void;
  getOrder: (orderId: string) => Order | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const createOrder = useCallback((data: Omit<Order, "id" | "status" | "createdAt">) => {
    const order: Order = {
      ...data,
      id: `CMD-${Date.now().toString(36).toUpperCase()}`,
      status: "pending",
      createdAt: new Date(),
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const confirmPayment = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: "paid" as OrderStatus, paidAt: new Date() } : o
      )
    );
  }, []);

  const getOrder = useCallback(
    (orderId: string) => orders.find((o) => o.id === orderId),
    [orders]
  );

  return (
    <OrderContext.Provider value={{ orders, createOrder, confirmPayment, getOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within an OrderProvider");
  return context;
};
